import { useEffect, useLayoutEffect, useState } from 'react'
import type { PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
import * as primitives from '@deepseek-ai/dsh-client-ui-primitives'
import { NS } from './locales.ts'
import { MobileIcon } from './MobileIcon.tsx'
import { resolveMobileIcons } from './icon-compat.mjs'
import {
  DRAWER_SELECTOR,
  TOGGLE_SELECTOR,
  isOverlayTap,
  navTargetFor,
} from './nav-targets.mjs'

/** 宿主图标在加载时解析一次：不同 DSH 版本的导出名不同（见 icon-compat.mjs）。 */
const icons = resolveMobileIcons(primitives)

/** Full props for the shell overlay entry. */
export interface MobileNavOverlayProps extends PropsRuntime<'shell.overlay'>, PropsLocale<typeof NS> {
  /** Bound ctx.layout.toggleSidebar(). */
  toggleSidebar: () => void
}

/** Same breakpoint as the shell's SIDEBAR_DRAWER_BREAKPOINT (viewport < 768). */
const MOBILE_QUERY = '(max-width: 767px)'

/**
 * Attribute the shell puts on the AppFrame while it runs its own narrow-screen
 * drawer (DSH >= 0.2.2, viewport < SIDEBAR_DRAWER_BREAKPOINT = 768). In that
 * mode the official mask, outside-tap close, Escape and focus management are
 * all official, so this component steps aside: no backdrop, no drawer JS.
 */
const OFFICIAL_DRAWER_ATTR = 'data-sidebar-drawer'

/**
 * Fallback narrow-breakpoint subscription for hosts that do not publish
 * `uiResponsive` (DSH < 0.3.0). DSH 0.3.0 and later deliver the official
 * `useMediaQuery` standard prop instead, so this hook only runs there.
 */
function useOwnMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const list = window.matchMedia(query)
    const onChange = (event: MediaQueryListEvent) => setMatches(event.matches)
    list.addEventListener('change', onChange)
    return () => list.removeEventListener('change', onChange)
  }, [query])
  return matches
}

/** The AppFrame element: direct parent of the shell overlay layer. */
function findFrame(): HTMLElement | null {
  return document.querySelector('[data-shell-overlay]')?.parentElement ?? null
}

/**
 * Whether a real dialog owns the screen right now.
 *
 * DSH ≥ 0.2.2 marks the sidebar surface itself `role="dialog" aria-modal="true"`
 * while it runs its narrow drawer (ui-sidebar SidebarRoot, inside the shell's
 * `_sidebarCol` wrapper), so a bare `querySelector('[aria-modal="true"]')` also
 * matches that surface. Every close guard built on it then reads "a dialog is
 * open" and bails out: Escape stops closing the drawer, session rows stop
 * navigating away, and tapping the dimmed area beside the drawer stops closing
 * it (upstream issue #235).
 *
 * Anything inside the sidebar column is skipped rather than counted: that
 * covers the drawer surface itself, and also the settings / session-log dialogs
 * the shell portals into the drawer on purpose — closing the drawer would slide
 * those panels off-screen with it.
 */
function hasBlockingModal(): boolean {
  for (const modal of document.querySelectorAll('[aria-modal="true"]')) {
    if (modal.closest('[class*="_sidebarCol"]') === null) return true
  }
  return false
}

/** Runtime props of the overlay body: entry props plus the resolved viewport answer. */
interface OverlayBodyProps extends MobileNavOverlayProps {
  /** Whether the viewport is below the shell's drawer breakpoint (767px). */
  mobile: boolean
}

/**
 * Mobile shell overlay: owns the `data-mobile-nav` marker on the AppFrame
 * element (the CSS restructure keys off it), mirrors the frame's collapsed
 * state into React state, and renders the dimmed backdrop plus a floating
 * directory button for the hero/blank phases that have no session header.
 */
function OverlayBody({ toggleSidebar, t, mobile }: OverlayBodyProps) {
  const [open, setOpen] = useState(false)
  const [fabVisible, setFabVisible] = useState(false)
  // The shell runs its own drawer: hand the drawer over to it (see attr doc).
  const [officialDrawer, setOfficialDrawer] = useState(false)

  // Frame ownership + open-state mirror. On wide screens this effect is inert:
  // the marker is never set, so the layout is untouched.
  useLayoutEffect(() => {
    if (!mobile) {
      setOpen(false)
      setOfficialDrawer(false)
      return
    }
    const frame = findFrame()
    if (frame === null) return
    frame.setAttribute('data-mobile-nav', 'frame')
    const sync = () => {
      setOpen(!frame.hasAttribute('data-sidebar-collapsed'))
      // DSH ≥ 0.2.2 在窄屏把抽屉交给宿主：遮罩、外点关闭、Esc、焦点都由官方
      // 的 modal layer 负责，插件再插一手会各 toggle 一次（净效果=不动）。
      setOfficialDrawer(frame.hasAttribute(OFFICIAL_DRAWER_ATTR))
    }
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(frame, {
      attributes: true,
      attributeFilter: ['data-sidebar-collapsed', OFFICIAL_DRAWER_ATTR],
    })
    return () => {
      observer.disconnect()
      frame.removeAttribute('data-mobile-nav')
    }
  }, [mobile])

  // The floating button is a fallback for surfaces without a session header:
  // phase "active" means the header (and its toggle) is rendered already.
  useEffect(() => {
    if (!mobile) {
      setFabVisible(false)
      return
    }
    const sync = () => setFabVisible(document.querySelector('[data-phase="active"]') === null)
    sync()
    const observer = new MutationObserver(sync)
    // childList: the conversation root can be replaced wholesale on session
    // switches, so attribute-only observation would miss the new phase.
    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['data-phase'],
    })
    return () => observer.disconnect()
  }, [mobile])

  // Escape closes the drawer — but yields to an open modal dialog (e.g. the
  // settings panel), which owns its own Escape handling.
  useEffect(() => {
    if (!mobile || officialDrawer || !open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !hasBlockingModal()) toggleSidebar()
    }
    // Capture phase: run before the settings panel's own document-bubble Escape
    // handler, so the modal is still present when we yield to it.
    document.addEventListener('keydown', onKeyDown, true)
    return () => document.removeEventListener('keydown', onKeyDown, true)
  }, [mobile, open, officialDrawer, toggleSidebar])

  // Navigation inside the drawer closes it: tapping a session row or a
  // plugin takeover entry (task board / ssh) must hand the screen to the
  // content it just opened. Mouse clicks keep the direct close path. Touch
  // session rows close only after aria-selected changes, so live session
  // updates cannot strand a delayed click on a detached DOM target.
  //
  // Deliberately NOT closed by this rule:
  // - Settings / Session log: their dialogs render INSIDE the drawer DOM
  //   (portaled into the sidebar); closing the drawer would slide the dialog
  //   off-screen with it.
  // - Workspace folder rows (YDXeBa_projectRow), the logo: pure UI toggles,
  //   not navigation — see NAV_TARGETS in nav-targets.mjs.
  // - Anything while a modal dialog is open: the dialog owns the screen.
  useEffect(() => {
    if (!mobile || officialDrawer || !open) return
    let lastTouchNavAt = 0
    let lastTouchX = 0
    let lastTouchY = 0
    let suppressTouchClickUntil = 0
    let pendingTouchRow: Element | null = null
    let selectedRowAtArm: Element | null = null
    let navClickArrived = false
    let navObserver: MutationObserver | null = null
    let navTimer: number | null = null

    const drawerRoot = (): HTMLElement | null =>
      document.querySelector<HTMLElement>(DRAWER_SELECTOR)

    const disarmNav = (): void => {
      navObserver?.disconnect()
      navObserver = null
      if (navTimer !== null) window.clearTimeout(navTimer)
      navTimer = null
      pendingTouchRow = null
      selectedRowAtArm = null
      navClickArrived = false
    }

    const armNav = (row: Element): void => {
      disarmNav()
      pendingTouchRow = row
      const drawer = drawerRoot()
      selectedRowAtArm = drawer?.querySelector('[role="treeitem"][aria-selected="true"]') ?? null
      if (drawer === null) return
      navObserver = new MutationObserver(() => {
        const frame = document.querySelector('[data-mobile-nav="frame"]')
        if (frame === null || frame.hasAttribute('data-sidebar-collapsed')) {
          disarmNav()
          return
        }
        const selectedRow = drawerRoot()?.querySelector('[role="treeitem"][aria-selected="true"]') ?? null
        if (navClickArrived && selectedRow !== null && selectedRow !== selectedRowAtArm) {
          disarmNav()
          toggleSidebar()
        }
      })
      navObserver.observe(drawer, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['aria-selected'],
      })
      navTimer = window.setTimeout(disarmNav, 2000)
    }

    const navigationTarget = (target: EventTarget | null): Element | null => {
      if (hasBlockingModal()) return null
      const frame = document.querySelector('[data-mobile-nav="frame"]')
      if (frame === null || frame.hasAttribute('data-sidebar-collapsed')) return null
      if (!(target instanceof Element)) return null
      const drawer = drawerRoot()
      if (drawer === null || !drawer.contains(target)) return null
      return navTargetFor(target)
    }

    const isPendingTouchClick = (event: MouseEvent): boolean => {
      const capabilities = (event as MouseEvent & {
        sourceCapabilities?: { firesTouchEvents?: boolean }
      }).sourceCapabilities
      if (capabilities?.firesTouchEvents === true) return true
      return Math.hypot(event.clientX - lastTouchX, event.clientY - lastTouchY) <= 24
    }

    const onDrawerClick = (event: MouseEvent): void => {
      // A touch row tap owns the close through the selection observer. Let the
      // browser click reach React without a capture-phase close racing it.
      if (performance.now() < suppressTouchClickUntil) return
      if (
        pendingTouchRow !== null
        && performance.now() - lastTouchNavAt < 500
        && isPendingTouchClick(event)
      ) {
        const target = navigationTarget(event.target)
        const row = target?.closest('[role="treeitem"]')
        if (row !== null && row !== undefined) {
          pendingTouchRow = row
          navClickArrived = true
          return
        }
      }
      if (navigationTarget(event.target) !== null) toggleSidebar()
    }

    const onDrawerPointerUp = (event: PointerEvent): void => {
      if (event.pointerType !== 'touch' && event.pointerType !== 'pen') return
      const target = navigationTarget(event.target)
      if (target === null) return

      const row = target.closest('[role="treeitem"]')
      if (row !== null) {
        if (row.getAttribute('aria-selected') === 'true') {
          // Already-selected rows will not navigate; closing now is safe.
          suppressTouchClickUntil = performance.now() + 500
          toggleSidebar()
        } else {
          // Let React navigate first, then close on the selection mutation.
          lastTouchNavAt = performance.now()
          lastTouchX = event.clientX
          lastTouchY = event.clientY
          armNav(row)
        }
        return
      }

      // Non-row targets keep their existing click path; only host
      // session/search rows participate in the selected-state hand-off.
    }

    document.addEventListener('click', onDrawerClick, true)
    document.addEventListener('pointerup', onDrawerPointerUp, true)
    return () => {
      disarmNav()
      document.removeEventListener('click', onDrawerClick, true)
      document.removeEventListener('pointerup', onDrawerPointerUp, true)
    }
  }, [mobile, open, officialDrawer, toggleSidebar])

  // Tap-outside closes the drawer (issue #38). The backdrop is now
  // pointer-events: none (pure dimming layer that never steals clicks), so
  // "tap the dimmed area to close" moves here: any click outside the drawer
  // (and outside the header toggle) closes it, keeping the standard
  // interaction while letting drawer contents receive clicks normally.
  // Capture phase: the close happens before the content processes the tap
  // (same first-tap-closes behaviour as before).
  //
  // Skipped entirely in official drawer mode: the host mask is a live layer
  // that calls toggleSidebar() itself, so our handler would toggle a second
  // time on the same tap and the drawer would snap back open.
  useEffect(() => {
    if (!mobile || officialDrawer || !open) return
    const onOutsideClick = (event: MouseEvent) => {
      if (hasBlockingModal()) return
      const target = event.target as HTMLElement | null
      if (target === null) return
      if (target.closest(TOGGLE_SELECTOR) !== null) return
      // Portaled overlays (issue #72): the workspace section's "视图选项" /
      // "添加工作区" and the session row kebab all open menus that live on
      // document.body — outside the drawer DOM. Without this exemption the
      // first tap on a menu item is eaten: the drawer slides away, the menu
      // unmounts with the sidebar, and the item's onClick never runs, so
      // every workspace control reads as "点了没反应" on a phone.
      if (isOverlayTap(target)) return
      const frame = document.querySelector('[data-mobile-nav="frame"]')
      if (frame === null || frame.hasAttribute('data-sidebar-collapsed')) return
      const drawer = document.querySelector<HTMLElement>(DRAWER_SELECTOR)
      if (drawer !== null && drawer.contains(target)) return
      toggleSidebar()
    }
    document.addEventListener('click', onOutsideClick, true)
    return () => document.removeEventListener('click', onOutsideClick, true)
  }, [mobile, open, officialDrawer, toggleSidebar])

  if (!mobile) return null
  return (
    <>
      {open && !officialDrawer && (
        <div data-mobile-nav="backdrop" />
      )}
      {fabVisible && !open && (
        <button
          type="button"
          data-mobile-nav="fab"
          aria-label={t('open')}
          title={t('open')}
          onClick={() => toggleSidebar()}
        >
          <MobileIcon icon={icons.panelLeft} name="panelLeft" size={18} />
        </button>
      )}
    </>
  )
}

/** uiResponsive is published from DSH 0.3.0 on; older hosts carry no such prop. */
type MaybeResponsiveProps =
  Omit<MobileNavOverlayProps, 'useMediaQuery'>
  & { useMediaQuery?: (query: string) => boolean }

/** Narrow-screen answer from the official `uiResponsive` standard prop (DSH >= 0.3.0). */
function ResponsiveOverlay(props: MobileNavOverlayProps) {
  const mobile = props.useMediaQuery(MOBILE_QUERY)
  return <OverlayBody {...props} mobile={mobile} />
}

/** Fallback for hosts that publish no `useMediaQuery`: subscribe to matchMedia ourselves. */
function LegacyOverlay(props: MobileNavOverlayProps) {
  const mobile = useOwnMediaQuery(MOBILE_QUERY)
  return <OverlayBody {...props} mobile={mobile} />
}

/**
 * Shell overlay entry.
 *
 * DSH >= 0.3.0 publishes `useMediaQuery` to every slot component through the
 * `uiResponsive` service, so the plugin prefers that answer over keeping its own
 * `matchMedia` subscription. The fork also runs on older hosts, so the service
 * cannot be a hard Cordis injection: when the prop is absent the overlay falls
 * back to `useOwnMediaQuery`. Hook calls stay inside the two child components,
 * so neither branch violates the rules of hooks.
 */
export function MobileNavOverlay(props: MobileNavOverlayProps) {
  const responsive = props as MaybeResponsiveProps
  return typeof responsive.useMediaQuery === 'function'
    ? <ResponsiveOverlay {...props} />
    : <LegacyOverlay {...props} />
}

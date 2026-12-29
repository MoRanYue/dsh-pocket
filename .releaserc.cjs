module.exports = {
  branches: ['main'],
  plugins: [
    '@semantic-release/commit-analyzer',
    '@semantic-release/release-notes-generator',
    [
      '@semantic-release/changelog',
      { changelogFile: 'CHANGELOG.md' },
    ],
    '@semantic-release/npm',
    [
      '@semantic-release/github',
      {
        // 提交信息里的 #NNN 常指上游 dsh-pocket 的 issue；本 fork 仓库里多半不存在，
        // 默认的 issue 评论/标签会在发布成功后报错退 1。发布本身不依赖这些评论。
        successComment: false,
        failComment: false,
      },
    ],
    [
      '@semantic-release/git',
      { assets: ['CHANGELOG.md', 'package.json', 'package-lock.json'] },
    ],
  ],
}

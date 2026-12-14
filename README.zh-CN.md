# repo-dna

**让你的 AI 编程助手像 Linux 内核、Go、Django 或 Next.js 团队一样写代码。**

每个知名仓库一份 `AGENTS.md`：代码风格、命名、错误处理、测试、提交规范，以及它绝不做的事。放进你的项目，Claude Code、Codex、Cursor 等会读取 `AGENTS.md` 的工具就会遵守。

```bash
npx repo-dna golang/go
```

- **零配置**：无需 API key，无依赖，可离线使用。
- **安全**：追加到现有 `AGENTS.md`，不覆盖、不重复。
- **有出处**：每份规则都列出来源文件，CI 自动检查这些文件仍然存在。

```bash
npx repo-dna list                # 查看全部仓库
npx repo-dna show <owner/repo>   # 只打印，不写入
```

缺少你想要的仓库？欢迎提 Issue（模板：Request DNA）。

本项目与所列项目无任何隶属或背书关系。

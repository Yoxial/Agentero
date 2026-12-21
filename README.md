# Agentero Lite

[English](README.en.md) · [上游 Agentero](https://github.com/poco-ai/Agentero)

Agentero Lite 基于 Agentero v0.20.3，聚焦日常文献阅读：**找论文、读 PDF、做笔记、和 AI 讨论**。已有 Zotero 文献库可以继续用，也可以把条目导入 Lite，在阅读时随手引用原文。

Lite 按需移植了上游 v0.20.5 的几项阅读改进：PDF 选区预填搜索、对照阅读分栏适宽与布局修复，以及在 AI 对话中用 `@` 引用论文目录里的 PDF 或 Markdown。

## 核心功能

- **PDF 阅读与笔记**：按目录浏览，搜索全文，划线、高亮、做批注。在 Markdown 笔记中引用批注，方便回到原文核对。保留划词和全文翻译。
- **AI 伴读**：通过 ACP 连接本机 Agent，把选中的段落、图表截图或阅读笔记带进对话，让 AI 围绕原文回答。
- **文献库与 Zotero**：在本地整理 PDF、条目、标签和笔记，从 Zotero 导入文献及附件，支持导出 BibTeX / BibLaTeX。
- **论文广场**：保留 Cool Papers、ModelScope Papers、Hugging Face Daily Papers、RSS 订阅和 arXiv Daily。打开对应来源时再加载，看到感兴趣的论文就收藏入库。

![Agentero 上游的 PDF 阅读与 AI 对话界面](docs/public/assets/agent.png)
*上游界面示意：边读 PDF 边和 Agent 讨论。Lite 的侧栏入口有所精简。*

## 相比完整版，Lite 精简了什么？

| 模块 | Lite 的改动 |
| --- | --- |
| 广场 | 去掉 CCF 截稿日历和 Papers with Code 集成，保留论文浏览、订阅、推荐和入库。 |
| 实验与数据集 | 去掉 Lab 实验工作台和远程实验管理界面，不再提供专门的数据集工作区。 |
| 写作与终端 | 去掉论文撰写、编译和审阅等专用入口，以及内置终端入口。阅读用的 Markdown 笔记保留。 |
| 知乎 | 移除内置知乎 Agent、讨论搜索、草稿操作和凭据设置。 |

安装 Lite 不会主动删除知识库中的 PDF、笔记或已有实验、数据集和写作文件。旧的专用目录可能不再显示在侧栏，但仍可从文件管理器打开。

## 安装和开始使用

**Linux（amd64）**：到 [Lite 的 GitHub Actions 构建页](https://github.com/Yoxial/Agentero/actions/runs/48697002178)，在 **Artifacts** 下载 ZIP。构建成功后才会显示下载项，构建产物有保留期限。解压后进入解压目录，安装其中的 `.deb`：

```bash
sudo apt install ./*_amd64.deb
```

Lite 与上游使用相同的包名，不能并排安装，安装时可能替换已有的上游版本。上游官网提供的是完整版，不是 Lite。

首次打开时，选择或新建知识库，导入一篇 PDF（也可以从 Zotero 导入）。如果想让 AI 一起读，在设置里连接一个 Agent，然后选中原文提问。

## 上游与许可证

感谢 [Agentero 上游](https://github.com/poco-ai/Agentero) 及其贡献者。本项目使用 [MIT 许可证](LICENSE)，第三方组件见[许可证声明](.github/THIRD_PARTY_NOTICES.md)。

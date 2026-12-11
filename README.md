# Agentero Lite

[English](README.en.md)

从 [Agentero](https://github.com/poco-ai/Agentero) 精简出来的论文阅读工具：在同一个窗口里读原文、记笔记、问 AI。

- **读论文**：打开 PDF、搜索原文、划线批注和做笔记。
- **问 AI**：通过 ACP 接入 Agent，带上 PDF 选区或笔记一起提问。
- **管文献**：在本地整理文献、标签和附件；从 Zotero 导入，支持导出 BibTeX / BibLaTeX。
- **逛广场**：浏览论文动态，把感兴趣的论文收藏到文献库。

## Linux 安装（amd64）

在 [Lite 构建页面](https://github.com/Yoxial/Agentero/actions/runs/48697002178) 的 **Artifacts** 下载 ZIP，解压后安装其中的 `.deb`。构建完成后才会显示下载项。

```bash
sudo apt install ./Agentero_*_amd64.deb
```

Lite 与上游使用相同的包名，不能并排安装。上游官网下载的是完整版，不是 Lite。

基于 [MIT 许可证](LICENSE) 开源。

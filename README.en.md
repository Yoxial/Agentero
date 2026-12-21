# Agentero Lite

[简体中文](README.md) · [Upstream Agentero](https://github.com/poco-ai/Agentero)

Agentero Lite is based on Agentero v0.20.3 and focuses on day-to-day paper reading: **find papers, read PDFs, take notes, and discuss them with AI**. Keep using Zotero or import your references into Lite so you can work from the source as you read.

Lite selectively backports reading improvements from upstream v0.20.5: search from a PDF selection, independent fit and layout fixes for the comparison view, and `@` references to PDFs or Markdown inside a paper folder.

## Core features

- **Read and annotate PDFs:** Navigate the table of contents, search the full text, and highlight passages. Link to annotations from Markdown notes so you can return to the source. Selection and full-text translation are still available.
- **Read with AI:** Connect a local agent via ACP and ask questions with selected passages, screenshots of figures, or your notes in context.
- **Manage references and use Zotero:** Organize PDFs, records, tags, and notes locally. Import references and attachments from Zotero; export as BibTeX or BibLaTeX.
- **Discover papers in Plaza:** Browse Cool Papers, ModelScope Papers, Hugging Face Daily Papers, RSS feeds, and arXiv Daily. Sources load as you open them, and you can save papers to your library.

![PDF reading and AI chat in upstream Agentero](docs/public/assets/agent.png)
*Upstream screenshot showing the reading workflow. Lite has fewer sidebar entries.*

## What changed from the full edition?

| Area | Changes in Lite |
| --- | --- |
| Plaza | Removed the CCF deadline calendar and Papers with Code integration. Paper browsing, feeds, recommendations, and import remain. |
| Experiments and datasets | Removed the Lab workspace and remote experiment management interface. There is no dedicated dataset workspace. |
| Manuscript tools and terminal | Removed the dedicated writing, compile, and review entry points and the built-in terminal entry point. Markdown reading notes remain. |
| Zhihu | Removed the built-in Zhihu agent, discussion search, draft actions, and credential settings. |

Installing Lite does not delete existing PDFs, notes, or experiment, dataset, and manuscript files in your vault. Some older tool folders no longer appear in the sidebar, but you can still access the files in your file manager.

## Install and get started

**Linux (amd64):** Download the ZIP under **Artifacts** on the [Lite GitHub Actions build page](https://github.com/Yoxial/Agentero/actions/runs/48697002178). The artifact appears when the build succeeds and is retained for a limited time. Extract the ZIP, open the extracted folder, and install the `.deb`:

```bash
sudo apt install ./*_amd64.deb
```

Lite uses the same package name as upstream Agentero. It cannot be installed side by side and may replace an existing upstream installation. The upstream website offers the full edition, not Lite.

On first launch, choose or create a vault and add a PDF, either directly or from Zotero. To read with AI, connect an agent in Settings, select a passage, and ask a question.

## Upstream and license

Thanks to the [Agentero project](https://github.com/poco-ai/Agentero) and its contributors. Licensed under the [MIT License](LICENSE). See the [third-party notices](.github/THIRD_PARTY_NOTICES.md) for bundled components.

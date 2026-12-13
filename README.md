# 2026 AP Psych CED

A concise, searchable local-first study wiki aligned to the 2026 AP Psychology Course and Exam Description.

The site includes separate Unit 0-5 pages, CED Essential Knowledge, concept definitions and examples, topic and unit mind maps, comparison tables, images, four-choice self-checks, and per-concept comments. Comments are stored locally in the current browser and are not shared across devices or visitors. Reviewed practice items are mapped in `practice-questions.js`; when no high-confidence source match exists, the wiki uses a separate definition-clue fallback rather than repeating the concept example. Curated Round01 classroom extensions are stored in `round01-enrichment.js`. Original Psychology Workshop infographics are stored in `assets/workshop/` and mapped to their AP topics and concepts in `workshop-figures.js`.

## GitHub Pages

The repository root is the static site root. GitHub Pages should publish from the `main` branch and `/ (root)` directory.

## 随机抽背

从页面顶部打开「随机抽背」，勾选单元或展开选择主题，然后设置题量。心中默写可翻卡自评，打字默写可用本机 AI 批改。分析页会列出掌握率、各主题表现、逐题错漏和重练入口。

GitHub Pages 和本地文件都可直接抽背和自评。使用 AI 批改时，先将项目下载到本机，确保 Ollama 正在运行且已安装 `qwen2.5:7b`，再在 Wiki 目录运行 `python3 tools/serve_recall.py`。打开终端显示的本机地址，或在网页选择打字默写后点击「打开本机 AI 版」。这个入口会带上所选范围和题量。可用 `--model` 指定其他已安装模型。批改仅使用本机 Ollama，答卷随当前练习保留在页面内。

## Definition sources

The local wiki uses the English glossary and course modules in Myers’ Psychology for the AP® Course, fourth edition, as a cross-check. Links marked “Myers 4e” point to the glossary entry or the relevant module in the supplied PDF. CED-specific and supplemental terms can retain separate CED or Barron references.

## Source-material policy

The public repository does not include the full CED or commercial textbook PDFs, OCR outputs, or local build caches. Page references remain visible in the hosted site, while local PDF links continue to work in the local copy. Some small textbook figures are reproduced in an educational study context and are labeled by source; open-license web figures retain creator and license attribution. Original classroom illustrations are labeled “Psychology Workshop.”

This is an independent study aid and is not an official College Board, Barron's, Myers, 5 Steps, or Princeton Review publication.

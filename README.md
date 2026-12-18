# GovLab Open Corpus

What The GovLab, Reboot Democracy (rebootdemocracy.ai) and InnovateUS (innovate-us.org) have published on AI, democracy, public-sector innovation, data and collective intelligence, prepared for AI assistants. This repository holds:

- a **skill** that answers questions from this work and cites the original pages;
- the **lists** the skill reads (`govlab-open-corpus/references/`): every article, workshop, course, case study and publication on one line, with its link and a short teaser;
- the **transcripts** of the recorded InnovateUS workshops (`transcripts/innovateus-workshops/`);
- the **InnovateUS courses** as text, module by module, with the transcripts of their videos (`transcripts/innovateus-courses/`);
- the **text of The GovLab's PDF publications**, page by page (`documents/govlab/`).

**Download the skill:** [govlab-open-corpus.zip](https://rebootdemocracy.ai/open-corpus/skill.zip)

## Ask an assistant, nothing to install

Each link opens an assistant with a question filled in. It reads the corpus brief first, then asks what you would like to explore.

Ask AI about our work:<br>
[ReBot](https://rebootdemocracy.ai/ask/r) · [Claude](https://rebootdemocracy.ai/ask/c) · [ChatGPT](https://rebootdemocracy.ai/ask/g) · [Perplexity](https://rebootdemocracy.ai/ask/p) · [Gemini](https://rebootdemocracy.ai/ask/m)

For an email signature, select these two lines, copy them and paste them into the signature field of Gmail, Outlook or another mail program; they stay links. The [web page of this repository](https://govlab.github.io/open-corpus/) has a button that copies them. [Microsoft Copilot](https://rebootdemocracy.ai/ask/cp) has a link too.

- [The brief](https://rebootdemocracy.ai/corpus.md) is this repository in one short read: what is new, the key works and terms, the transcripts of the workshops and of the courses, the text of the PDF publications and a link to every list.
- [Topic deep dives](https://rebootdemocracy.ai/corpus/topics) and [project pages](https://rebootdemocracy.ai/corpus/projects) go one level deeper: one page per topic and per project, with what was published on it and moments from the workshop recordings.
- ReBot is the assistant on rebootdemocracy.ai; it searches Reboot Democracy's articles and the InnovateUS workshops and their recordings.
- A connector (MCP, read-only) searches all of it from inside an assistant: `https://rebootdemocracy.ai/mcp`. [Add it to Claude](https://rebootdemocracy.ai/ask/connect) · [Add it to GitHub Copilot in VS Code](https://rebootdemocracy.ai/ask/vscode)

## Add the skill to your assistant

- **Claude** (all plans): turn on *Code execution and file creation* (*Create and edit files* in the newer settings) under Settings → Capabilities, then upload the zip under Customize → Skills. [Claude's guide](https://support.claude.com/en/articles/12512180-use-skills-in-claude)
- **ChatGPT** (Business, Enterprise, Edu): Plugins → Skills → Add → Upload from your computer; a workspace admin may have to allow skill uploads. On Plus or Pro, create a project instead: paste `SKILL.md` into its instructions and upload the files in `references/`. [ChatGPT's guide](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)
- **Gemini** (web app): Customize → Skills → Create → Upload, then choose the unzipped `govlab-open-corpus` folder. [Gemini's guide](https://support.google.com/gemini/answer/17094296)
- **GitHub Copilot** (cloud agent, CLI, agent mode in VS Code and other IDEs): copy the `govlab-open-corpus` folder into `.github/skills/` in a repository, or into `~/.copilot/skills/` on your own machine. [Copilot's guide](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)

These products change their menus; when a step no longer matches, the linked guide is the current one.

## The lists

**Start here:** [Key works, glossary and who's who](govlab-open-corpus/references/start-here.md) points to the works to read first on each theme, explains the terms these organisations use and says who is who (57 entries).

| List | Entries | With recordings | Dates |
|---|---:|---:|---|
| **Reboot Democracy** | | | |
| [Blog posts](govlab-open-corpus/references/blog-posts.md) | 368 | | 2023-06 – 2026-12 |
| [Weekly news digests](govlab-open-corpus/references/news-digests.md) | 118 | | 2024-01 – 2026-11 |
| **InnovateUS** | | | |
| [Workshops](govlab-open-corpus/references/workshops.md) | 396 | 319 | 2021-12 – 2027-03 |
| [Courses](govlab-open-corpus/references/courses.md) | 10 | | |
| [News, research and resources](govlab-open-corpus/references/innovateus-articles.md) | 59 | | 2023-06 – 2026-12 |
| **The GovLab and the Burnes Center** | | | |
| [Case studies](govlab-open-corpus/references/govlab-case-studies.md) | 346 | | 2016-01 – 2022-11 |
| [Publications and reports](govlab-open-corpus/references/govlab-publications.md) | 90 | | 2012-12 – 2026-04 |
| [Projects and initiatives](govlab-open-corpus/references/govlab-projects.md) | 176 | | |
| [Smarter Crowdsourcing and City Challenges](govlab-open-corpus/references/govlab-crowdsourcing.md) | 53 | | 2016-08 – 2023-08 |
| [Courses, lectures, worksheets and tools](govlab-open-corpus/references/govlab-courses-and-tools.md) | 161 | 63 | 2017-10 – 2020-06 |
| [Lectures and interviews](govlab-open-corpus/references/govlab-videos.md) | 188 | 149 | 2018-09 – 2026-12 |
| [Blog posts, 2019 onwards](govlab-open-corpus/references/govlab-blog-2019-onwards.md) | 243 | | 2019-01 – 2026-09 |
| [Blog posts, 2015 to 2018](govlab-open-corpus/references/govlab-blog-2015-2018.md) | 386 | | 2015-01 – 2018-12 |
| [Blog posts, 2012 to 2014](govlab-open-corpus/references/govlab-blog-2012-2014.md) | 519 | | 2012-09 – 2014-12 |

3,113 entries in 14 lists. Every entry links to its page and carries a short teaser, usually the one shown on that page.

## Workshop transcripts

[transcripts/innovateus-workshops/](transcripts/innovateus-workshops) holds the transcripts of 323 recorded InnovateUS workshops, one file per workshop: its details and description, then what was said, each paragraph with its speaker and a link to that moment of the recording. [transcripts/README.md](transcripts/README.md) explains the format and how to search them.

## Course transcripts

[transcripts/innovateus-courses/](transcripts/innovateus-courses) holds what 8 InnovateUS courses teach: one folder per course, one folder per module with its reading text, and one file per video with its transcript (195 videos). [transcripts/innovateus-courses/README.md](transcripts/innovateus-courses/README.md) lists every course with its modules and videos; [transcripts/README.md](transcripts/README.md) explains the layout.

## Documents

[documents/govlab/](documents/govlab) holds the text of 92 PDF publications of The GovLab and its projects, one file per PDF: the text page by page, each page linked to that page of the PDF. The lists link to these as PDF files, which an assistant often cannot open. [documents/README.md](documents/README.md) explains the format, how the text was made and which PDF files are left out.

## For programs

[index.json](index.json) says what this repository holds as JSON: every list with its number of entries and its dates, and every collection of transcripts or documents with its folder, its size and its own index ([transcripts/innovateus-workshops/index.json](transcripts/innovateus-workshops/index.json): one entry per workshop transcript; [transcripts/innovateus-courses/index.json](transcripts/innovateus-courses/index.json): every course with its modules and videos; [documents/govlab/index.json](documents/govlab/index.json): one entry per document).

## How it stays current

Reboot Democracy and InnovateUS entries update automatically, within the hour, when articles, workshops and courses are published or changed; a workshop's transcript is added within the hour once its recording has one. The GovLab lists are checked every day. The course folders are made from the course site when a course changes, not by the hourly update. The documents were taken from the PDF files once and are not updated automatically. In the Reboot Democracy and InnovateUS lists, an entry that changed after it was first listed says when, in brackets after its title; [`versions.json`](versions.json) holds these dates for programs. This page, the index files and the zip are rebuilt with every change.

Licences: see [LICENSE](LICENSE).

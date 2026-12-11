# GovLab Open Corpus

What The GovLab, Reboot Democracy (rebootdemocracy.ai) and InnovateUS (innovate-us.org) have published on AI, democracy, public-sector innovation, data and collective intelligence, prepared for AI assistants. This repository holds:

- a **skill** that answers questions from this work and cites the original pages;
- the **lists** the skill reads (`govlab-open-corpus/references/`): every article, workshop, course, case study and publication on one line, with its link and a short teaser;
- the **transcripts** of the recorded InnovateUS workshops (`transcripts/innovateus-workshops/`);
- the **InnovateUS courses** as text, module by module, with the transcripts of their videos (`transcripts/innovateus-courses/`).

**Download the skill:** [govlab-open-corpus.zip](https://github.com/GovLab/open-corpus/raw/main/govlab-open-corpus.zip)

## Add the skill to your assistant

- **Claude** (all plans): turn on *Code execution and file creation* (*Create and edit files* in the newer settings) under Settings → Capabilities, then upload the zip under Customize → Skills. [Claude's guide](https://support.claude.com/en/articles/12512180-use-skills-in-claude)
- **ChatGPT** (Business, Enterprise, Edu): Plugins → Skills → Add → Upload from your computer; a workspace admin may have to allow skill uploads. On Plus or Pro, create a project instead: paste `SKILL.md` into its instructions and upload the files in `references/`. [ChatGPT's guide](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)
- **Gemini** (web app): Customize → Skills → Create → Upload, then choose the unzipped `govlab-open-corpus` folder. [Gemini's guide](https://support.google.com/gemini/answer/17094296)
- **GitHub Copilot** (cloud agent, CLI, agent mode in VS Code and other IDEs): copy the `govlab-open-corpus` folder into `.github/skills/` in a repository, or into `~/.copilot/skills/` on your own machine. [Copilot's guide](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)

These products change their menus; when a step no longer matches, the linked guide is the current one.

## The lists

| Source | Entries | Dates | File |
|---|---:|---|---|
| Reboot Democracy blog posts | 367 | 2023-06 – 2026-12 | [blog-posts.md](govlab-open-corpus/references/blog-posts.md) |
| Reboot Democracy weekly news digests | 118 | 2024-01 – 2026-11 | [news-digests.md](govlab-open-corpus/references/news-digests.md) |
| InnovateUS workshops | 396 (317 with recordings) | 2021-12 – 2027-03 | [workshops.md](govlab-open-corpus/references/workshops.md) |
| InnovateUS courses | 10 |  | [courses.md](govlab-open-corpus/references/courses.md) |
| InnovateUS news, research and resources | 59 | 2023-06 – 2026-12 | [innovateus-articles.md](govlab-open-corpus/references/innovateus-articles.md) |
| GovLab case studies | 346 | 2016-01 – 2022-11 | [govlab-case-studies.md](govlab-open-corpus/references/govlab-case-studies.md) |
| GovLab publications and reports | 90 | 2012-12 – 2026-04 | [govlab-publications.md](govlab-open-corpus/references/govlab-publications.md) |
| GovLab and Burnes Center projects and initiatives | 176 |  | [govlab-projects.md](govlab-open-corpus/references/govlab-projects.md) |
| GovLab Smarter Crowdsourcing and City Challenges | 53 | 2016-08 – 2023-08 | [govlab-crowdsourcing.md](govlab-open-corpus/references/govlab-crowdsourcing.md) |
| GovLab courses, lectures, worksheets and tools | 161 (63 with recordings) | 2017-10 – 2020-06 | [govlab-courses-and-tools.md](govlab-open-corpus/references/govlab-courses-and-tools.md) |
| GovLab and Burnes Center lectures and interviews | 187 (149 with recordings) | 2018-09 – 2026-12 | [govlab-videos.md](govlab-open-corpus/references/govlab-videos.md) |
| GovLab blog posts, 2019 onwards | 243 | 2019-01 – 2026-09 | [govlab-blog-2019-onwards.md](govlab-open-corpus/references/govlab-blog-2019-onwards.md) |
| GovLab blog posts, 2015 to 2018 | 386 | 2015-01 – 2018-12 | [govlab-blog-2015-2018.md](govlab-open-corpus/references/govlab-blog-2015-2018.md) |
| GovLab blog posts, 2012 to 2014 | 519 | 2012-09 – 2014-12 | [govlab-blog-2012-2014.md](govlab-open-corpus/references/govlab-blog-2012-2014.md) |
| Start here key works, glossary and who's who | 57 |  | [start-here.md](govlab-open-corpus/references/start-here.md) |

Every entry links to its page and carries a short teaser, usually the one shown on that page.

## Workshop transcripts

[transcripts/innovateus-workshops/](transcripts/innovateus-workshops) holds the transcripts of 321 recorded InnovateUS workshops, one file per workshop: its details and description, then what was said, each paragraph with its speaker and a link to that moment of the recording. [transcripts/README.md](transcripts/README.md) explains the format and how to search them.

## Course transcripts

[transcripts/innovateus-courses/](transcripts/innovateus-courses) holds what 8 InnovateUS courses teach: one folder per course, one folder per module with its reading text, and one file per video with its transcript (195 videos). [transcripts/innovateus-courses/README.md](transcripts/innovateus-courses/README.md) lists every course with its modules and videos; [transcripts/README.md](transcripts/README.md) explains the layout.

## For programs

[index.json](index.json) says what this repository holds as JSON: every list with its number of entries and its dates, and every transcript collection with its folder, its size and its own index ([transcripts/innovateus-workshops/index.json](transcripts/innovateus-workshops/index.json): one entry per workshop transcript; [transcripts/innovateus-courses/index.json](transcripts/innovateus-courses/index.json): every course with its modules and videos).

## How it stays current

Reboot Democracy and InnovateUS entries update automatically, within the hour, when articles, workshops and courses are published or changed; a workshop's transcript is added within the hour once its recording has one. The GovLab lists are checked every day. The course folders are made from the course site when a course changes, not by the hourly update. This page, the index files and the zip are rebuilt with every change.

Licences: see [LICENSE](LICENSE).

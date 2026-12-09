# Transcripts

Two folders: `innovateus-workshops/`, the recordings of the live workshops, and `innovateus-courses/`, the
lessons of the at-your-own-pace courses.

For programs, [index.json](../index.json) at the root of the repository says what all of it holds, and each
of the two folders has its own `index.json`.

## Workshop transcripts

`innovateus-workshops/` holds one file for each recorded InnovateUS workshop: the workshop's details and
description, then the transcript of its recording. There are 315 workshops, from December 2021 to
November 2026.

Each file is the workshop's page as Markdown, in the format innovate-us.org serves at the page's address
plus `.md`. The file `how-governments-are-buying-ai-now.md` belongs to
https://innovate-us.org/how-governments-are-buying-ai-now. The list of workshops with their dates,
instructors and series is [workshops.md](../govlab-open-corpus/references/workshops.md).
`innovateus-workshops/index.json` lists every file with its page, title, date and recording.

Four of the workshops were held for one partner. Their pages and recordings are public, but they are not in
`workshops.md` and the site serves no `.md` copy for them; their files here are made the same way.

### What a file holds

- A header between `---` lines: title, url, date, length, series, instructors, moderators and the recording.
- The description, the learning goals and the speakers with their roles.
- The transcript. A speaker's name stands in bold on its own line, followed by that speaker's paragraphs.
  Each paragraph is one line and starts with a time that links to that moment of the recording.

### Using them

To get all of them, clone the repository:

```
git clone --depth 1 https://github.com/GovLab/open-corpus.git
grep -ril "procure" open-corpus/transcripts/innovateus-workshops/
```

The second line lists the workshops in which a word comes up.

- The transcripts are automatic. Names, numbers and technical terms can be misheard, and the times can be a
  few seconds off. Check a name or a number against the recording before you rely on it.
- The speaker names are automatic too. A moderator's questions can stand under a panelist's name, and a
  change of speaker can come a sentence early or late. Check who is speaking before you attribute a quote.
- Cite the workshop's page on innovate-us.org, with the time link for a quote. Do not cite this copy.
- The files hold what was said in the recording. Workshops without a recording are not here.

## Course transcripts

`innovateus-courses/` holds what the InnovateUS courses teach: for each course its modules, their reading
text and the transcript of every video. The courses themselves run on the course site, behind a free
enrolment; the course pages are on https://innovate-us.org/course.

- [innovateus-courses/README.md](innovateus-courses/README.md) is the index: every course with what you
  will learn in it, its parts, its modules, each with a line on what it is about, and its videos.
  `innovateus-courses/index.json` holds the same structure for programs.
- One folder per course, named like its page: `human-centered-design/` belongs to
  https://innovate-us.org/course/human-centered-design. A course of several parts has a folder per part.
- One folder per module, numbered in course order, with a `README.md` (what the module is about, its
  reading text and its videos), and one file per video with its summary and transcript.
- The same course in one file is on its page's address plus `.md`.

The transcripts are the captions of the videos; each paragraph starts with its time in the video. A file
whose header says "automatic captions" holds a transcript made by speech recognition that no person edited,
so names and terms can be misheard. Quizzes, self-assessments and exercises are part of the course and are
not here. A video that has no transcript yet is listed in its module without a file. Cite the course's page
on innovate-us.org.

Where the course does not describe a video, the line on what the video is about was written by an AI model
from the transcript. It is marked "AI summary" wherever it appears; a video's header and `index.json` say
whose words a summary is (`summary_by`: the course, or AI). Check it against the transcript before you rely
on it, and do not quote it as the course's wording.

The folder is made from the course site by hand when a course changes, not by the hourly update.

## Licence

CC BY-SA 4.0, the licence innovate-us.org states for its content: attribute InnovateUS and link the
workshop's or the course's page. See [LICENSE](../LICENSE).

Made from innovate-us.org on 30 November 2026.

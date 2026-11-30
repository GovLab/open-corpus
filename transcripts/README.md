# Workshop transcripts

`innovateus-workshops/` holds one file for each recorded public InnovateUS workshop: the workshop's details
and description, then the transcript of its recording. There are 311 workshops, from December 2021 to
November 2026.

Each file is the Markdown copy that innovate-us.org publishes for the workshop's page, at the page's address
plus `.md`. The file `how-governments-are-buying-ai-now.md` belongs to
https://innovate-us.org/how-governments-are-buying-ai-now. The list of all workshops with their dates,
instructors and series is [workshops.md](../govlab-open-corpus/references/workshops.md).

## What a file holds

- A header between `---` lines: title, url, date, length, series, instructors, moderators and the recording.
- The description, the learning goals and the speakers with their roles.
- The transcript. A speaker's name stands in bold on its own line, followed by that speaker's paragraphs.
  Each paragraph is one line and starts with a time that links to that moment of the recording.

## Using them

To get all of them, clone the repository:

```
git clone --depth 1 https://github.com/GovLab/open-corpus.git
grep -ril "procure" open-corpus/transcripts/innovateus-workshops/
```

The second line lists the workshops in which a word comes up.

- The transcripts are automatic. Names, numbers and technical terms can be misheard, and the times can be a
  few seconds off. Check a name or a number against the recording before you rely on it.
- Cite the workshop's page on innovate-us.org, with the time link for a quote. Do not cite this copy.
- The files hold what was said in the recording. Workshops held for one partner only, and workshops without
  a recording, are not here.

## Licence

CC BY-SA 4.0, the licence innovate-us.org states for its content: attribute InnovateUS and link the
workshop's page. See [LICENSE](../LICENSE).

Copied from innovate-us.org on 30 November 2026.

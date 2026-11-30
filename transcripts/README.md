# Workshop transcripts

`innovateus-workshops/` holds one file for each recorded InnovateUS workshop, from December 2021 onwards:
the workshop's details and description, then the transcript of its recording. The current number of files
is on the repository's [front page](../README.md).

Each file is the workshop's page as Markdown, in the format innovate-us.org serves at the page's address
plus `.md`. The file `how-governments-are-buying-ai-now.md` belongs to
https://innovate-us.org/how-governments-are-buying-ai-now. The list of workshops with their dates,
instructors and series is [workshops.md](../govlab-open-corpus/references/workshops.md).

A few of the workshops were held for one partner. Their pages and recordings are public, but they are not in
`workshops.md` and the site serves no `.md` copy for them; their files here are made the same way.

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
- The speaker names are automatic too. A moderator's questions can stand under a panelist's name, and a
  change of speaker can come a sentence early or late. Check who is speaking before you attribute a quote.
- Cite the workshop's page on innovate-us.org, with the time link for a quote. Do not cite this copy.
- The files hold what was said in the recording. Workshops without a recording are not here.

## Licence

CC BY-SA 4.0, the licence innovate-us.org states for its content: attribute InnovateUS and link the
workshop's page. See [LICENSE](../LICENSE).

## How the files stay current

innovate-us.org keeps this folder in step with its workshops, as part of the sync that updates the lists:

- a workshop's file is added within the hour once its recording has a transcript;
- it is made again when the workshop's title, date, speakers, series or recording change;
- every file is made again every few days, which brings in a corrected transcript or corrected speaker names;
- the file of a workshop that no longer has a recording with a transcript is removed.

A change made to a file here by hand is overwritten the next time the file is made.

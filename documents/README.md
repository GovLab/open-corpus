# Documents

`govlab/` holds the text of 92 PDF files of The GovLab and its projects: 63 publications and reports, 16 case studies, 10 guides, worksheets and tools, 3 Smarter Crowdsourcing reports. The lists link to them as PDF files, which an assistant often cannot open: some are tens of megabytes. Here the same text is plain Markdown, 4,550 pages and 1,241,224 words in all. 3 of the files are in no list yet; `govlab/index.json` has them without `list`.

For programs, [index.json](../index.json) at the root of the repository says what all of it holds, and [govlab/index.json](govlab/index.json) lists every file of the folder with its PDF, title, date, list, pages, words, language and licence.

## What a file holds

- A header between `---` lines: title, url (the PDF), date where the list gives one, pages, words, language and licence.
- The title, one line with the kind of document, its date, its number of pages and the link to the PDF, and the entry's line from the list (authors and teaser).
- The text, page by page. Each page starts with its number in bold, linked to that page of the PDF, followed by its paragraphs.

## How the text was made

Automatically, from each PDF; nothing in it was written or corrected by a person. The files were made on 11 December 2026 from the PDF files the lists linked to on that day. The hourly updates of the lists do not touch this folder: a PDF that is added to a list later has no text here until the extraction is run again.

- Lines that repeat at the top or bottom of the pages (running titles, page numbers) are dropped.
- A word split at the end of a line is put together again.
- Email addresses and phone numbers are left out.
- A page that is a picture is read with text recognition and marked "(read from an image of the page)".
- Columns, tables, footnotes and figures can be out of order or missing. The PDF is the version to quote from and to cite.

## Using them

To get all of them, clone the repository:

```
git clone --depth 1 https://github.com/GovLab/open-corpus.git
grep -ril "data collaborative" open-corpus/documents/govlab/
```

The second line lists the documents in which a phrase comes up. For the page of a paragraph, look up to the nearest `**[Page N]` line above it. Cite and link the PDF, not the file here.

## What is not here

7 PDF files the lists link to are not in this folder:

- [Building Data Responsibility into Humanitarian Action](https://www.thegovlab.org/static/files/publications/TB18_Data%20Responsibility_Online.pdf): another organisation holds the copyright and it states no licence.
- [Innovations in Global Governance: Toward a Distributed Internet Governance Ecosystem](https://www.thegovlab.org/static/files/publications/gcig_paper_no5.pdf): its licence (CC BY-NC-ND 3.0) does not allow changed versions, and this text leaves parts out.
- [Mass, Computer-Generated, and Fraudulent Comments: Report for the Administrative Conference of the United States](https://www.acus.gov/sites/default/files/documents/Final%20Report%20on%20Mass%2C%20Computer-Generated%2C%20and%20Fraudulent%20Comments%20%28Final%2006-01-2021%29_0.pdf): the site refused the download.
- [Public Sector Digest: Leadership & Change Management](https://www.thegovlab.org/static/files/publications/PSD_Summer_Digest-Digital.pdf): its publisher reserves all rights.
- [Rights-Based and Tech-Driven: Open Data, Freedom of Information, and the Future of Government Transparency](https://www.thegovlab.org/static/files/publications/Rights-Based-and-Tech-Driven-Noveck-YHRDLJ-vol-19.pdf): it is a journal article and states no licence.
- [Today's Problems, Yesterday's Toolkit](https://www.thegovlab.org/static/files/publications/ANZSOG-report.pdf): its publisher reserves all rights.
- [Where and when AI and CI meet: exploring the intersection of artificial and collective intelligence towards the goal of innovating how we govern](https://www.thegovlab.org/static/files/publications/where-and-when-ai-and-ci-meet.pdf): it is a journal article and its publisher holds the copyright.

## Licence

Each file names its licence in its header: the one its PDF states, and where the PDF states none, the licence its site states for its content: CC BY-SA 4.0 for thegovlab.org, and CC BY-NC-SA 4.0 for the PDF files on nesta.org.uk. Some of these licences do not allow commercial use. Credit the authors and The GovLab, and link the PDF. See [LICENSE](../LICENSE).

Four files carry no open licence, and their headers say so: a written statement to the U.S. House of Representatives, a report written with the Natural Resource Governance Institute, and two articles from the journal Analyse & Kritik. Their PDF files state no licence. The text is here by decision of The GovLab, and the rights stay with their holders: quote from these files as you would from any publication, and ask the rights holder before you reuse them further.

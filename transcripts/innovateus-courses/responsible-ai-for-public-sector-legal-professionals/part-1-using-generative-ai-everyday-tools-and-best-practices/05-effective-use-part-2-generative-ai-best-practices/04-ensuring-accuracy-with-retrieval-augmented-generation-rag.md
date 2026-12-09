---
id: "course-video:responsible-ai-for-public-sector-legal-professionals/part-1-using-generative-ai-everyday-tools-and-best-practices/05-effective-use-part-2-generative-ai-best-practices/04-ensuring-accuracy-with-retrieval-augmented-generation-rag"
type: "InnovateUS course video"
title: "Video 5.4: Ensuring Accuracy with Retrieval Augmented Generation (RAG)"
course: "Responsible AI for Public Sector Legal Professionals"
part: "Part 1: Using Generative AI: Everyday Tools and Best Practices"
module: "Module 5: Effective use part 2: Generative AI best practices"
url: "https://innovate-us.org/course/responsible-ai-for-public-sector-legal-professionals"
enrol: "https://course.innovate-us.org/course/view.php?id=44"
length: "9:06"
transcript: "captions of the video"
summary: "This video tackles the challenge of ensuring accuracy in AI outputs by demonstrating Retrieval Augmented Generation (RAG)."
summary_by: "the course"
source: "InnovateUS (innovate-us.org)"
licence: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/), as stated on innovate-us.org"
---

# Video 5.4: Ensuring Accuracy with Retrieval Augmented Generation (RAG)

Course: [Responsible AI for Public Sector Legal Professionals](../../README.md) · [Part 1: Using Generative AI: Everyday Tools and Best Practices](../README.md) · Module: [Module 5: Effective use part 2: Generative AI best practices](README.md) · video 4 of 4 · 9:06

This video tackles the challenge of ensuring accuracy in AI outputs by demonstrating Retrieval Augmented Generation (RAG). It shows how tools like NotebookLM allow legal professionals to analyze specific document sets and reduce hallucinations by providing verifiable sources.

## Transcript

[0:09] Welcome back. In our earlier videos, we explored how AI tools can help us work more efficiently in public sector legal offices and covered strategies for writing effective prompts. Now let's tackle one of the biggest challenges when using these tools: ensuring accuracy and preventing AI hallucinations. Those moments when AI confidently states things that aren't true. Let's start with a practical example. Imagine we're attorneys in our state attorney general's office, and multiple school districts have asked for guidance on regulating student social media posts.

[0:52] Let's explore how different AI tools can help us analyze this issue while maintaining accuracy. First, let's use Microsoft Copilot to analyze a single important document. We want a quick overview of the Supreme Court case Mahanoy Area School District versus B.L., what the court ruled and how it applies to off- campus student speech regulation. Following our prompt guidelines we’ll write: “You are an attorney advising a school district about policies on student speech.

[1:27] Analyze the Supreme Court's decision in Mahanoy Area School District versus B.L.. Summarize the key facts, the court's ruling, and the relevance for school districts in the United States.” From Copilot's response, we learn that the case involved a student suspended from cheerleading after posting frustrated Snapchat messages with vulgar language. The Supreme Court ruled in the student's favor, finding that while schools may have some authority to regulate off-campus speech, the student's First Amendment rights were violated in this instance.

[2:05] This gives us a quick understanding of the case, but before making decisions based on this information, we need to verify its accuracy. Notice that Copilot provides footnotes for each claim, linking to source documents. Clicking these footnotes takes us to the original sources - in this case, the court's ruling on the SCOTUS website. This verification step is crucial because it helps us catch any potential misstatements before we rely on them.

[2:39] But what if we need to analyze not just one case but a range of relevant materials? That's where Google's NotebookLM is, as of this recording, a free tool you can use to try out AI for document analysis. NotebookLM helps you work accurately with multiple documents - ideal for legal work where precision matters. Let's say we've collected 15 documents relevant to our guidance on schools’ regulation of student social media posts.

[3:13] Circuit court decisions from the last five years involving student speech and social media, Supreme court decisions including Mahanoy, our state's education code sections on student discipline, existing school district social media policies. We'll go to NotebookLM.google.com, sign in, click New Notebook and give it a name. Then we upload our documents. NotebookLM accepts PDFs, Word Documents, Google Docs, and text files.

[3:46] Remember to only use publicly available documents. NotebookLM can handle 50 collections of documents, not just 50 documents. NotebookLM processes these documents and creates a summary. We can then ask questions through the chat interface, and it will search through our uploaded documents to provide answers with direct citations to sources. Let's see how this helps us develop guidance. First, we might ask “what key factors do courts consider when determining if schools can regulate off- campus social media posts?” NotebookLM identifies recurring factors from our cases, whether the speech targeted specific students or staff, if there was substantial disruption to school activities, whether the speech involved threats or bullying, the timing and location relative to school hours, or whether school resources were used.

[4:48] We could dig deeper with follow up questions, like “show examples of cases where courts found social media posts caused some substantial disruption.” “What distinctions do courts make between criticism of school policies versus harassment of individuals?” “How have courts treated posts made during remote learning?” This systematic analysis helps us develop comprehensive guidance based on specific legal precedents. Remember, free public tools like NotebookLM aren't appropriate for confidential information since they store documents on external servers.

[5:34] What makes NotebookLM different from standard AI assistants is its use of retrieval augmented generation, or RAG. Think of RAG as a highly efficient legal research assistant who only has access to the documents you provide. Here's how it works: It breaks your documents into smaller chunks, like dividing a lengthy statute into sections. These chunks are converted into “embeddings”, digital fingerprints that capture the meaning of text in a way that allows the system to understand similarities and concepts even when different words are used.

[6:15] This is crucial because it means you can ask about “student discipline” and the system will find relevant content that discusses “penalties for learners” even though the exact words don't match. When you ask a question, it searches this database for content with similar meaning to your query. It pulls information only from your verified sources when formulating responses. This approach significantly reduces hallucinations compared to standard language models that draw from their general training data.

[6:52] For example, if you're researching environmental regulations, a standard AI assistant might give you general information based on its training data or internet search, risking outdated or incorrect information. A RAG-based tool can only access the specific regulations you've provided, ensuring greater accuracy. However, no AI tool completely eliminates hallucinations, so always verify responses and citations before using them in your legal work, even with RAG based tools.

[7:33] RAG is ideal when you need: precise, verifiable answers based on specific documents, analysis of your organization's unique content and policies, up to date information that may have changed since the LLM’s training cutoff, or to trace each response back to authoritative sources. Standard LLMs might be better for: general brainstorming and creative ideation, writing, editing, and data analysis tasks, problem solving that draws on broad general knowledge, or format conversion, or text restructuring.

[8:13] The key difference is whether you need verifiable accuracy from specific sources or more general assistance where absolute precision is less critical. In “Part Two: Designing AI Policy Projects and Societal Impact” we'll explore how a state public defender's office partnered with a university to build their own secure system for handling sensitive legal documents, providing a blueprint for similar systems in your jurisdiction.

[8:45] We'll also discuss how you can use custom GPTs: a specialized version of an AI model that's been tailored to a specific purpose to process documents more efficiently.

Previous: [Video 5.3: Advanced Techniques for Better Results](03-advanced-techniques-for-better-results.md) · Next: [Video 6.1: Wrapping Up Part 1](../06-conclusion/01-wrapping-up-part-1.md)

* * *

Original page: https://innovate-us.org/course/responsible-ai-for-public-sector-legal-professionals · Licence: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/), as stated on innovate-us.org

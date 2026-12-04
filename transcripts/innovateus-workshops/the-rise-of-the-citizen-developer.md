---
id: "workshop:the-rise-of-the-citizen-developer"
type: "InnovateUS workshop"
title: "The Rise of the Citizen Developer"
url: "https://innovate-us.org/the-rise-of-the-citizen-developer"
date: "2026-12-01"
duration: "60 minutes"
series: "AI Insourcing and the Government Product Model"
instructors: ["Sofía Bosch Gómez","Joanna French","Anjith Prakash Chathan Kandy"]
moderators: ["Anirudh Dinesh"]
recording: "https://www.youtube.com/watch?v=yDMn-SNym9k"
transcript: "automatic, from the recording"
source: "InnovateUS (innovate-us.org)"
licence: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/), as stated on innovate-us.org"
---

# The Rise of the Citizen Developer

InnovateUS workshop · 1 December 2026 · 60 minutes

AI is expanding who can help build and improve government services. Policy experts, analysts, program managers, and frontline staff can now use AI-enabled tools to prototype applications, automate routine workflows, and solve operational problems that once required specialized technical support.

In this workshop, you will explore how public agencies can support citizen developers while maintaining the governance, training, and oversight needed to innovate responsibly. You will learn how AI fellowships, internal support models, and cross-functional collaboration can help agencies turn staff expertise into practical service improvements.

## Learning goals

By the end of this workshop, participants will be able to:

- **Identify **opportunities for nontechnical staff to use AI-enabled tools to improve workflows and services.
- **Apply **governance and support practices that help citizen developers innovate responsibly.
- **Evaluate **training, fellowship, and collaboration models that build internal AI capacity.

## Speakers

- **Sofía Bosch Gómez**, Assistant Professor in the Department of Art + Design and Fellow at the Burnes Center for Social Change, Northeastern University
- **Joanna French**, Vice President of Policy and Los Angeles Organizing at Innovate for Action
- **Anjith Prakash Chathan Kandy**, AI for Impact Fellow, The Burnes Center for Social Change

## Moderators

- **Anirudh Dinesh**, CTO, InnovateUS

Part of the series [AI Insourcing and the Government Product Model](https://innovate-us.org/workshop-series/ai-insourcing-and-the-government-product-model-).

Recording: https://www.youtube.com/watch?v=yDMn-SNym9k

## Transcript

Automatic transcript of the recording: names and terms can be misheard, and the times can be a few seconds off. Each time links to that moment of the video. The transcript alone: https://innovate-us.org/the-rise-of-the-citizen-developer.txt (plain text) and https://innovate-us.org/the-rise-of-the-citizen-developer.json (every segment with its start and end second).

**Anirudh Dinesh**

[0:00](https://youtu.be/yDMn-SNym9k?t=0) Let me welcome you once again to this five-part workshop series on AI insourcing and the government product model. Through these sessions, we will explore how AI is changing the way government agencies build, buy, and deliver technology, and how public sector teams can develop solutions that better serve resident needs. We're excited to bring together some of the leading practitioners across the country and from around the world to share their experience of doing this work in practice. In our first two sessions, we looked at how government teams decide whether to build or buy technology solutions and how you move from the mindset of large monolithic projects to products that keep improving over time. Today, we're very excited to discuss the third topic in the series, which is to see how new technologies and ways of working enable what we call community-centered AI, that is, building collaboratively with residents rather than for them. So we'll hear about two tools specifically, the AIEP tool and GrantWell, and we'll also see the people behind them, who they were, what they brought, how they shaped, what got built eventually, and we'll talk about the training and guardrails that let these non-technical contributors take part safely in product building.

[1:14](https://youtu.be/yDMn-SNym9k?t=74) My name is Anirudh Dinesh, and I'll be moderating today's conversation, and I'm very excited to introduce our three speakers for the day. Joanna French is the Vice President of Policy and Los Angeles Organizing for Innovate for Action. Sofia Bosch Gomez is a Assistant Professor in Design at Northeastern University and the Founder and Director of the Public Design Collective. And Anjit Prakash is an AI for Impact Fellow at the Burnes Center for Social Change and Product Lead for GrantWell. So welcome all, and thank you for joining us today. Let me begin by turning it over, Joe, to you to get us started on AIEP. But let me take one step back. Could you tell us a little bit about Innovate for Action and the families you work with, please?

**Joanna French**

[2:02](https://youtu.be/yDMn-SNym9k?t=122) Absolutely. Thank you so much, Anirudh, and thank you to the team at the Burnes Center and Innovate US for welcoming me. My name is Joe or Joanna French, and Innovate for Action is an organization that is fundamentally dedicated to building the capacity of parents to organize, advocate, and demand community public schools for their children. So we use the principles and a model of community organizing where we work very closely with parent leaders, primarily Black and Latinx parent leaders across California, parents of multilingual learners, and parents of students with IEPs or students receiving special education services. We organize them, we do trainings, and we have a model where those parents come together and really decide and vote on what we call issue cuts, where they decide what they wanna prioritize in terms of what change they want to make in K through 12 public education systems.

[3:03](https://youtu.be/yDMn-SNym9k?t=183) And so over the course of about more than 15 years, we have organized many families across California, and then we've also trained thousands of community organizers and other organizations in our model of organizing across the country. And so it's really wonderful to be here with you all.

**Anirudh Dinesh**

[3:25](https://youtu.be/yDMn-SNym9k?t=205) Amazing, and could you tell us a little bit about how the AIP tool came to be? Where did that need come up for the first time?

**Joanna French**

[3:34](https://youtu.be/yDMn-SNym9k?t=214) Absolutely, so a group of parent leaders in San Francisco really began organizing around a problem that they were all experiencing, which is they had students receiving special education services. So all of their students had what's called an IEP, Individualized Education Program, and that is the legal document that a student receives that documents what services and accommodations they need to simplify it in public education. And so that group of parents, primarily moms in San Francisco Unified, many of them, their first language or home language was not English. Primarily Spanish and for several Mandarin, and many of them were experiencing long delays in receiving translated IEP documents, which meant that they could not give informed consent in the IEP process. They couldn't ask questions, they couldn't advocate for their children, and it really ultimately delayed the quality services that their children needed in their education.

[4:41](https://youtu.be/yDMn-SNym9k?t=281) And so those moms began organizing and ultimately passed a policy in San Francisco Unified School District, a very comprehensive policy that ensures a timely high quality translation of written documents, including the IEP, and timely quality interpretation during IEP meetings so that families whose home language is not English can fully engage in the process. As many don't realize, even though translation and interpretation are guaranteed rights, there's no specificity across the country in terms of how quickly families receive translated documents or the quality of translation or interpretation. So they organized, they passed a policy in 2022 in partnership with the school district and school board. From there, we began organizing at the state level, and I had the honor of working with families and partner organizations across California to pass a bill in 2024, but we knew that bill didn't go far enough in solving this problem.

[5:47](https://youtu.be/yDMn-SNym9k?t=347) And so we were so thrilled to get to partner with you all at the Burnes Center to co-design this tool.

**Anirudh Dinesh**

[5:56](https://youtu.be/yDMn-SNym9k?t=356) So let me take that and pass it off to Sophia, who is part of that team that built the tool. Sophia, could you tell us a little bit about AIEP itself? Sophia, can you hear me?

**Sofía Bosch Gómez**

[6:25](https://youtu.be/yDMn-SNym9k?t=385) Okay, I am so sorry, it cut for a minute. Can you hear me? So AIEP is a tool that is designed

**Anirudh Dinesh**

[6:28](https://youtu.be/yDMn-SNym9k?t=388) So, yes, I can hear you. I was just asking, could you tell us a little bit about AIEP

**Sofía Bosch Gómez**

[6:31](https://youtu.be/yDMn-SNym9k?t=391) to help families and partners

**Anirudh Dinesh**

[6:32](https://youtu.be/yDMn-SNym9k?t=392) and the problem you were tackling

**Sofía Bosch Gómez**

[6:33](https://youtu.be/yDMn-SNym9k?t=393) to get the most out of their translation process.

**Anirudh Dinesh**

[6:34](https://youtu.be/yDMn-SNym9k?t=394) and who was involved in building it?

**Sofía Bosch Gómez**

[6:37](https://youtu.be/yDMn-SNym9k?t=397) Yes, absolutely. Yes, absolutely. So AIEP, as Joanna was mentioning, is a project that we developed collaboratively between Innovate for Action and the Burnes Center for Social Change. AIEP basically is a free open-source AI tool that helps parents understand and navigate their children's IEPs, individualized education programs. And as Joanna mentioned, an IEP is legally binding document that outlines educational services and supports for a child with disability. And these documents can be incredibly long, technical, and very difficult to understand, particularly for families whose home language might not be English. So the problem we were trying to tackle wasn't just how to use AI to summarize a document, it was how to make information accessible so parents could meaningfully participate in decisions about their children's education.

[7:38](https://youtu.be/yDMn-SNym9k?t=458) So from the beginning, we worked with parents and special education teachers to design the tool. And both parents and teachers played different roles in the process. Parents really brought in the lived experience. They helped us understand the IEP process from an emotional perspective, helped us understand what information mattered, what was confusing, how the tool should communicate the document's information. And these parents, this core group of parents ended up becoming paranavigators. And I'm sure Joanna will talk a bit more about paranavigators. But these were parents who were not just helping us develop the tool, but really helping other families navigate the tool, use it, build trust, and connecting back to us, bring feedback back to the team from other parents beyond that core group. Special education teachers and subject matter experts helped us understand how to interpret documents more accurately and really consider what information might be missing from the AI-generated summaries.

[8:48](https://youtu.be/yDMn-SNym9k?t=528) And I think throughout this process, none of these would have been meaningful and we would not have been able to do this without Innovate for Action because they really facilitated the connection between the burn center and the families. They helped us connect with paranavigators because they have a really deep relationship with parents and with some of these subject matter experts and teachers that we talked with. So I think kind of the highlight for me out of this project is that trust goes beyond just a specific project. It's something that is built throughout the years and that is something that Innovate for Action really supported us with. So yeah, that's a little bit about the project.

**Anirudh Dinesh**

[9:36](https://youtu.be/yDMn-SNym9k?t=576) Amazing. It was truly incredible to see the number of stakeholders in this process who came together to create this tool. I have a few screenshots of the tool itself, which I'll show briefly before we go to Anjit for to talk about the next one. But let me... Let's see this. Oh, sorry. Wrong screen. Sorry. So this is the upload screen on AIEP while the document is processing in the background because Innovate for Action works with parents. Often we know that there are rights that parents have in this AIEP process, in the IEP process that often they're not aware of. And so we took this opportunity of the three or four minutes that it takes for the document to process to showcase some of those parent rights and make use of that time. Once the document is processed, it creates this sort of very simple summary of the IEP document broken down into sections like the strengths and eligibility and so on of the child.

[10:46](https://youtu.be/yDMn-SNym9k?t=646) And when you expand one of those sections, you find the citation to where the information is in the original IEP document. You find it in short, simple sentences. There's also a text to speech option that we added for audio. It's translated as Joe was mentioning earlier. All of the content is translated into the language of the parent's choice. So in this case, Spanish, but we supported three other languages, Vietnamese, Mandarin, and Spanish. And finally, not just translating into a language of their choice, but also translating some of these content and translating some of these jargon that's sort of heavily loaded technical information that's in the IEP, translating that into clean language. This was something that, again, Innovate for Action helpfully put together a glossary of complex educational terms that could be translated in the tool. So the tool is live. We'll put the link in the chat for those of you who are interested in taking a look. Please take a look at that. We'll put the link.

[11:47](https://youtu.be/yDMn-SNym9k?t=707) But let me, we'll come back to AIP in a second, but let me bring Anjit into this conversation. So Anjit, you worked with the state of Massachusetts to build a tool called GrantWell. So can you start by telling us what was the problem you were tackling there and then walk us through GrantWell?

**Anjith Prakash Chathan Kandy**

[12:04](https://youtu.be/yDMn-SNym9k?t=724) Yes. So GrantWell, the idea was to build an AI-powered grant writing tool, especially for these smaller municipalities and organizations. Those don't necessarily have a dedicated grant writing team. So we had an opportunity to go to these roadshows with the Federal Funds and Infrastructure Office of Massachusetts. And we were talking to the people. And then we realized that writing a grant wasn't necessarily their first problem. A lot of them didn't even know that what grants were available to them. And even if they found a grant, they had to go through these lengthy documents, which used to be like 20 to 40 pages, whether to just figure out that if they were eligible or whether it was worth their time spending. That's how GrantWell evolved to what it is right now. We essentially help people with three things, finding the grants, understanding, and writing the grant applications.

[13:14](https://youtu.be/yDMn-SNym9k?t=794) I can maybe give a quick walkthrough or...

**Anirudh Dinesh**

[13:18](https://youtu.be/yDMn-SNym9k?t=798) Please, please, please show us what GrantWell looks like too.

**Anjith Prakash Chathan Kandy**

[13:22](https://youtu.be/yDMn-SNym9k?t=802) Sure. Okay, can you see my screen?

**Anirudh Dinesh**

[13:34](https://youtu.be/yDMn-SNym9k?t=814) Yes. Perfect.

**Anjith Prakash Chathan Kandy**

[13:36](https://youtu.be/yDMn-SNym9k?t=816) So users can come in and search for the grants based on what they are looking to find. They can use any use cases, or if they have the grant name, they can just enter that. So as I've done here, it's like grant to build bike lanes, and it has suggested some of it. Once they find a grant, we provide a summary of the grant document, including things like the eligibility criteria, the required documents, the narrative sections which need to be in the application, as well as the key deadlines. If they have any more specific questions, we also have a chatbot, which has access to the actual grant documents. And they can also go back to the source and verify as we have cited all the things what we have written in the chatbot.

[14:37](https://youtu.be/yDMn-SNym9k?t=877) And once they decide to apply, instead of giving them a set of blank chat window, we kind of help them to prompt the AI by giving them the section to write the basic information, giving them a questionnaire. So this kind of relates to what all sections are being written. Also, And of helping them to upload any supporting documents. And based on these answers and any supporting documents, we generate a draft that they can edit, review or export. Also, I would like to mention that we have launched Granville in Massachusetts in March this year, and we're also doing an internal pilot running in Colorado and working in the states.

**Anirudh Dinesh**

[15:32](https://youtu.be/yDMn-SNym9k?t=932) Amazing. So Anjith, could you tell us a little bit more about those voters? So who are the people you met with? They were primarily non-technical users of the tool, if I'm not mistaken.

**Anjith Prakash Chathan Kandy**

[15:45](https://youtu.be/yDMn-SNym9k?t=945) So the people who we met were municipal leaders, people from the community who were like, they just knew that they had to get this money out of these federal grants or state grants. And they always knew that they have to go through the grant process, which is usually two to three weeks long. They take a lot of time just to realize that they were not really eligible for it. So that's where we kind of went in and we just try to have the conversation with them. Like we kind of talk with them to their day-to-day experience, the problems they face, and how they currently get things done. And then it's our job to figure out how technology can help them there.

**Anirudh Dinesh**

[16:36](https://youtu.be/yDMn-SNym9k?t=996) That's amazing. And Joe, so this was a similar process that you had with AIEP as well, working with the parent navigators. So could you take us into one of those sessions with the parent navigators? What were they asked to do? Did they tell you something that changed what ended up getting built?

**Joanna French**

[16:55](https://youtu.be/yDMn-SNym9k?t=1015) Absolutely. So it's great to reflect back on those early sessions we had co-facilitated by Ani Yu and Sophia as well. And there have been so many changes we've made as a result of these co-design sessions. But basically what we would do is host many small co-design sessions and focus groups with parent leaders or parent navigators. In the early days, one of the first ones we held, we were in a meeting, a room in person with them. And we shared the original draft of the tool, the design of the tool. And you all walked parents through it. And then in real time, we sat with them and kind of walked them through how to create a user account. And one of the immediate kind of tangible changes we realized was the way users would log in initially was designed with an email address. And very quickly, parent leaders told us that's not gonna work for us. Let's make sure there's an option to either use an email or a phone number.

[17:58](https://youtu.be/yDMn-SNym9k?t=1078) And rather than having to memorize a password, instead have just an automatic verification code sent to the phone number. So that was one example of just a change that I don't think we would have caught very quickly had we not immediately brought the tool into these kind of co-design sessions with parents. And I'm so happy to say we're continuing to iterate on the tool. One of the recent changes, something we heard about very early on was the need to be able to compare IEP documents over time. So for one child, for a parent to be able to not only upload their current IEP, but to upload previous IEPs and to be able to kind of track that progress. And I'm so happy to say that's something we're hoping to continue building out. It's a more complex technical change, but it's something we're hoping and planning to build out in the coming year. And the final thing I'll say is it was so wonderful the way we were able to work with Sophia, you on this project, where Sophia basically created a grid so that as parents shared their feedback, we could kind of classify the changes into whether it was an easy or challenging lift and the level of impact that it would make.

[19:18](https://youtu.be/yDMn-SNym9k?t=1158) So for example, if it was an easy technical change to make and made a significant impact on the user's experience, improving the user's experience, we knew, okay, this is a great place for us to begin. So I think, yeah, I'll pause there, but the process, you know, there are so many moments that stand out and how those co-design sessions worked.

**Anirudh Dinesh**

[19:40](https://youtu.be/yDMn-SNym9k?t=1180) I will ask Sophia to tell us a little bit more about the prioritization in a minute. But first, Sophia, those co-design sessions were itself designed in a, you know, it has to be designed in a very specific way to get this kind of feedback from parents. So walk us through what you put in front of the parents to get this useful feedback from people who might not necessarily describe a technical need. So they might be, so how did you get this sort of feedback from them?

**Sofía Bosch Gómez**

[20:12](https://youtu.be/yDMn-SNym9k?t=1212) Yes, thank you. Thank you for that question. I think something that happens a lot in participatory design is that questions around things that we are imagining as the technical team are very abstract. So you can just kind of walk in and say, what do you want this AI tool to do? It's too abstract of a question. And it assumes that people are already understanding kind of technical aspects of it. So instead, what I really like to do in participatory sessions is to put something concrete in front of people. And that is what we did with parents and teachers. So we basically use prototypes as provocations to elicit reactions, positive, or challenge certain aspects that we are implementing in that first draft, that first prototype. So we basically, what we did is we created a very first prototype of how we as a technical team were imagining the AIP tool.

[21:17](https://youtu.be/yDMn-SNym9k?t=1277) And then we put it in front of parents and that allowed us to have very rich conversations around not only features that needed to be designed very differently, as Joe was mentioning with the login, but also what were some of the things and tasks that parents were imagining this tool would accomplish. So it allowed us to help to get a reaction on the tool itself, but also the information, what was useful, what was confusing, what was missing. And that I think is really, really valuable, especially when that allows us to move at different levels from the structure of the tool to very specific feedback on the sort of language that we are using. So for example, in one of those very early sessions, parents shared with us that the language felt a little bit too technical. So we shifted the language and then we had a section that was titled, Know Your Rights.

[22:22](https://youtu.be/yDMn-SNym9k?t=1342) And they shared with us that when we would translate that into Spanish, it felt extremely confrontational instead of empowering. So that allowed us to go back and make minor kind of changes from their comments and their feedback, but also to think about the larger kind of structure and design of the tool.

**Anirudh Dinesh**

[22:42](https://youtu.be/yDMn-SNym9k?t=1362) So that's a super valuable insight about how, and the series is about how AI is enabling more of this sort of co-design with non-technical users, that rapid prototyping exercise, super, super valuable. Just to go one step deeper into that, AI, because the tool is extracting summaries based off of a prompt, you created this, what we call unboxing the prompt, which was another way to make the tool more accessible to the parents. Could Joe, Sofia, whoever wants to take this, could you tell us a little bit about that briefly, please?

**Sofía Bosch Gómez**

[23:20](https://youtu.be/yDMn-SNym9k?t=1400) Do you want me to jump in? Yes. Okay, perfect. Yes, it is. I think this was actually one of the most interesting parts of our process, because usually when we think about participatory design, we really, we think about bringing in people to design artifacts, interfaces, kind of the final product. But here we were inviting people and parents specifically to help us design kind of the, the behind the scenes of the tool. So basically what we did is that very pragmatically, any Gen AI tool makes design choices through written form, through prompts, written prompts. And therefore the prompt is determining exactly what information the AI needs to extract, what it needs to prioritize, what it leaves out, how it communicates it. So basically we took those instructions and shared them with parents, where parents could co-create with those prompts.

[24:27](https://youtu.be/yDMn-SNym9k?t=1467) And we were able to make shifts that were extremely precise from the minutes, the way that minutes for every service were communicated, the place and the description of the goals and the services. But also, for example, something that was actually, I think, an emotional demand. Parents shared with us that talking about the strengths of their children was extremely important as well. And so we made it an explicit request within the prompt to have that strength section as the first section that you see when the summary comes up. So I think not only designing how the tool will work and how the tool looks, kind of in thinking about interfaces, but really thinking about how we brought them in into designing the bones of the tool.

[25:28](https://youtu.be/yDMn-SNym9k?t=1528) And I'll pass it to Jo, who has her hand up.

**Joanna French**

[25:32](https://youtu.be/yDMn-SNym9k?t=1532) Yes. Just one thing I want to add to that because I think the strengths piece was such a good example, Sofia. I want to just emphasize that I think we see so much in co-design or human-centered design, whatever we call this kind of area, participatory design, people using focus groups, but using them in kind of a one-off way versus a very intentional, ongoing way. And I just want to emphasize and thank the team at the Burn Center, especially you two, Sofia and Anirudh, because I think part of what was so beautiful about the way this unfolded was the mindset shift of truly believing that parents and particularly families knew best how to, what was going to work for them and for other families. And that's something that, I think it's one thing to kind of take on the goal of doing co-design, but it's another thing to really truly see families or whoever the end user is as the true expert in what the design should look like versus kind of convincing someone of a solution that may not be really what they need or what they want to see.

[26:49](https://youtu.be/yDMn-SNym9k?t=1609) And so I think, I just want to name that because I think the mindset, it goes much deeper, the belief in people's ability to really design solutions to their own community's problems. And that felt just so transformative about this process.

**Anirudh Dinesh**

[27:06](https://youtu.be/yDMn-SNym9k?t=1626) And Anshit, you had a similar experience with the roadshows with GrantWell. So can you give us an example of something you changed in the tool based on what you heard? And what would you tell another team who goes to run a roadshow like that?

**Anjith Prakash Chathan Kandy**

[27:22](https://youtu.be/yDMn-SNym9k?t=1642) Yeah. So as a, yeah. For the example, what I would like to say is, so regarding the summarization feature, what we have, so rather than expecting someone to read the entire grant document, we started providing the summaries of the things that mattered most to them. And if they wanted to know something beyond that summary, they could have the conversation with the document itself. And if I were to advise another team running a roadshow, I would say, just don't go there to showcase what you have built. Go there to understand what you should be building. And it's good to have something working that people can react to, but because it's much easier for someone to give a feedback or something they can interact with, but at the same time, have an open mind to changing what you have built from scratch up if you have to.

**Anirudh Dinesh**

[28:31](https://youtu.be/yDMn-SNym9k?t=1711) I love that. We're actually already at the 30-minute mark. And we have so much to get through. So I'll try and rush us through some of these. So just to go back, Sofia, to something Joe mentioned earlier about prioritizing the feedback. So naturally, you're getting a lot of feedback from parents during these sessions. So can you tell us how you decided what to act on, what to set aside? How do you avoid being overwhelmed by feedback?

**Sofía Bosch Gómez**

[29:01](https://youtu.be/yDMn-SNym9k?t=1741) Yes, that's a great point. I think especially when you have feedback coming from multiple or different stakeholders, it's challenging to process. In the case of AIEP, what we did is we created a matrix that Joanna was mentioning at the beginning in which basically we were trying to map out the magnitude of change. Is this just a simple adjustment or will this require a meaningful redesign? And from there, we also mapped out a time horizon. So is this something that we can address in the short term or is this going to take more than a year? Because at the end of the day, we did have certain restrictions, right? We were working within a certain grant within a certain amount of time. And so that allowed us to actually address the things that were kind of easier to implement and to do in a faster form and to leave a little bit that kind of wish list of what ideas that we're coming through but that we knew we were not going to be able to implement in a year but became part of that wish list.

[30:10](https://youtu.be/yDMn-SNym9k?t=1810) And I absolutely love hearing that there's gonna be this new feature of being able to upload multiple IEPs for the comparison of them because this is one of those things that was within that wish list from those very early sessions. So I think different teams might work differently. For me, a simple matrix where you can just put all the comments, start clustering them, see how many come up. If there's one recurrent topic that allows you also to understand what to prioritize and if it's something that's coming up in every session then you actually

**Anirudh Dinesh**

[30:47](https://youtu.be/yDMn-SNym9k?t=1847) want to pay attention to that. Amazing. There's actually been a few questions in the chat and I don't want to miss this topic which is the sort of the risks around this, right? So there's the privacy risks especially with the IEP and with grant while the risk of sort of hallucination and so on. So we'll come to both of those but let me start with Jo. Could you tell us a little bit about the concerns that families raised and how did you build that trust which was one of the

**Joanna French**

[31:15](https://youtu.be/yDMn-SNym9k?t=1875) questions in the chat I saw earlier. How do you get parents to trust the AI? Absolutely. This is the most I think frequently asked question both by parents, partner organizations, partners within school districts or schools, advocacy orgs and for good reason because ultimately an IEP document, as Sophia mentioned, it is a legal document and it has a great deal of sensitive information and so as we were designing this the top priority of our entire team at Innovate for Action and at the Burnes Center was on confidentiality and privacy and so I'll just share the way we protect privacy in this. So it's very very different than just taking an IEP document and uploading it to you know any kind of generic AI platform, chat GPT, whatever because ultimately when a user creates an account, one, they are the only person who, thank you Annie for sharing this, they're the only person who has access to anything within their account. So our staff, engineers, no one ever has access to what's in their account but more importantly as soon as a user uploads their IEP, their child's IEP, we use AWS Comprehend and it automatically detects any personal data. So that includes names, phone numbers, sensitive information, what we call PII, personally identifiable information and it fully redacts that and creates a new document that has a placeholder for those identifiers including information about staff within schools. For instance, the IEP team, you know teachers, we take all of that, we want to protect all of that sensitive information. So the tool first creates a redacted version of the IEP with those placeholders and then that redacted version gets processed with our open AI tool. That is how we're ensuring that we are never training the tool

[33:20](https://youtu.be/yDMn-SNym9k?t=2000) or sharing any personally identifiable information with the AI platform. And to your second question for kind of how we communicate this and build trust, trust as Sophia said it takes time right and so in part our relationships that we've built on the ground, that is kind of our entry point. And so when we did our first pilot in San Francisco Unified, parents connected with other parents and this is where our model, the parent navigator model completely is how we were able to pilot this tool because parents were trained and received a stipend to then learn how to use the AI tool. They were the ones who initially participated in co-design sessions. All of those parents were themselves parents of children with IEPs who had used the tool, understood how it worked and then they became really the ambassadors of this tool and shared it with other families, trained other families through school presentations, community events and this has been our model of how we're continuing to share this tool. So when, I want everyone on this call to take away that this tool is accessible and you can use it right now and anywhere in the country and it will do, we think, a pretty good job of summarizing and translating the summaries of IEP documents. However, I think the value of our pilots has really been that intentional parent navigator process where we train local families to then share the tool with other families. So if anyone is interested in piloting this in another region, please let us know. We would love to connect because we think folks on the ground and other places are best suited to help set up those pilots through their trusted

**Anirudh Dinesh**

[35:13](https://youtu.be/yDMn-SNym9k?t=2113) community partnerships and relationships. Amazing. And Anjit, let me come to you quickly about this question of the AI essentially making up stuff, right? Because now you're trying to pull out some grant information from these funding opportunities. We can't afford those kinds of mistakes. So when you built GrantWell, what were those sort of safeguards that you had in place?

**Anjith Prakash Chathan Kandy**

[35:39](https://youtu.be/yDMn-SNym9k?t=2139) So with grant applications, as you mentioned, even something as simple as getting a deadline or the eligibility requirement wrong can have a really significant impact. So when someone asks a question about a grant, we give it the relevant information from the actual grant documents and make sure there are citations so that the users don't have to take a word for it. And on the writing side, we don't want the AI to make up information, which is hallucination. So if something is missing, we would rather highlight it saying that you have missed this section, you have to write it down, and ask the user to fill it in rather than it hallucinating. And to talk more on this, there is also a security part to this where a lot of the people are concerned about where this data goes when they are trying to enter some of their confidential data. So we run everything on AWS infrastructure. And the setting what we have done is that the data which the users provide isn't used to train any AI models. And something I always say is that something I always say is that ultimately, we are very clear that Granville is just a assistive tool. And we're not trying to take the human out of the process. And the idea is to make the work easier and give them the ability to verify what AI is telling us to then go forward

**Anirudh Dinesh**

[37:11](https://youtu.be/yDMn-SNym9k?t=2231) with that. One thing I'll add to what Anjit just shared, this is also in response to a couple of links that were shared in the chat. One was the Massachusetts version of Granville, and then the Granville.us, which is the sort of generic version. The tool was originally built for the state of Massachusetts, with their federal funds and infrastructure office. But we're now trying to build a version of it which is generic, which can be used by other states across the country, Colorado being one of the first ones to take us up on that offer. But Granville is open source, and anybody who's interested can deploy their own instance within state infrastructure through our infrastructurist code that we've built. So that's the reason for the two versions. Granville.us is open to anybody. The state-specific versions also pull in state grants in addition to federal grants. So that's just to call that out. Okay, I'm going to maybe just quickly pivot us to the last section here, and then we'll go into a number of questions in the chat, which I've been trying to answer as we go. But Jo, can you tell us a little bit more about the training aspect of this? What did the training look like, and what has to be in place

**Joanna French**

[38:26](https://youtu.be/yDMn-SNym9k?t=2306) for something like this to be successful? Yes, absolutely. So we just finished a round of training with our new cohort of parent navigators in Los Angeles. And so I think a few things need to be in place for it to be successful. So we were very intentional about opening the opportunity for parent navigators among existing parent leaders who we already had those deep trusting relationships with, and parents who had some experience already navigating the IEP process. We really wanted them to be able to have that empathy, whether they themselves personally have navigated the process, which the majority have, and the majority also have their home language is not English, or whether they had worked in special education in some capacity with other families. So I think that is critical, that having those pre-established trusting relationships with parents who have their own direct experience. And then for the trainings, we did a series of in-depth trainings. Parents receive stipends to participate in all of the trainings alongside the stipends to continue participating as the parent navigators or ambassadors of the tool. And trainings have now included everything from how to use the tool, you know, the history of the tool's development, to actually giving their own feedback, participating in a co-design session. So even though the tool's in a much different place than it was two years ago or three years ago than when we started, there's still, of course, so much to be improved upon. And so very early on, we started the co-design sessions with our new group of parent navigators. And then we also more recently have added in, with the support of our partner, SPEDucational, Lisa Mascobados at SPEDucational, an amazing organization in LA. She has deep knowledge and experience in special education and basically implemented a three-part training

[40:31](https://youtu.be/yDMn-SNym9k?t=2431) on the IEP document so that parent navigators also have that in-depth knowledge of, you know, they're, we're not expecting, it takes many years to become a legal expert in the IEP process, and that's not the goal. But really the goal was we want our, the navigators to understand how to refer families they meet with to other organizations and services who are navigating, you know, special education. So yeah, from there we also did, so Innovate, because we have a community organizing and canvassing model, we also trained navigators on our model of canvassing, you know, how to be in the community, how to share the tool, how to follow up. So that work is ongoing and yeah, it's, it's, we're very excited to keep building that out.

**Anirudh Dinesh**

[41:23](https://youtu.be/yDMn-SNym9k?t=2483) And Sofia, if, if you had to do this all over again, what would you do differently?

**Sofía Bosch Gómez**

[41:32](https://youtu.be/yDMn-SNym9k?t=2492) Oof, that's, that's a hard question. I think, I think I would try to open up the design process even more, so that there, at the end of the day, there is a little bit of a discrepancy when we come to implement some of these features, because they become a technical thing, right? So perhaps creating kind of even more rapid prototyping so that we could do a lot of little tests to get to where we wanted to go. I think that we had a big wish list towards the end of the project of many things that we wanted to implement. I think many things that we still want to implement. And so perhaps creating a little bit of a tighter loop to, to have, to have more things implemented. But I'm overall extremely proud of the, of this tool and the work that we

**Anirudh Dinesh**

[42:27](https://youtu.be/yDMn-SNym9k?t=2547) did. So I don't know, it's a tough question. It is a tough question. And we're continuing to do the co-design sessions with, with the communities we're working with. So it's very exciting to see it evolve. And finally, Anjit, very briefly, could you also tell us, please, about GrantWell and how you're incorporating the feedback from users and what's happening over time? Who owns GrantWell? Like I mentioned, there's the Massachusetts instance,

**Anjith Prakash Chathan Kandy**

[42:55](https://youtu.be/yDMn-SNym9k?t=2575) there's this public instance. How is, how is that working? So we get the feedback directly from the users through our government partners, through the demos, through our regular meetings. We also have these cohort calls where we bring our state partners together. It's quite useful because when one state brings up a requirement or a feature, which another state has never thought of, but they realize that that would be useful for them. So those are kind of helpful. And whenever we receive the feedback, we try to understand the actual problem behind it before we try to jump into implementing something. Also talking about the flexibility, we are also moving towards a common GrantWell core. What that does is it will be easier for different states to use it and to have the flexibility to customize it on their own requirements. And once we make these core product, it can potentially benefit all of them. Yeah.

**Anirudh Dinesh**

[44:10](https://youtu.be/yDMn-SNym9k?t=2650) Amazing. There's so many questions in the chat. So let me bring us to the Q&A part of this. I tried to answer as many as I could in the, in the chat, but maybe Joe, I'll start with a question that Sari asked about whether school district leaders were involved or was it fully parent facing? Could you tell us a little bit more about the others other than the parents

**Joanna French**

[44:32](https://youtu.be/yDMn-SNym9k?t=2672) who was involved? Yes, absolutely. So our primary co-design sessions were with families first and foremost, but we were so happy to be able to do some co-design sessions and focus groups with others. So including educators, as Sophia mentioned, folks who either had been special educators or general education educators also other advocacy organizations. So experts that do advocacy, legislation, legal rights in special education, and then also some school leaders as well. So we've particularly, we've been really excited to be able to pilot this. Now we have an MOU to pilot this within a specific elementary school that in San Francisco that has a high percentage of students with IEPs whose families, their home language is not English, so we're very excited to more intentionally pilot within a school district. Right now, most of our pilots have been targeting a specific group of families across the school district, but we haven't piloted through a school district, if that makes sense. And so we're continuing to kind of expand because we want to make sure that these pilots show the positive impact that this tool can have, so that ultimately our goal would be able to pilot and partner closely with school leaders, district leaders, and ultimately state leaders to make sure that this is accessible to any family

**Anirudh Dinesh**

[46:08](https://youtu.be/yDMn-SNym9k?t=2768) navigating this system. Amazing. Anjat, there's a question about Grantwell from Francisco who asks about the chat sessions feature. Is that for preserving the history of chats for a given user or can you tell us a little bit more about chat sessions?

**Anjith Prakash Chathan Kandy**

[46:28](https://youtu.be/yDMn-SNym9k?t=2788) Yes, so those are usually used to ask more questions. So if you have, so we have the summary as I mentioned, but then if you wanted to know more about it, you kind of go in and have the chatbot, interact with the chatbot, and the chat sessions you can retrieve it later if you want to. So if you have searched some of the things which you wanted and you wanted to keep it there, share it with your colleagues, so that's where we kind of store it so that it would be later useful

**Anirudh Dinesh**

[46:59](https://youtu.be/yDMn-SNym9k?t=2819) for you. Amazing. Let me look at some of these other questions here. There's a question from John about the models. What do you recommend for rapid prototyping for the co-design sessions?

**Sofía Bosch Gómez**

[47:19](https://youtu.be/yDMn-SNym9k?t=2839) Sofya, Anjat. Hi. Please, Sofya. So I don't think there is a model for rapid prototyping. I think there are different levels of fidelity for the prototypes. I would suggest just doing very low fidelity prototypes at the beginning. Just get something tangible into people's hands. It can be from sketches. It can be printed out. It does not need to be fancy. And from there, try to iterate and get something that kind of builds on its fidelity as you go through the project until you have a fully working prototype where you can actually test features, test times, color contrasts, and you can get really into the details of the design. But at the beginning, I would just recommend but at the beginning, I would just say try to get something tangible, even if it's just a draft into people's hands.

**Anirudh Dinesh**

[48:15](https://youtu.be/yDMn-SNym9k?t=2895) There was a question from Bill earlier, which I answered in the chat, but Christine has spoke to me to answer it out loud as well. So Bill's question was if AIP and Grantwell are available with instructions for each state to implement. And Bill, so this is actually the focus of this entire series, is about this model of build once and share widely. And so Grantwell, having been built in Massachusetts, is now free and open source for other states to take and deploy. We have been working with a cohort of states to do this, and we'd love if there's other states who are interested in joining the cohort to please join us. We'll put our email address in the chat. And the goal is to hear resident needs and community needs from you all and then to iterate and build this product brick by brick as we go. So yes, we would love to collaborate. Please, please get in touch. We'll share the contact information in the chat. Let's see, we have about 10 more minutes. So Jim asks, what is your approach to its advocacy for spurring citizens to contact their legislators directly? Do you provide a model letter? Jo, I guess this is an advocacy question,

**Joanna French**

[49:31](https://youtu.be/yDMn-SNym9k?t=2971) canvassing question for you maybe? Yeah, Jim, excellent question. I think it depends. I will say innovate. So we do organizing work. Sometimes we'll do mobilizing, which I think your question really speaks to, where we mobilize a large base to take one action towards some sort of change. But I will say more of our work is on deep community organizing, which is a smaller, typically a smaller group of people who we build deep relationships with and build the capacity of, and then they lead meetings. So for example, a letter would be actually written by parent leaders and sent directly to legislators. And for example, even later today, we're holding a research meeting with a leader in Los Angeles Unified. Parents fully developed the agenda. They are fully leading. It's not led by staff. They're leading that meeting with that decision maker at the district level. We do the same at the state level with legislators. And so our model is a little different, if that makes sense. We don't often use a larger platform to do a petition. I don't know if that fully answers your question,

**Anirudh Dinesh**

[50:47](https://youtu.be/yDMn-SNym9k?t=3047) but yeah. Amazing. One more question. So this one's from Lavender, who asks, when agencies shift from buying AI products to building with citizen developers, who owns accountability when an AI built tool makes a bad decision? And how are you keeping oversight from becoming the bottleneck that defeats the whole point? I can take a stab at that just using Modrito's privilege here, because we had a session on this a couple of weeks ago with, actually three weeks ago now, with Jeffrey from California. And they were talking about how we go change the way that we do procurement in government, essentially. So to go from creating these sort of monolithic, long documents with technical requirements as a starting point, and flipping that and going and asking for what the resident actually needs, and creating this sort of challenge-based procurement. And so it requires a lot of reform in procurement rules itself to enable this kind of co-design, co-creation build process. And at the end of the day, the responsibility for what the AI says lives with the developer. And so adding the guardrails that Joe and Sophia were talking about in terms of the data privacy, and as Anjit was saying on hallucinations, ensuring that everything is well-sighted, is really that on the technical side there's a bunch of those things that we've been trying to do as well. So the workshop recording of that conversation, of the first two sessions, I think we can put in the chat for those who are interested in a deep dive on that. Okay, let me see if there's one final question in here. I don't see any others that are unanswered. If there's... Sari asks, how do you ensure there isn't a negative perception of applications that are generated with AI? Anyone wants to take that one?

[52:56](https://youtu.be/yDMn-SNym9k?t=3176) I guess it's related to the trust question, I guess, right, Sophia, that you were talking about earlier.

**Sofía Bosch Gómez**

[53:07](https://youtu.be/yDMn-SNym9k?t=3187) Yes, I don't know if I fully understand the question. So negative perception of applications that are generated with AI. Sari, do you mean like documents or the outcomes of what is inputted on the tool and then the summary? If you could clarify a little bit your question, I could take a stab at it. Thank you.

**Anirudh Dinesh**

[53:42](https://youtu.be/yDMn-SNym9k?t=3222) Let's see if Sari is able to type in the chat. But in the meanwhile, let me see if there's any other questions. I don't see any other questions. Are these projects built by certain developers?

**Audience**

[53:55](https://youtu.be/yDMn-SNym9k?t=3235) Oh, there are more questions. I'm so sorry. I work with local government. When it comes to collaborating with government entities, how do you and how do you address security

**Anirudh Dinesh**

[54:04](https://youtu.be/yDMn-SNym9k?t=3244) concerns that they have? So Anshuth, do you want to talk a little bit about on the AWS side, some of the technical security things that you've taken into consideration there?

**Anjith Prakash Chathan Kandy**

[54:16](https://youtu.be/yDMn-SNym9k?t=3256) Yes, absolutely. So I will talk in regard with Massachusetts, because that was the first state which we built it with. So Massachusetts and AWS has their own contracts where we are able to use the AI models through a system in AWS called Bedrock. So what it essentially does is that whatever models or whatever you're using, always this data only goes into the AWS system and comes back and it never goes to the third party vendor, which can be open AI or Anthropic. So that kind of keeps the data secure. So that is one of the major concerns which comes regarding data and whatever data which gets stored by the tool is always stored in the state's infrastructure and the server. So those are pretty secure.

**Anirudh Dinesh**

[55:18](https://youtu.be/yDMn-SNym9k?t=3318) Amazing. So we only have a couple of minutes left and I don't see too many other questions. So maybe that's a good point to wrap up this wonderful session. I want to thank once again Joanna, Sophia and Anshuth for joining us and to all of you for joining us for this session on our insourcing series. We have the fourth session of the series on Thursday where we will be discussing how to build the teams that enable this kind of co-creation, co-design, which will be with Andrew Knight, who's the Chief Consulting Officer in the Government of Australia and with the Director of the Point Center, Professor Beth Novak. So we will see you on Thursday. If you haven't signed up already, please do on our website and see you all in the next one. Thank you so much.

* * *

Original page: https://innovate-us.org/the-rise-of-the-citizen-developer · Licence: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/), as stated on innovate-us.org

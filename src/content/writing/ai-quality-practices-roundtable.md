---
title: "AI Quality Practices Roundtable"
description: "Highlights from the Ministry of Testing roundtable: context engineering, risk-based testing with AI, reusable skills, and why human judgement still matters."
date: 2026-12-08
category: "Event notes"
tags: ["AI", "Quality Engineering", "Ministry of Testing", "Context engineering"]
---

> Notes from the Ministry of Testing roundtable on 8 December 2026, for anyone who attended and anyone who couldn't make it. These are my own notes and selected discussion highlights rather than formal minutes.

## Key takeaways at a glance

- **Invest in context:** business rules, reliable documentation and clear instructions help agents work more effectively.
- **Use AI to support decisions, not just generate outputs:** impact analysis, risk identification and refinement can be valuable in their own right.
- **Build reusable capabilities:** share skills with clear guidance on purpose, prerequisites and adaptation.
- **Start with friction:** target recurring QE difficulties rather than introducing AI for its own sake.
- **Keep humans in control:** judgement, critical thinking and validation remain essential.

A reassuring theme throughout: most teams are still experimenting. There is no definitive playbook, and sharing what works, and what does not, is valuable.

## 1. Context engineering: Helping AI understand our systems

A recurring theme was providing the right context rather than expecting AI to understand systems and requirements unaided.

- **Business rules in Markdown:** teams are storing business rules in .md files in repositories so agents can use them during refinement, development and testing.
- **Keeping context current:** one team includes updates to the relevant Markdown files in its Definition of Done when business logic changes.
- **RAG and vector databases:** one participant described using Markdown documentation as a retrieval source to help agents access relevant business context and better reflect human intent. This is an interesting idea to investigate, not a proven solution for every project.
- **Domain-Driven Design:** participants discussed whether bounded contexts could help make domain knowledge clearer to agents.

Question to consider: Are we documenting systems in ways that humans and AI can both understand and use effectively? Context poisoning was also mentioned as a risk when agents consume information from multiple sources.

[Ministry of Testing: Context Poisoning](https://www.ministryoftesting.com/glossary/context-poisoning)

## 2. Using AI to support risk-based testing

One participant described a skill that analyses code changes going into a release and identifies potentially impacted areas. Their team initially tried asking AI to produce the tests too, but quality issues led them to a more effective division of work: AI identifies the impact; people design and write the tests.

Another participant asked whether others had guidance on agents reviewing released code to build risk-based test plans. Other ideas included:

- Analysing requirements and acceptance criteria before refinement.
- Breaking user stories into smaller, more manageable pieces.
- Suggesting the appropriate test level rather than generating tests at the wrong level.
- Supporting test coverage analysis.

**Takeaway:** AI does not have to create the final test artefact to be useful. Better impact analysis and risk decisions may be just as valuable.

## 3. Reusable AI skills and sharing knowledge

Participants discussed reusable skills for story breakdown, code-change impact analysis and development or testing workflows. Some teams maintain shared skill repositories. Clear READMEs are important so people understand what each skill does, when to use it, its prerequisites and how to adapt it for their context.

Ujjwal shared the NVIDIA SkillSpector repository, worth exploring in relation to assessing reusable agent skills.

[NVIDIA SkillSpector on GitHub](https://github.com/NVIDIA/SkillSpector)

## 4. Finding the right opportunities for AI

Ash Winter encouraged thinking about friction in Quality Engineering as a starting point for improvement, rather than using AI simply because it is available. Examples included difficult-to-split stories, time-consuming requirements analysis, change-impact assessment, repetitive documentation and test-review bottlenecks.

- [Exploring Friction in Quality Engineering](https://www.ministryoftesting.com/moments/exploring-friction-in-quality-engineering)
- [Friction to Improve Quality Engineering](https://www.ministryoftesting.com/moments/friction-to-improve-quality-engineering)

## 5. Human judgement remains essential

One participant shared a memorable observation: "AI can solve problems. Humans need to find them, define them, and decide whether they're worth solving in the first place."

The group discussed distinguishing useful answers from inaccurate or suboptimal ones. Testing oracles are especially relevant: testers already know how to gather sources of expected behaviour, question their reliability and recognise limitations. These are transferable skills for AI-assisted work.

"Testing as documentation" was another interesting idea. Tests can explain expected system behaviour to both people and AI agents working on future changes.

## 6. Legacy systems and data quality

Introducing AI into established environments can be harder than starting from scratch: inconsistent data, disconnected systems, limited access to information and older infrastructure all create challenges. Sometimes improving the underlying infrastructure is more valuable than forcing AI to work around it.

Data quality matters especially when intermediate processing is less visible and errors may only emerge in the final output.

## 7. AI is changing how we collaborate

One participant noted that they can now ask AI many questions about unfamiliar code that they might previously have asked developers. This can accelerate learning, but the group also questioned whether fewer conversations might mean missed opportunities to build rapport.

Another participant described the opposite effect: delegating routine tasks to AI creates more time for people. I have found something similar, with more capacity for office days and collaboration.

Rosie mentioned having Claude join meetings as a participant to help with work in real time, rather than simply producing a transcript afterwards. The wider discussion recognised that AI can either reduce or create opportunities for human connection depending on how it is used.

## 8. We are all still learning

Despite the uncertainty, participants saw real opportunities. Many are still exploring and adjusting their methods, so claims of one definitive way to work with AI deserve healthy scepticism. The testing community is a valuable place to exchange experience and support one another.

Be curious, experiment, question the outputs, share what works and do not feel you need to have everything figured out.

## Useful links and further learning

- [Rosie Sherry: Ministry of Testing](https://www.ministryoftesting.com/p/rosie): community contributions and discussion.
- [Ash Winter: Ministry of Testing](https://www.ministryoftesting.com/p/ash_winter): perspectives on Quality Engineering.
- [Ash Winter: Insights](https://www.ministryoftesting.com/p/ash_winter/insights): includes the Call for Insight mentioned during the session.
- [Context Poisoning](https://www.ministryoftesting.com/glossary/context-poisoning): a risk to understand when supplying external context to AI.
- [Exploring Friction in Quality Engineering](https://www.ministryoftesting.com/moments/exploring-friction-in-quality-engineering): finding opportunities to address QE challenges.
- [Friction to Improve Quality Engineering](https://www.ministryoftesting.com/moments/friction-to-improve-quality-engineering): further ideas on friction-led improvement.
- [NVIDIA SkillSpector](https://github.com/NVIDIA/SkillSpector): a resource relevant to assessing agent skills.

Other learning mentioned: Rahul's context engineering workshop at MoTaCon and MoT context engineering courses; Ujjwal's planned mutation testing session in the new year.

### A reflection to take away

Ash's latest [Call for Insight](https://www.ministryoftesting.com/insights/your-ai-transformation-is-yours-to-drive?s_id=19052395) (members only) asks: "What does your personal AI transformation approach look like?" It is a useful question as we develop our own ways of integrating AI into QE work.

I would be interested to hear what others have tried, including where an approach did not work as expected. We are all learning, and sharing both successes and challenges is valuable.

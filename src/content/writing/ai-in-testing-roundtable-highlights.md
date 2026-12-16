---
title: "AI in Testing: Roundtable Highlights & Upcoming Events"
description: "Takeaways from a Ministry of Testing AI roundtable on trusting AI-generated tests, skills and agents, the quality gap, and testing the tests."
date: 2026-12-15
category: "Event notes"
tags: ["AI", "Test automation", "Ministry of Testing", "Claude", "Playwright"]
---

I recently joined a really interesting Ministry of Testing AI Roundtable, hosted by [Rosie Sherry](https://www.ministryoftesting.com/p/rosie?s_id=19052349), with panellists [Amy Roberts-Hoad](https://www.ministryoftesting.com/p/amy.hoad?s_id=19052350) and [Parveen Khan](https://www.ministryoftesting.com/p/parveen?s_id=19052351). [Ash Winter](https://www.ministryoftesting.com/p/ash_winter?s_id=19052390) and [Poornima](https://www.ministryoftesting.com/p/p00rnima) also joined the stage during the discussion.

There were some great conversations about how AI is changing the way we approach testing, what's working in practice, and some of the challenges we're starting to encounter. Here are the highlights that stood out to me as a Quality Engineer.

## 1. Building trust in AI-generated tests

Amy shared her experience of initially being sceptical about trusting AI to write tests. While migrating an existing test suite to a new framework, she invested considerable time in giving Claude the context it needed, including existing tests, Markdown guidance files, coding standards, skills and agents.

It took a lot of experimentation and refinement, but she eventually reached a point where Claude could generate tests she was comfortable trusting, and it now writes a significant proportion of her tests.

**One of the biggest takeaways was that good AI-generated code does not happen automatically.** It depends on the quality of the knowledge and guidance we give the tools.

Amy also highlighted an important challenge: experienced testers can recognise poor practices in AI-generated code, but less experienced testers may not have the knowledge to challenge what AI produces.

This really resonated with me. In my current work, I have started incorporating feedback from my own PR reviews, as well as feedback on other team members' PRs, into the Claude skill we use for writing Playwright E2E tests. Rather than repeatedly correcting the same issues, we can capture that experience in reusable skills and hooks that benefit the wider team. This does not replace human expertise, but it could help us share it more effectively.

## 2. Skills, agents and practical AI workflows

There was plenty of discussion about how teams are using Claude skills and agents for different testing activities:

- **Test creation:** generating tests using existing framework patterns and coding standards.
- **Code reviews:** combining standard review capabilities with organisation-specific best practices.
- **Test migration:** moving existing tests into new frameworks.
- **Failure investigation:** analysing failing tests and identifying likely causes.
- **Flaky test investigation:** helping identify and address test instability.

Amy described using both Claude and GitHub Copilot for code reviews and finding that they identify different issues, with Copilot sometimes being more particular about smaller details.

She also shared a useful practical tip: **tell Claude to stop after a defined number of unsuccessful attempts**, rather than allowing it to continue indefinitely trying different fixes.

Another speaker described an automated workflow that investigates failing tests and sends a Slack notification identifying the likely cause and the PR that may have introduced the issue. These examples show how AI can support more than just test generation, throughout the testing lifecycle.

## 3. Is QA becoming the bottleneck?

An interesting theme was the growing "quality gap". AI is accelerating code generation, but the speed of development is not necessarily matched by our ability to review and validate everything being produced.

Amy acknowledged that human review is becoming a bottleneck as the volume of AI-generated tests increases. She has had to delegate more reviews and rely on others to apply appropriate scrutiny.

Parveen spoke about addressing this by providing developers with testing skills and coaching so they can perform an initial level of quality review themselves. Poornima spoke about setting up an agentic flow to help review developers' code, as she is the only QA. This included automated approval for PRs under 300 lines, although it's an approach I'd want to look at carefully.

**If AI is accelerating development, quality practices need to evolve alongside it**, rather than simply expecting testers to absorb an increasing volume of work.

Tools such as SonarQube can help assess code quality, but they do not necessarily understand whether the business logic is correct. That remains an important distinction.

## 4. How do we test the tests?

Another recurring question was how we establish confidence in AI-generated tests themselves. Ash highlighted mutation testing as a useful way to test the effectiveness of our tests.

- **Mutation testing:** deliberately introducing changes or faults into code to check whether the tests detect them.
- **Property-based testing:** checking that expected properties or behaviours hold across a wider range of generated inputs.

There was also discussion about ensuring tests validate intended behaviour rather than becoming overly tied to implementation details. As we increasingly use AI to generate tests, these techniques could be valuable for assessing whether those tests are actually effective.

## 5. AI opportunities beyond test automation

One audience question was how AI could make testing easier for people who are not working directly with automation. The speakers described using AI to:

- Understand unfamiliar codebases and dependencies.
- Identify integration points.
- Create mind maps of complex systems.
- Explore potential risk areas.
- Build a better understanding of how components interact.

Ash spoke about improving observability and using AI to help us understand what is happening within systems. Rosie also highlighted opportunities to identify inefficiencies in existing processes and better understand the risks associated with changes.

**AI does not have to write code to make us better testers.** Helping us understand complex systems, identify risks and ask better questions can be just as valuable, particularly for exploratory and risk-based testing.

## 6. Turning knowledge and data into something useful

There was an interesting discussion about Claude Artifacts and how teams are using AI to make information more accessible and actionable. Examples included:

- Interactive dashboards.
- Bug analysis and recurring defect themes.
- Root cause analysis.
- Visualisations of complex information.
- Reports, presentations and other materials.

Some panellists described moving away from traditional documentation tools towards Claude-generated artifacts. This prompted discussion about whether AI could reduce reliance on spreadsheets and conventional documentation tools, although I suspect spreadsheets aren't going anywhere any time soon!

I shared an example from my own experience. In a previous company, we had a developer dedicated to building dashboards. In my current work, I have been able to create dashboards using Claude, despite having no previous dashboard development experience.

What I found particularly interesting was the opportunity to go further: **could we use bugs, recurring issues, PR feedback and root cause analysis to continuously improve the guidance we give our AI tools?**

Recurring defect patterns could inform future test generation, while lessons from failure investigations could improve debugging skills and workflows. This feels like a valuable opportunity to turn day-to-day testing experience into shared, reusable knowledge.

## 7. What practices should we leave behind?

One of the roundtable prompts was about identifying old practices or mindsets that no longer serve us. An interesting example was moving away from an overly negative or fearful mindset about AI. Rather than focusing exclusively on what AI might replace, the discussion encouraged thinking about how we can adapt our practices and make better use of the technology.

Related Ministry of Testing discussion: [The AI doom-and-gloom mindset can go in the bin](https://www.ministryoftesting.com/moments/the-ai-doom-and-gloom-mindset-can-go-in-the-bin)

## Taking the conversation further

Overall, it was a great discussion, with practical examples and honest conversations about the challenges teams are facing. It got me thinking about running a similar informal roundtable with colleagues in the new year, to share what we're trying, what's working, what isn't, and the questions we're encountering. It would not need to be a formal presentation, more of an open discussion where everyone can bring their experiences and learn from each other.

**I will look to organise something in the new year.**

## Upcoming Ministry of Testing AI Events & Watch Parties

There are a few interesting Ministry of Testing AI events coming up in the new year. **I will be hosting watch parties for these sessions using my Ministry of Testing membership**, so we can watch together and hopefully have some good discussions afterwards.

I have already sent out calendar invitations for all three events.

**21 January 2027 | 13:30–14:30**

[If AI Is Everywhere, What Shall I Do?](https://www.ministryoftesting.com/chapters/ai/events/if-ai-is-everywhere-what-shall-i-do-210127)

I have heard Isabel speak at TestBash before and found her research fascinating.

**25 February 2027 | 13:30–14:30**

[AI Governance: Whose Headache Is It Anyway?](https://www.ministryoftesting.com/chapters/ai/events/ai-governance-whose-headache-is-it-anyway-250227)

AI governance is an increasingly important consideration for all of us as we incorporate AI into our work.

**22 April 2027 | 13:30–14:30**

[Don't Trust Claims, Test the Harness](https://www.ministryoftesting.com/chapters/ai/events/don-t-trust-claims-test-the-harness-220427)

Ujjwal moderated the previous roundtable and raised some interesting points, so it will be great to hear more from him.

All times are UK time.

**If you have not received an invitation for any of these and would like to join, just let me know and I will forward it on.** There is no need to register individually.

I will also keep an eye out for future AI roundtables and other interesting sessions we could watch together.

Hopefully these will give us some more opportunities to share ideas and learn from each other. And as mentioned above, I will also look to organise our own internal AI testing roundtable in the new year, where we can share what we are trying, what is working and the challenges we are running into.

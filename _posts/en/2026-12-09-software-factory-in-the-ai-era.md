---
layout: post
title: "Software factories in the AI era"
subtitle: "If you are still prompting changes into your agent, something is not right."
summary: "I've been using my own software factory workflow for the last two months and I am surprised with the results. When the pre work and the feature definition is done correctly; an agent can easily build and verify to the letter what you need. You'll still need to go thorugh small details that can be improved, but building a complete feature is no longer a couple weeks away, you just need an agent and a few hours."
lang: en
image: /assets/images/2026-12-09/feature-review-workflow.png
categories:
  - software factories
  - ai
  - opinion
---

# What's a software factory

Interestingly enough I've not seen a lot of people talking about this topic in youtube. You usually see headlines that say "Claude worked for 5h and this the output". This statement as shown here, is a bit scary and I myself wonder, are you really trusting Claude to do eveything in one go with no control?

So about two months ago I decided to get out there and test what's going on. What's beign call a software factory as I understand it is a (or set of) workflow that controls the SDLC from start to end. You can find these in different levels of autonomy and work just int the backend or just in the front end. It can autonomly open PRs and even merge it. It'll probably depend on the engineer the level of autonomy they want to leverage.

# The setup

With a software factory, I asked claude to build one for me, how hard can it be right? I had a couple of workflows already in my belt so I felt it should be easy right? right? Not really.

I tested this in a new project, tho I belive the only thing I'd change if I'd use this workflow for an existing project is having more control over what the agent can decide. The architecture for the project was a monolith backend service with a SPA web app and a backend database; everything deployed in railway.

My experience with AI so far was mostly doing changes repo based or stack based. So I'd get the definition of what I want to build, if it was a backend change I'd go to the repo and fire a feature agent to build it. If I needed front end changes I'd probably ask the agent to design the screens first, then go into the repo and ask to build it.

I wanted to change my experience this time, I was sure of the architeture I wanted, I just wanted the agent to build complete feature at once. It should go to the backend, understand the deigns and make changes in both repos. This grew to also include changes also in the landing pages and infra repos. With this idea in mind, I started my journey.

# It was easy at first, not really getting results tho

After working on this for a week, I had a working demo. But it was that, just a demo, it was not something I'd be happy to release. I felt the designs were not consistant, and the logic behind felt like it was build as a frankestein. Also I feel I had skipped proper project configuration and some code was duplicated.

This is when, I started looking into things I might have missed. I starting building up a list:

1. Improve token efficency
2. Giving the workflow eyes
3. Design driven approach
4. Tests efficiency and relevance

I realized that my agents had started to write very large files. At some point I think I had a few files 1000+ LOC. This on itself is not really an issue, the LLM model will happly read the file and work; however it means it was consuming more tokens hence my weekly limits got exausted quicker.

Probably one of my main issues at the start was not configuring playwright. Even when I had designs, the agent just failed to get the design I wanted. It seems like the agent was trying to use math to make sure the CSS had the correct setting, however it could not see how the components would interact with each other. After configuring playwrigth and allowing the agent to compare rendered component to the ones in the designs this issue decreased. It still fails in some details, but it's able to get it right in the next round, I do not need to do 3 or 4 passes anymore.

Rather than having a design first approach, I think my issue was that I let the Agent fill in the blanks. I do not have a design step in the workflow as the design is usually reviewed in advance, so I think the issue here was that the builder agent had no design guidelines and ended up creating a functional view that was not really aligned to other designs.

OMG, how many integration tests, repeated tests and even tests that should've been unit tests. I think this was my biggest frustration. For some reason I expected the model to create the right test and pick the correct one for each case. I had to spend a few days having the Agent to clean up the tests and move whatever possible into unit tests. I still feel this is my workflow's biggest gap.

# Where to next

Now that the workflow seems to be working and it's been tested in a couple of projects, I feel it's time to build more faster. This is the only way to keep pushing the workflow further.

# One last thing

If you wonder how the workflow looks like, this is it:

![Workflow view](/assets/images/2026-12-09/feature-review-workflow.png)

The base workflow is public in [github](https://github.com/jaxkodex/para-cmd/), tho by now it has probably changed as I edit my projects and then update the main template.

Some skills you should look at:
-  [Grill me](https://github.com/mattpocock/skills/tree/main/skills/productivity/grill-me)
- [Impeccable](https://impeccable.style/)
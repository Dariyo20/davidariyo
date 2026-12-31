---
title: "Building from Lagos with AI agents"
description: "What coding agents change for an engineer here, and what they leave exactly where it was"
publishAt: "2027-01-04T08:00:00+01:00"
tags: ["ai", "softwareengineering", "nigeria", "webdev"]
draft: false
---

It's 9pm in Lagos. Light has just gone, the generator next door has started its usual noise, and your laptop says 41 percent. In the terminal, an AI coding agent is halfway through a task you gave it twenty minutes ago: add a filter to an endpoint, write the tests, run them. You read its plan while it works. Nothing it writes ships until you have read every line.

A few years ago, that same evening looked different. You would be on a forum with a data plan you were rationing, reading an answer from 2016 and trying to guess whether it still applied.

AI coding agents have changed what one engineer in Lagos can do in an evening. They haven't changed everything, and the part they haven't changed is the part worth talking about.

## What distance used to cost

For a long time the gap between an engineer here and one in a big tech hub was mostly about access.

Access to a senior who has seen the bug before. Access to code review from someone better than you. Access to a team that already made the mistake you are about to make. In Lagos, a lot of us learned alone, from documentation, YouTube and old forum threads, and we found out what good looked like late, often in production.

An agent doesn't replace a good senior engineer. But it closes part of that gap. It will explain an unfamiliar library at midnight without sighing. It will write the first draft of a test suite. It will search the whole codebase and show you every place a function is called before you change it. It doesn't care what time zone you're in or what passport you hold.

Claude Code, the agent I use daily, describes itself as a tool that "reads your codebase, edits files, runs commands". That's the shift. Help used to be a page you read somewhere else. Now it sits inside your project and works on the files with you.

## The leverage is real, if you set it up

The leverage only shows up when you give the agent structure. Left alone, it will happily produce a lot of confident code that nobody asked for.

So I work the same way every day. I ask for a plan before any code, and I correct the plan. Fixing a plan takes two minutes. Fixing a merged change takes an evening.

Every repo I touch has a CLAUDE.md file with the stack, the commands, the conventions and a "never" list. Claude Code reads it at the start of every session, and every session starts with a fresh context, so that file is how the agent knows how this particular project works.

I break work into small tasks. Sometimes I run two sessions side by side on separate tasks, never on the same files. Jest and Playwright run before anything is called done. And I review every diff myself.

Small tasks matter more here than people think. When light goes in the middle of a session or the network drops, a small task means you lose twenty minutes, not a day. A big sprawling change interrupted halfway is how you end up with a branch nobody understands, including you.

I learned that the hard way at a fintech I worked at. I was on a desktop, not a laptop, with a tight deadline on a tool for field agents. I had given Claude Code its instructions and it was deep into the work when the light went. A desktop has no battery, so everything went off at once. When power came back, I had to boot the machine, open VS Code, set everything up again and give the agent the whole task from the start. The agent wasn't the slow part. The session lived on a machine that couldn't survive one power cut.

## What it doesn't change

This is where the Lagos part comes in.

**Power.** The model runs on servers far away, but your laptop and your router still run on whatever electricity you can get. Every evening hour of work has a fuel cost or a battery limit attached to it. An engineer in a city with steady power doesn't plan sessions around a generator. We do.

**Data.** An agent session is mostly text going back and forth, which is lighter than a video call. The work around it is heavier. Installing packages, pulling container images, running deployments, downloading the browsers Playwright needs. The data bill still arrives, and when the network is slow, a step that takes ten seconds on fibre can take five minutes on a weak 4G signal.

**Judgment.** This is the big one. The agent writes fast and sounds sure. It doesn't know that a payment confirmation in Nigeria can arrive late, or twice. It doesn't know that your user in Ikorodu is on a cheap Android phone with patchy network and storage that is always full. It will write code that works on the happy path and fails quietly on the real one. Somebody has to know the difference.

I taught for four years across several schools before I wrote code for a living. Every teacher learns that a student who copied the right answer and a student who understands it look the same, right up until the question changes. Agent output is like that. Correct code and merely plausible code look identical on the screen. The value is in being the person who can tell them apart.

## What it means for engineers here

Access is no longer the main thing holding a Lagos engineer back. The ceiling has moved. One engineer here with good habits can now build and maintain what used to need a small team, and a company abroad reviewing that work sees the code, the tests and the commit history. It doesn't see the generator.

But the leverage goes to judgment, not to typing speed. If you can't read a diff and say what's wrong with it, the agent only makes you faster at shipping problems. If you can, it makes you very hard to compete with, wherever you sit.

So my advice to a younger engineer in Yaba or Ikeja is to spend less time collecting prompts and more time learning the ground you build on: how money moves here, where networks fail, what people actually do with their phones, what happens when a customer taps "pay" twice. That knowledge is local, and no agent ships with it. Let the agent do the typing, and keep the thinking.

The distance is shorter than it has ever been. The generator is still loud, and the judgment is still yours.

## Sources

- Claude Code overview, Anthropic: https://code.claude.com/docs/en/overview
- How Claude remembers your project (CLAUDE.md), Anthropic: https://code.claude.com/docs/en/memory

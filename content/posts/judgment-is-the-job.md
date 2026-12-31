---
title: "Judgment is the job"
description: "When an agent writes the code, the engineer's real work is reading it and deciding what stays"
publishAt: "2027-01-18T08:00:00+01:00"
tags: ["ai", "softwareengineering", "codereview", "webdev"]
draft: false
---

You ask the agent for one change: add a filter to an endpoint so support can see transactions stuck on pending. Four minutes later it says done. All tests green. Fourteen files changed.

Fourteen.

You asked for one endpoint. Now you have to find out what the other thirteen files are doing there.

That moment is most of my job now. Typing has become cheap. Deciding what to keep is the work.

## Typing was never the expensive part

People talk about AI coding agents as if the hard part of engineering was writing code. It never really was. The hard part was knowing what to write, what to leave out, and whether what got written actually does the job.

Agents have made the writing almost free. That doesn't make engineers less valuable. It moves the value to the part that was always hardest, which is review and decision. Every diff an agent produces is a proposal. Somebody has to say yes, no, or not like this.

I review every diff myself, whatever the size. Green tests are where my review starts, not where it ends.

## What a diff actually hides

After enough reviews, you start to see the same few patterns.

**Scope creep.** You asked for a filter. The agent also renamed a helper because the old name "wasn't clear", reformatted two files, bumped a dependency and "cleaned up" an error handler. Each change looks harmless on its own. Together they make the diff hard to read, and the cleaned up handler now swallows an error that used to alert someone. The fix is boring: read the file list before reading any code. A file outside the task needs a reason, or it goes.

**The confident solution to a slightly different problem.** This one is the most dangerous because the code is often good. Ask for transactions stuck on pending for more than 30 minutes, and you might get transactions created in the last 30 minutes. Both queries are clean. Both pass a test written by the same agent. Only one gives support the list they actually need. The agent read your sentence. It has never met your support team.

That example is close to home. At a Lagos fintech I worked at, I built an endpoint that listed transactions stuck on pending for 30 minutes or more, with customer details, so the team could follow up. The gap between "stuck for 30 minutes" and "created in the last 30 minutes" is the whole point of a feature like that.

**Tests that pass for the wrong reason.** A passing test only proves that the test passed. I now read the tests before the code, and the same few problems keep showing up. A test that mocks the very function it is meant to check. A test that confirms the response status is 200 and never looks at the body. A test the agent "fixed" by changing the expected value to match the bug. Each one is green. None of them proves the feature works.

I have seen the first two in my own work. On a product of mine, I asked the agent for a simple change in the payment code. It came back with something far more complex than the job needed. It had also found another part of the codebase that looked similar to what I asked about, and started changing that too. Nobody asked it to. The diff looked busy and confident, and it went back.

## How I review

My process isn't clever. It's a routine I run every time, and the routine is the point.

I check the file list first. Then I read the tests, because the tests show me what the agent thinks the task was. Then I read the code against my own description of the task, not against the agent's summary of what it did. When the summary and the diff disagree, I trust the diff.

I keep a "never" list in the CLAUDE.md file of every repo. Things like never touching environment files, never running scripts against production, never adding a dependency without saying why. Claude Code reads that file at the start of every session. It doesn't make the agent perfect. It means some mistakes stop happening twice, and when a new one slips through, the list gets a new line.

The last question I ask on every diff: if support calls me about this on a Sunday afternoon, can I explain what it does without opening a chat with the agent? If I can't, it goes back.

## The red pen

I taught for four years across several schools before I moved into tech. Teaching left me with a habit that matters more now than it ever did in a classroom: reading an answer for what it actually says, not for what the student probably meant.

Anybody who has marked scripts knows the neat, confident answer to a question nobody asked. The handwriting is fine, the working is tidy, and it scores nothing because it answers the wrong question. Agent output fails in the same way. It's well formatted, well named and sure of itself. You still have to hold it up against the question.

## What this means for engineers coming up

If the job is judgment, junior engineers have a real problem. Judgment comes from writing code, breaking things and fixing them. If the agent writes everything, where does the judgment come from?

My view is simple. Write code by hand sometimes, on purpose. Read diffs from engineers better than you. Break things in a test environment and fix them without help. Use the agent as much as you like, but never accept a diff you couldn't have written yourself, more slowly.

Companies will pay for engineers they can trust to say "no, not like this". Fast typing was never what they were paying for, and now it costs almost nothing.

Fourteen files changed. Your job is to know which one was the task.

## Sources

- How Claude remembers your project (CLAUDE.md), Anthropic: https://code.claude.com/docs/en/memory
- Claude Code overview, Anthropic: https://code.claude.com/docs/en/overview

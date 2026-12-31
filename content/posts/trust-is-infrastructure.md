---
title: "Trust is infrastructure"
description: "In Nigeria trust works like power and roads. When it is missing, everyone builds their own."
publishAt: "2027-01-29T08:00:00+01:00"
tags: ["nigeria", "africa", "fintech", "startups"]
draft: false
---

Walk down any street in Lagos and count what each house has built for itself. A generator in the corner of the compound. A borehole and an overhead tank. An inverter in the parlour. A gate, a gateman, a dog.

Every house is its own power company, water board and security service. Nobody planned it that way. The public version was missing or unreliable, so people built private versions, and they pay for them every single day in fuel and noise.

We do the same thing with trust.

## The numbers behind the caution

When Afrobarometer surveyed Nigerians in early 2020, only 7% said most people can be trusted. 92% said you must be very careful in dealing with people.

It is easy to read that as a story about character, as if Nigerians are just suspicious people. I don't read it that way. People adjust to the system they live in. If a transfer can show "successful" on one phone and nothing on the other, if a reversal can take days, if a fake alert can look exactly like a real one, then being careful is just a sensible response to the conditions.

Trust in a place like this is not a soft value you talk about at a retreat. It is infrastructure. Like light and roads, when it is there, nobody thinks about it. When it is missing, everyone pays to replace it.

## The private substitutes

Over the past month I have been writing about these replacements one by one, without always calling them that.

**The screenshot** is a private receipt system. "Send proof" exists because the receiver can't see the payment from their own side. That was the starting point, the bill I called [the trust tax](https://davidariyo.vercel.app/blog/the-trust-tax).

**The POS agent you know** is a private bank branch. You don't go to the nearest one. You go to the one by your junction, because if the transaction fails, you know where to find them tomorrow and they know your face.

**Oga approving everything** is a private audit department. The business can't trust a process, so it trusts a person, and that person becomes the API every request has to pass through.

**Paying twice and waiting for a reversal** is a private retry system. The first transfer seems to fail, the seller is waiting, so you send it again and spend the next days chasing the extra money back.

**"Network"** is the word we use for an infrastructure failure nobody wants to own.

**WhatsApp** has quietly become the confirmation layer for half the economy. Orders, receipts, approvals, disputes. It works because the people in the chat know each other, not because the system guarantees anything.

Each of these works. That is why they survive. But each one costs time and money, and none of them scales well. You can trust the POS agent at your junction. You can't trust a thousand of them you have never met.

## What supplying trust looks like

Here is the part I care about as a builder. When infrastructure is missing, the people who supply it inside their own system get an advantage that is hard to copy.

Think of what estates do. The estate with steady light and water can charge more, and people still move there, because they are buying the thing the city didn't give them. Software can do the same with trust.

In practice that means a few unglamorous things:

**The receiver sees the payment from their own side.** No screenshot needed, because the seller already knows.

**A double tap charges once.** Engineers call this idempotency. The customer should never have to think about whether pressing the button again will take their money twice.

**Status is honest and specific.** Not just "pending" forever, but what is happening, how long it usually takes and what the person should do if it takes longer.

**Reversals happen on their own and say so.** The customer should not have to open a complaint to get back money the system already knows failed.

**There is a record that settles arguments.** When the customer and the business disagree, both should be able to point to the same source and stop arguing.

None of this is exciting in a demo. It is the boring reliability that makes people stop checking. On the Daily Manna backend, I was the only backend engineer on a team of five, moving a devotional read in more than 190 countries off WordPress onto a new API for web and mobile. For a daily devotional, the whole job is that readers open it in the morning and find the day's reading waiting, without ever wondering whether it will be there.

That is what trust feels like from the user's side. Nothing happens. You just stop worrying.

## The gap is the opportunity

The posts in this series circled the same idea from different sides: alerts, reversals, POS agents, "network", WhatsApp, the Oga who approves everything, the engineer working alone with AI agents, the classroom where people nod without understanding. Underneath all of it is one missing piece of infrastructure.

Nigerians are not short of effort or ideas. What they are short of is systems they can lean on without checking twice. Every generator in every compound is proof that people will pay for reliability when the public version fails.

Trust is the same. People already pay for it, in screenshots, in waiting, in calls to Oga, in money sent twice. The builders who put it inside the product, so that the customer stops checking and the seller stops staring at the phone, are building the roads everything else will run on.

## Sources

- Nigerians show high tolerance for diversity but low trust in fellow citizens, NOIPolls (reporting Afrobarometer Round 8 survey, Jan to Feb 2020): https://www.noi-polls.com/post/tolerance-for-diversity-poll-nigerians-show-high-tolerance-for-diversity-but-low-trust-in-fellow-c
- Nigerians show high tolerance for diversity but low trust in fellow citizens, Afrobarometer study shows, Afrobarometer: https://www.afrobarometer.org/articles/nigerians-show-high-tolerance-diversity-low-trust-fellow-citizens-afrobarometer-study-shows/

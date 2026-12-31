---
title: "Network is Nigeria's most expensive word"
description: "When every failure has the same name, nobody has to fix anything."
publishAt: "2027-01-08T08:00:00+01:00"
tags: ["nigeria", "systemdesign", "softwareengineering", "africa"]
draft: true
---

You are in the banking hall. The queue has not moved in twenty minutes. Somebody in front asks the security man what is happening, and he gives the answer everybody in the hall already knew he would give.

"Network."

Nobody argues. People sigh, check their phones, call whoever is waiting for them outside. A woman at the back says she will come tomorrow. The man beside you starts telling the story of the last time this happened.

The POS at the pharmacy declines your card and the attendant says it is network. Your call drops twice on Third Mainland Bridge and you blame network. The office computer that holds the invoices cannot reach the server, and somebody shouts network from the next desk. A transfer leaves your account and does not arrive, and the customer care line tells you, politely, that it is network.

It is the most useful word in Nigeria. It explains everything and asks nothing of anybody. That is exactly why it costs so much.

## What the word hides

"Network" sounds like weather, something that happens to all of us and that nobody controls. Sometimes it really is. On March 14, 2024, damage to four undersea cables off the West African coast, WACS, MainOne, SAT 3 and ACE, disrupted the internet in about 13 African countries, Nigeria included. Nobody at your bank caused that.

But most of what we call network is not a cable on the seabed. Operators reported 19,384 fibre cuts in 2025, blamed on road construction, vandalism and theft. The national grid collapsed 12 times in 2024, and every collapse sends base stations, bank branches and server rooms looking for diesel. Nairametrics counted three disruptions at NIBSS, the switch that carries instant transfers between banks, in the first half of 2024 alone.

Each of those is a different problem with a different owner. A bank app that times out because its own server is overloaded is not the same thing as a cut cable in Ikeja. A POS that cannot connect because its SIM is on a crowded cell is not the same thing as a payment switch having a bad morning.

When all of them get one name, the people who could fix them never get the complaint. The word covers the bad deploy, the server nobody was watching, the system with no fallback and the vendor nobody chased. It becomes a hiding place.

## What it costs

Count it the way the person in the queue counts it.

Start with time. Say a branch has 40 people waiting when its system goes down for an hour. That is 40 hours of Lagos daylight gone, and plenty of those people took permission from work or spent transport money to get there.

Then lost sales. The supermarket cashier whose POS keeps failing watches a customer leave the basket and walk out. The customer who came with only a card does not come back with cash.

Then double payments. You tap, the terminal hangs, nothing prints. Did it go? The attendant says try again. You try again. Two debits, one purchase, and now you are waiting on a reversal, which is a whole story of its own.

Then the hedges, the costs people pay in advance because they expect failure. Two SIMs in one phone, because when one network is bad the other might work. Two bank apps, so a transfer can go out from whichever one is responding. Cash in the pocket, despite all the cashless talk, because the day you need fuel and the POS says network, cash is the only thing that works. Each of those is a small tax a person pays because the systems around them do not tell the truth about failure.

**[David: one real time "network" was the only explanation you got for something that failed (a bank, a POS, an office system), where it was and what it cost you in time or money]**

## What builders should design for

If you build software in Nigeria, the connection will fail. That part is not up to you. What happens next is.

**Treat offline as normal.** Let people keep working when the connection drops. The pharmacy should be able to record the sale and sync it later. A form should not throw away everything someone typed because one request failed. I was the only backend engineer on the team of five that built the new API behind Daily Manna, a devotional read in more than 190 countries. A product with readers spread that wide cannot be designed around one perfect connection.

**Retry safely.** Retries are good, but a retry that charges twice is worse than no retry. Every payment request should carry its own unique reference, so that when the same request arrives twice, the system knows it already did the work and returns the first result.

**Show a status that means something.** "Pending" is honest. "Failed" is honest. A spinner that turns forever is not. If a payment is waiting on the bank, say so. If it will reverse automatically, say when.

**Say what actually happened.** When your own system broke, own it. "Our server had a problem between 2pm and 2:40pm. Your payment did not go through and you were not charged." That sentence costs nothing to write. It saves the customer a trip to the branch, a call to support and the nervous refreshing that follows a double debit. It also tells someone on your team exactly what to fix.

**Watch from where your users are.** Test your app on a mobile connection in a real Lagos street, not only from a dashboard in the cloud. A lot of what users call network is a slow endpoint you could have seen yourself.

## Retire the word

I am not saying the network never fails. Cables get cut. The grid collapses. Telcos have bad days, and in March 2026 the NCC ordered operators to compensate subscribers with airtime whenever service falls below its quality benchmarks. Those failures are real.

But every time we accept "network" as the full answer, a problem somebody could solve gets filed as an act of God. The bank does not fix its app. The vendor does not get chased. The customer keeps paying.

So when a system you built fails, give the person waiting something better than one word. Tell them what broke, whether their money is safe and what happens next. In a country where everybody has learned to expect "network", a system that tells the truth stands out on its own.

## Sources

- Undersea cable failures cause Internet disruptions for multiple African countries, Cloudflare: https://blog.cloudflare.com/undersea-cable-failures-cause-internet-disruptions-across-africa-march-14-2024
- Nigeria's telecoms sector shaped by policy battles, network failures in 2026, BusinessDay: https://businessday.ng/technology/article/nigerias-telecoms-sector-shaped-by-policy-battles-network-failures-in-2026/
- National Power Grid Collapses Again, 12th Time This Year Alone, ThisDay: https://www.thisdaylive.com/2024/12/12/national-power-grid-collapses-again-12th-time-this-year-alone/
- NIBSS server experiences third downtime of 2024, Nairametrics: https://nairametrics.com/2024/06/24/nibss-server-experiences-third-downtime-of-2024
- NCC orders telcos to compensate subscribers over poor network quality, ITWeb: https://itweb.africa/article/ncc-orders-telcos-to-compensate-subscribers-over-poor-network-quality/RgeVDMPRen1vKJN3

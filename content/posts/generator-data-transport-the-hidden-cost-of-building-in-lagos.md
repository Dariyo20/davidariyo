---
title: "Generator, data, transport: the hidden cost of building in Lagos"
description: "The budget lines a Lagos builder carries before writing a single line of code."
publishAt: "2027-01-22T08:00:00+01:00"
tags: ["nigeria", "softwareengineering", "africa", "productivity"]
draft: true
---

A developer in London plans the week around meetings. In Lagos, you plan the day around a battery percentage.

You check the laptop: 64%. You check the light: NEPA took it at 6am and nobody knows when it is coming back. You check your data balance. Then you decide what kind of work today is going to be. Writing and testing code locally is fine. Pulling a big Docker image can wait. A video call happens only if the router still has charge.

None of this shows up in a pitch deck. But every builder here carries it, and it shapes the software we make more than people outside realise.

## The generator line

The fuel subsidy ended in May 2023. On May 31 that year, the NNPC pump price in Lagos went from ₦184 to ₦488 a litre. It did not stop there. By November 2024 the national average retail price was ₦1,214.17 a litre. In November 2025 it was ₦1,061.35, with Lagos at ₦1,021.14, according to the National Bureau of Statistics.

Say a small generator burns five litres on a bad day. At Lagos prices that is over ₦5,000 a day to keep a laptop, a router and a fan alive. Multiply that by the bad days in a month. A builder in San Francisco has no budget line called "petrol for electricity". Here it is often the first line.

Grid power is not cheap either when it comes. In April 2024, NERC raised the tariff for Band A customers, the ones promised 20 to 24 hours of supply a day, from ₦66 to ₦225 per kWh. It came down to ₦206.80 a month later. You pay more for the light, and you still keep the generator, because the national grid collapsed 12 times in 2024.

## The data line

For many of us, the office is a phone hotspot or a small router on the table. In January 2025, the NCC approved tariff increases of up to 50% for telcos, the first adjustment in about 12 years. A month later, MTN's 20GB plan went from ₦5,500 to ₦7,500.

So you learn things. You keep two SIMs because one network is always worse on your street. You keep a backup router. You save big downloads for the hour the signal is strongest. You know roughly how much data a one hour video call eats. A developer abroad running npm install for the tenth time that day never thinks about what those packages cost.

## The transport line

Then there are the days you have to go somewhere. A meeting on the Island, a workspace with steady power, an office that needs you in person. Traffic decides how much of the day is left by the time you arrive.

Fares moved with petrol. After the subsidy removal, BusinessDay found a danfo ride from Yaba to Victoria Island had gone from ₦500 to ₦800, and some ride hailing trips had more than doubled. So you batch. One trip, three errands, and the laptop comes along in case the meeting place has light.

## The deploy line

Power cuts have a way of choosing the worst minute. You are halfway through a migration, the tests are running, and the generator coughs and stops because nobody checked the fuel. The laptop survives on battery. The router does not. Your terminal session is gone, and you are left guessing what state the server is in.

**[David: one real cost from your own week, for example roughly what you spend on fuel or data in a typical week, or a time the power or data went out at a bad moment during work, what you were doing and what happened next]**

I build with an AI coding agent every day, and I keep every task small. That is good practice anywhere. On a day with no light, they also mean a power cut costs you one small task instead of a whole afternoon.

## What the terrain teaches

This is not a complaint. Every city has its costs. London has rent. San Francisco has rent and then more rent. These are ours, and they teach things that are hard to learn anywhere else.

**Resilience becomes a habit.** When your own power fails twice a day, you stop assuming the server, the network or the user will behave. You write the retry. You save state as you go. You make the migration safe to run twice.

**Offline stops being an edge case.** You know how it feels when an app throws away your work because one request failed. So you build things that keep working without a connection and sync when it returns.

**You respect people's costs.** Your user pays for every megabyte your app burns, and maybe for the petrol that charged their phone. A 40MB update, a video that plays by itself, a page that reloads everything on every tap. None of that is small to someone counting data. Building here makes you careful with other people's money, because you are already careful with your own.

The engineers who come out of this terrain carry that care with them, wherever they end up working. Somebody who has watched a battery drop to 9% in the middle of a deploy builds systems that expect things to go wrong, and handle it when they do.

## Sources

- Nigeria triples gasoline prices as new president scraps subsidy, S&P Global Commodity Insights: https://www.spglobal.com/energy/en/news-research/latest-news/crude-oil/053123-nigeria-triples-gasoline-prices-as-new-president-scraps-subsidy
- Average petrol retail price hits N1,061 in November 2025, NBS, Nairametrics: https://nairametrics.com/2025/12/23/average-petrol-retail-price-hits-n1061-in-november-2025-nbs/
- NERC increases electricity tariffs for Band A customers to N225/kWh, Nairametrics: https://nairametrics.com/2024/04/03/nerc-increases-electricity-tariffs-for-band-a-customers-to-n225-kwh
- Ikeja Disco slashes Band A electricity tariff to N206.80/kWh, TheCable: https://www.thecable.ng/just-in-ikeja-disco-slashes-band-a-electricity-tariff-to-n206-80-kwh
- National Power Grid Collapses Again, 12th Time This Year Alone, ThisDay: https://www.thisdaylive.com/2024/12/12/national-power-grid-collapses-again-12th-time-this-year-alone/
- NCC's Tariff Decision to Drive Investment in Nigeria's Digital Future, GSMA: https://www.gsma.com/newsroom/press-release/nccs-tariff-decision-to-drive-investment-in-nigerias-digital-future-benefitting-millions-of-consumers/
- MTN increases data price as telcos implement approved 50% hike, Nairametrics: https://nairametrics.com/2025/02/11/mtn-increases-data-price-as-telcos-implement-approved-50-hike/
- Juxtaposing transport costs in Lagos with fuel subsidy removal, BusinessDay: https://businessday.ng/opinion/article/juxtaposing-transport-costs-in-lagos-with-fuel-subsidy-removal/

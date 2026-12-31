---
title: "WhatsApp is Africa's real operating system"
description: "Before anyone builds a platform for African business, look at the one already running it."
publishAt: "2027-01-15T08:00:00+01:00"
tags: ["africa", "nigeria", "productdesign", "startups"]
draft: false
---

Open the phone of almost any small business owner in Lagos and you will find the business living inside WhatsApp.

The catalogue is there in the business profile. Orders come in as chats: "Good morning, abeg do you still have the black one in size 42?" Payment proof comes in as screenshots. Delivery gets sorted in a voice note to the dispatch rider, who replies with another voice note from somewhere on the road. Staff are in one group. Suppliers are in another. Status is the shop window. New stock goes up at 7am, and by noon three people have replied "How much?"

Nobody decided this. There was no meeting about digital transformation. It happened one business at a time, because WhatsApp was already in everybody's pocket.

## Why it won

It was already there. A 2025 smartphone study by Orange Group and KPMG, reported by Technext, found WhatsApp installed on 95% of the smartphones it sampled across 12 Nigerian cities, more than any other consumer app. When you start a business, you don't ask your customers to download anything. You give them your number.

It is light. It runs on a cheap Android phone and does not eat much data, and data is not cheap. In February 2025, after the NCC approved tariff increases of up to 50%, MTN's 20GB plan went from ₦5,500 to ₦7,500. Whatever your customer spends on data, most of it goes to the apps they already use every day.

It is familiar. The aunty who will never fill a web form will send a voice note without thinking twice. The customer who does not trust a website will trust a chat with a real person whose profile picture they can see. In a market where trust is the scarce thing, a conversation feels safer than a checkout page.

Meta has leaned into it too. The WhatsApp Business app got catalogues in November 2019, and by June 2023 Meta said the app had crossed 200 million monthly active users worldwide.

So when people say African businesses are not digital, look again. They are very digital. They just did not pick the tools we expected them to pick.

## What breaks

The trouble starts when the business grows and WhatsApp is still doing jobs it was never built for.

**There are no records.** An order is a message somewhere in a chat. To know what sold this month, somebody scrolls. To find what a customer bought in March, somebody searches for a word they hope was in the message. The sales report is the owner's memory.

**Everything lives in one phone.** The business number sits on the owner's phone. If that phone falls into a gutter, gets snatched in traffic or the screen dies, the business goes with it. Backups help, if somebody turned them on. When the owner travels, the business moves at the speed of their roaming data.

**Groups become databases.** The staff group holds the shift roster, the new prices, yesterday's complaint and forty good morning messages. Important things get buried under stickers. A new staff member joins and cannot see anything sent before they arrived.

**Proof is a picture.** Payment confirmation is a screenshot forwarded into the chat, a problem I wrote about in [The Trust Tax](https://davidariyo.vercel.app/blog/the-trust-tax). The chat can show that somebody sent a picture. It cannot show that money arrived.

**One outage stops everything.** On October 4, 2021, a faulty configuration change took Facebook, Instagram and WhatsApp offline for about six hours. For a business whose whole order flow runs through one app, six hours is most of a trading day with no counter.

I have seen this pattern from the engineering side. At a Lagos fintech I worked at, ops staff used to type every gift card rate by hand from a supplier's daily text message. I built endpoints that let them update all the rates in one call. The message was the real system. The work was to take what it carried and put it somewhere software could use, without asking the supplier to change how they sent it.

I saw this in one of the schools I taught in. Every class had its own WhatsApp group, and there was a main group for all the parents. The school announced a PTA meeting there, more than once. On the day, a parent came to pick up their child and said nobody had called any PTA. We showed them the posts in the group. Their answer was simple: there are too many messages in that group, so they don't check it. The message was sent. It just never landed.

## What builders should learn

The easy conclusion is that businesses need to "move off WhatsApp". That advice is easy to give and hard to follow, because the customers are not moving.

**Meet people where they already are.** If your customer lives in WhatsApp, your product should work with WhatsApp instead of asking them to leave it. Send the receipt there. Let the order start in the chat. A link that opens inside the chat beats an app nobody installs.

**Take the record, leave the habit.** The chat is good at conversation and bad at memory. A useful product sits behind the chat and quietly keeps the record: what was ordered, how much, when, and who handled it. The owner keeps chatting. The books keep themselves.

**Get the business out of one phone.** Anything that lets two staff answer customers, or keeps a shop running while Madam is travelling, solves a real problem that owners feel every week.

**Take voice notes seriously.** A lot of Lagos business is spoken, not typed. A product that only understands forms will miss half of what is going on.

**Don't fight the habit.** People did not choose WhatsApp because nobody showed them anything better. They chose it because it fits how they already talk, sell and trust. A product that asks them to unlearn that has to be very good to win, and most are not that good.

## The system nobody installed

An operating system is the thing everything else runs on. It decides how work moves, what gets remembered and who can do what. By that definition, for a huge number of small businesses here, WhatsApp is the operating system. Nobody installed it on purpose. It was just there first.

Builders who do well here will treat the chat the way a careful engineer treats an old system that still makes money. You don't tear it down on day one. You learn how it actually works, you respect the people who depend on it, and then you give it the memory it never had.

## Sources

- WhatsApp Is Installed On 95% Of Nigerian Smartphones, Study Finds, Technext: https://technext24.com/fc56
- MTN increases data price as telcos implement approved 50% hike, Nairametrics: https://nairametrics.com/2025/02/11/mtn-increases-data-price-as-telcos-implement-approved-50-hike/
- NCC approves 50% tariff increase for Nigerian telcos, TechCabal: https://techcabal.com/2025/01/20/ncc-approves-tariff-increase/
- Introducing Catalogs for Small Businesses, WhatsApp Blog: https://blog.whatsapp.com/introducing-catalogs-for-small-businesses
- WhatsApp Business crosses 200M MAUs, introduces personalized messages feature, TechCrunch: https://techcrunch.com/2023/06/27/whatsapp-business-crosses-200m-maus-introduces-personlized-messages-feature/
- Why Facebook and Instagram went down for hours on Monday, NPR: https://www.npr.org/2021/10/05/1043211171/facebook-instagram-whatsapp-outage-business-impact

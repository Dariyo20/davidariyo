---
title: "The fake alert economy"
description: "The tools, the street rules and the quiet shift in who gets trusted at the counter"
publishAt: "2027-01-20T08:00:00+01:00"
tags: ["fintech", "nigeria", "security", "payments"]
draft: true
---

In December 2026, Ogun State police said their SWAT operatives had arrested two suspects along the Abeokuta Ifo Expressway with a Mitsubishi Canter lorry carrying iron rods and rolls of binding wire. Police said the suspects had obtained the goods with a fake bank alert worth ₦7.56 million. In the same statement, they urged business owners to verify electronic payments directly with their banks before releasing goods.

Think about the dealer on the other side of that story. Iron rods are heavy. Somebody had to load them. Somebody watched the lorry drive away, believing the money was there.

Stories like this keep showing up in the news. What doesn't show up is everything that has grown around them. There is a whole economy here. One side makes fake alerts. The other side, which is most of us, has quietly rebuilt how buying and selling works to defend against them.

## The supply side

The tools are not complicated. Dubawa, the fact checking platform, described "flash fund" or "flash alert" apps in 2024: you type in a name, an account number, an amount and invented reference numbers, and the app produces something that looks like a genuine bank notification, logo and all. Dubawa could not find them on the Play Store and reported that some are sold on the dark web.

Some people don't even need an app. In 2021, Oyo State police paraded a man in Ibadan who, according to Ripples Nigeria, would ask a trader for their account number, use his bank's USSD code to pull up the account name, then edit an old real alert with a new date and amount and send it back. A year later, Legit.ng reported another Ibadan suspect who said his last job was a ₦185,000 fake alert at a POS operator.

That last detail stays with me. A POS operator handles money from morning till night. If she can be caught, anybody can.

## The rules people wrote for themselves

No law told traders how to handle this. They worked it out at the counter, one loss at a time, and the rules spread by word of mouth.

The first rule was simple. Show me the alert. Then the alerts became easy to fake, so the rule changed. Your phone doesn't count anymore. Only my phone counts. The customer's screen went from evidence to decoration.

Look at how it plays out now. The building materials dealer wants the transfer to land before the lorry is loaded, sometimes the day before. The phone seller at the plaza asks a stranger to wait while an apprentice opens the bank app. The POS operator who gives cash for a transfer won't count a single note until her own app shows the credit. A bar that does late night business keeps one person whose real job is watching the phone.

None of these rules are written anywhere. Everybody knows them anyway.

## Who gets trusted now

The biggest change is where trust lives.

It used to sit in people. You knew the customer, or you could read them. Now it sits in a device, the seller's own phone, and that shifts power in small ways nobody planned.

**Regulars get waved through.** "I know you, go." A stranger buying the same thing at closing time gets questions the regular never hears. The fake alert taught sellers to price risk by familiarity, and new customers pay that price.

**The phone reader gets power.** An older trader who doesn't read the bank app easily depends on a child or an apprentice to confirm every payment. Whoever reads the phone now controls the till.

**The seller's network becomes part of the payment.** If her data runs out or the network is bad at that corner of the market, honest money is as good as unconfirmed money. She may start pushing people back to cash, which comes with its own risks.

**Honest customers learn to perform honesty.** They stand where the seller can see them. They say, "No wahala, check am first." They offer to wait before they're asked. Being honest is no longer enough. You have to look honest too.

I wrote about the daily cost of confirming payments in [The Trust Tax](https://davidariyo.vercel.app/blog/the-trust-tax). Fake alerts are a big part of why that tax exists. Every fraudster who got away made the counter a little slower for everyone who came after.

**[David: one real time a seller made you wait for their own bank app before releasing something, or someone you know got hit by a fake alert: where it was and what was being bought]**

## What good systems do differently

Engineers have an old rule for building software: never trust the client. Whatever arrives from the user's device can be edited, so the server checks everything for itself.

Payments in Nigeria are learning the same rule the hard way. The buyer's phone is the client. The seller's bank is the server. Every rule traders invented is an attempt to stop trusting the client.

Good systems do this by design.

**The confirmation comes from the receiver's side.** The seller's bank or provider tells the seller directly, on a channel the buyer can't touch. What the buyer shows doesn't matter, because nobody is looking at it.

**It carries enough to match the sale.** Name, amount, and a reference the seller recognises. A credit that says ₦60,000 from an unknown name is still a puzzle.

**It is fast.** If confirmation lands before the customer finishes packing their bag, nobody needs a rule about waiting.

**It works for the seller who doesn't read apps.** A confirmation only the apprentice can understand keeps the power in the wrong place.

When those four things are true, the fake alert app has nothing to fake. You don't beat it by making alerts harder to forge. You beat it by making the buyer's screen irrelevant.

The fraudsters will keep building tools. The real work is on the other side of the counter, making sure the person receiving money hears it from their own bank first.

## Sources

- Police arrest two Ogun suspects over ₦7.56 million fake bank alert, Gazette Nigeria: https://gazettengr.com/police-arrest-two-ogun-suspects-over-₦7-56-million-fake-bank-alert/
- How to identify fake bank alerts generated by Flash Fund apps, Dubawa: https://dubawa.org/how-to-identify-fake-bank-alerts-generated-by-flash-fund-apps/
- Police arrests actor, undergraduate for defrauding traders with fake bank alerts, Ripples Nigeria: https://www.ripplesnigeria.com/police-arrests-actor-undergraduate-for-defrauding-traders-with-fake-bank-alerts
- How We Buy Goods With Fake Bank Alerts, Suspect Gives Crucial Details, Legit.ng: https://www.legit.ng/nigeria/1479678-how-buy-goods-fake-bank-alerts-suspect-crucial-details/

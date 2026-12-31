---
title: "Idempotency, explained with a Lagos market"
description: "What a good trader's notebook teaches about retries, duplicate webhooks and paying twice"
publishAt: "2027-01-25T08:00:00+01:00"
tags: ["softwareengineering", "webdev", "nigeria", "payments"]
draft: false
---

Saturday morning at Mile 12. You buy a basket of tatashe and some onions from a trader. ₦6,500. You transfer from your phone. The app spins, then shows an error.

The trader checks her phone. "Nothing enter o."

So you send it again.

Two minutes later, two alerts drop on her phone. ₦6,500, then ₦6,500. She has been paid twice for one basket.

What happens next depends on her. A careless trader keeps both and you spend the evening arguing with your bank. A good trader looks at her notebook, sees one basket against two payments, and sends one back. A very good trader stops you before the second transfer: "Wait small. Make we see if the first one land."

That trader understands a word engineers use all the time, even if she has never heard it. Idempotency.

## The word

An operation is idempotent if doing it once or doing it many times gives the same result.

Pressing the lift button five times still brings one lift. Setting a switch to "on" is idempotent: do it ten times and the light is still on. Flipping the switch is not: do it twice and you're back in the dark.

Money works the same way. "Mark this order as paid" is idempotent. Run it twice and the order is still just paid. "Add ₦6,500 to this wallet" is not. Run it twice and the wallet is ₦6,500 richer than it should be.

The good trader makes her sales idempotent with one habit. Every sale gets a line in the notebook with a way to recognise it later: who bought, how much, what they took, roughly when. When a second payment shows up with the same name, the same amount and no second basket, she knows it's the same sale arriving twice.

## Why software pays twice

Computers have the same problem as the customer at Mile 12, for the same reason. When a request fails over a network, the sender often can't tell whether the other side did the work. Stripe's engineering blog puts it plainly: from the client's side, the success of the operation is ambiguous. The connection may have died before the server got the request, or after the server finished the work but before the reply came back.

So software retries. Retries are where double charges come from, and they show up in three common places.

**Retries from the client.** Your app sends "charge this customer", the network times out, and the app sends it again. Without protection, that's two charges.

**Webhooks that arrive twice.** A webhook is a payment provider calling your server to say a payment succeeded. Stripe's documentation says webhook endpoints might occasionally receive the same event more than once. Paystack's documentation says that if your server doesn't acknowledge an event with a 200 OK, live events are sent again every 3 minutes for the first 4 tries, then hourly for the next 72 hours. If your server did the work but replied too slowly, the same event comes back, and a careless handler credits the customer a second time.

**Background jobs that run twice.** A worker picks up a job, sends the SMS, then crashes before marking the job done. The queue sees an unfinished job and hands it to another worker. The customer gets two SMS. For an SMS, that's annoying. For a payout, it's a loss.

## The notebook, in code

The fix is the trader's notebook. Every operation gets a unique key, and the system writes down what it has already done with that key.

Stripe calls this an idempotency key. The client generates a unique value (Stripe suggests a V4 UUID) and sends it in a request header. Stripe saves the status code and body of the first request made with that key, and a retry with the same key gets that saved response back, errors included. Keys are removed once they are at least 24 hours old. If a request reuses a key with different parameters, Stripe returns an error instead of guessing.

Paystack's version is the transaction reference. Each transaction needs a unique reference, and if you reuse one, Paystack refuses it with a "Duplicate Transaction Reference" error. That reference is the line in the notebook.

On your own server, the webhook handler needs the same discipline. Here is a short sketch in TypeScript:

```ts
async function handlePaymentEvent(event: PaymentEvent) {
  await db.transaction(async (tx) => {
    // The notebook: a unique index on reference rejects a second row
    const isNew = await tx.payments.insertIfAbsent({
      reference: event.reference,
      orderId: event.orderId,
      amount: event.amount,
    })

    if (!isNew) return // same payment seen before, change nothing

    await tx.orders.setStatus(event.orderId, "paid")
  })
}
```

Three details carry the weight. The unique index lives in the database, so two copies arriving at the same moment can't both get through. The record and the order update happen in one database transaction, so a crash can't leave a payment written down but never applied. And the update sets a status instead of adding money, so even that step is safe to repeat.

Before any of this, verify the webhook signature so you know the event is genuine, then reply quickly. Stripe and Paystack both tell you to acknowledge the event first and do slow work afterwards.

## Assume twice

The rule I build with is simple: assume everything will happen twice. Every request can be retried, every webhook can arrive again, every job can run again. Then make the second time harmless.

The same thinking applies to small internal tools. At a Lagos fintech I worked at, I built endpoints that let ops staff update all gift card rates in one call, instead of typing each rate by hand from a supplier's daily text message. Each call set every rate to that day's value, so sending it twice did no damage. A call that moved each rate up or down by an amount would have applied the change twice.

## Back at Mile 12

The good trader doesn't need the word. She has a notebook, she checks it before she acts, and she knows that two alerts for one basket is still one sale.

Software should behave like her. Write down every payment with a key. Recognise it when it comes back. Change nothing the second time. That is idempotency, and it decides whether customers argue with your system or stop thinking about it.

## Sources

- Idempotent requests, Stripe API reference: https://docs.stripe.com/api/idempotent_requests
- Designing robust and predictable APIs with idempotency, Stripe blog (Brandur Leach): https://stripe.com/se/blog/idempotency
- Manage webhook endpoints (handle duplicate events), Stripe Docs: https://docs.stripe.com/webhooks/process-undelivered-events
- Webhooks, Paystack Docs: https://paystack.com/docs/payments/webhooks/
- Transaction errors, Paystack Docs: https://paystack.com/docs/api/errors/transaction/

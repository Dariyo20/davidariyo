---
title: "The one engineer team"
description: "AI agents let one engineer ship what used to need five. Here is what gets lost when the room disappears."
publishAt: "2027-01-11T08:00:00+01:00"
tags: ["ai", "softwareengineering", "nigeria", "startups"]
draft: false
---

Picture a small product team in Lagos a few years ago. One person on the backend, one on the web frontend, one on mobile, someone testing, someone keeping the client happy. Five salaries, five laptops, and a WhatsApp group full of "any update?".

That was the normal size for building something real. It's still a good size. But it's no longer the minimum.

AI coding agents have changed who can build here. One engineer who holds the judgment can now ship what used to need that whole room. I believe that, and I also think people are underestimating what gets lost when the room disappears.

## I know the seat

I have worked in the small seat more than once.

On Daily Manna, a daily devotional read in more than 190 countries, I was the only backend engineer on a team of five. The work moved Daily Manna off WordPress onto a new API that serves both the web and the mobile apps. Five people on the team, one person responsible for everything behind the screens.

I took over a Nigerian healthcare platform when it was barely built and shipped it to production, largely on my own. And I built mynextvibe.com front to back, every page and every endpoint.

So I know what that seat feels like. What agents change is how much one person in it can carry.

## What one person can now carry

Most of the work in a product is not the clever part. It's the admin page nobody wants to build, the database migration, the validation on twelve form fields, the test setup, the email template, the fifth endpoint that looks exactly like the other four.

That work used to be why you needed more hands. An agent does a lot of it now, and does it in minutes. I plan first, keep a CLAUDE.md in every repo so the agent knows the stack and the rules, break work into small tasks, sometimes run two sessions on separate tasks, and run Jest and Playwright before calling anything done. Then I review every diff.

With that setup, one engineer can hold the whole product in one head: the data model, the API, the screens, the deploy. There is a real advantage in that. No handoffs. No meeting to agree on the shape of an API. No waiting for the mobile person to come back from leave. The person who decides is the person who builds.

For founders in Lagos, Ibadan or Enugu, that matters a lot. A product that used to need five salaries before real users could touch it can now get there with one good engineer.

## What a team catches

This is the part nobody puts in the demo video.

**One person is a single point of failure.** If I fall sick for a week, the product doesn't have a slow week. It has no week. Every deploy step, every odd decision, every "why is this here" lives in one head. Engineers call this the bus factor, a rough count of how many people would have to disappear before a project stalls. For the one engineer team, the count is one.

**Review fatigue is real.** The agent doesn't get tired. You do. By the sixth diff of the evening, anyone starts reading faster than they should. On a team, someone else reviews with fresh eyes. Alone, the author and the reviewer are both me, and the author is always in a hurry.

**Nobody asks the awkward question.** On a team, the frontend engineer asks why an endpoint returns that shape. The tester tries what nobody thought to try, like submitting the form twice on a slow network. Those questions catch real bugs. An agent does what you asked and rarely asks why you asked it.

**Your blind spots ship.** Everybody has a weak area. On a team, someone covers yours. Alone, it goes to production with your name on it.

The healthcare platform taught me this one. I inherited it with a third party accounting integration already wired in by the engineer before me, and no handover. I wasn't in the room when the client explained what they wanted. All I had was the code and a thin summary. So I learned the integration by trial and error, against an API with real limits on what it could do. I would build something, demo it, and hear, "Closer, but that's not what we want." It took me about two months to get it right. One person who had sat in those first meetings could have cut that time a lot.

## How to hold the seat

I don't think the answer is to go back to five people for every product. I think the one engineer has to build some of the team's habits into the work itself.

Write the decisions down. The CLAUDE.md file does double duty here. The agent reads it, and so would the next engineer: the commands, the conventions, the never list. If I disappear for a week, whoever steps in starts there instead of starting from zero.

Keep tasks small so the diffs stay readable even when you're tired. A diff of forty lines gets a real review. A diff of four hundred gets a glance.

Make the tests ask the awkward questions. Write the test for the double submit, the slow network, the payment confirmation that arrives twice. Then the question gets asked on every run, not only on the day someone remembers.

Stop reviewing when you're too tired to review. Approving a diff at 1am because you want to sleep is how the one engineer team gets its first outage.

And when the product starts to matter, when real money or real patients depend on it, bring in a second person. Even part time. Even only for code review.

## Who gets to build now

The barrier used to be headcount. Now it's judgment. That's good news for a lot of people here who have the judgment and could never afford the headcount.

It also means the person in the seat carries more than before. The agent can write code at the pace of five people. It can't be responsible for that code. Responsibility still lands on one person, and that person should know the weight before they say yes to the job.

## Sources

- Bus factor, Wikipedia: https://en.wikipedia.org/wiki/Bus_factor
- Deeper Life rebrands its daily devotional, Daily Manna, BusinessDay: https://businessday.ng/news/article/deeper-life-rebrands-its-daily-devotional-daily-manna/

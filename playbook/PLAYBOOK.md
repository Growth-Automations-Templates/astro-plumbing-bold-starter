# Plumbing Launch Pack

> **Open Playbook Blueprint** (v1) · [Interactive Web View](https://growthautomations.com/strategies/plumbing-launch-pack) · [Install in 1 Click on a Free Growth Hub Slot](https://growthautomations.com/start?pack=plumbing-launch-pack)

Built for local plumbing crews to capture urgent leaks and planned replacements cleanly, follow up every written quote without chasing, and turn completed jobs into reviews and yearly maintenance check-ins.

## The 4-Lane Playbook Map

### Customer Lane

- **Homeowner sends a plumbing triage or callback request**
  - Why: Captures issue type, urgency, and town upfront so dispatch rolls prepared.
  - Uses: Plumbing quote and triage request, Fast plumbing callback
- **Homeowner books an on-site plumbing estimate**
  - Why: Stops calendar phone tag on water heaters and planned plumbing upgrades.
  - Uses: On-site plumbing estimate

### Automatic Lane

- **Every new request opens under New**
  - Why: Nothing sits buried in missed calls, texts, or a messy inbox.
  - Uses: Plumbing Jobs
- **Two short quote check-ins send automatically**
  - Why: Recovers water-heater and repipe estimates and stops the instant they reply.
  - Uses: Plumbing quote follow-up

### Owner & Team Lane

- **Send upfront options and move the job to Quoted**
  - Why: Signals that an estimate is out so automatic follow-ups take over.
  - Uses: Moving a job to Quoted starts quote follow-up
- **Complete post-job review and annual check-in tasks**
  - Why: Earns steady Google reviews and turns one-off repairs into repeat customers.
  - Uses: Moving a job to Done starts retention checklist, Post-job review and annual check-in
- **Share weekly plumbing tips and finished work locally**
  - Why: Keeps your shop familiar in neighborhood feeds before pipes burst.
  - Uses: Weekly posting times

## Forms

### Plumbing quote and triage request

Captures issue type, urgency, and town so dispatch knows what truck to send.

| Field | Key | Type | Required |
|---|---|---|---|
| Your name | `name` | text | Yes |
| Phone number | `phone` | tel | Yes |
| Email address | `email` | email | Yes |
| Town or ZIP code | `zip_or_town` | text | Yes |
| What do you need help with? | `issue_type` | select | Yes |
| How soon do you need a plumber? | `urgency` | select | Yes |
| Tell us what is happening | `message` | textarea | Yes |

### Fast plumbing callback

Short phone-first form for homeowners who want a quick dispatch call.

| Field | Key | Type | Required |
|---|---|---|---|
| Your name | `name` | text | Yes |
| Phone number | `phone` | tel | Yes |
| Town or ZIP code | `zip_or_town` | text | Yes |
| Main issue | `issue_focus` | select | No |

## Booking Types

- **On-site plumbing estimate** (45 min) — A licensed plumber inspects the issue, explains repair or replacement options plainly, and gives clear upfront pricing.

## Pipelines & Stages

### Plumbing Jobs

| Order | Stage | Probability |
|---|---|---|
| 1 | New | 10% |
| 2 | Dispatched | 35% |
| 3 | Quoted | 55% |
| 4 | Scheduled | 85% |
| 5 | Done | 100% |

## Automated Follow-Up Emails

### Plumbing quote follow-up

Two polite check-ins after sending a quote: Day 1 and Day 4, stopping on reply.

#### Email 1 — Day 1
**Subject:** Checking in on your plumbing quote — {{businessName}}

```text
Hi {{firstName|there}},

Just making sure the plumbing estimate we put together came through clearly. Happy to explain repair vs. replacement options, parts warranties, or timing.

Reply here or call {{businessPhone}} anytime.

{{businessName}}
```

#### Email 2 — Day 4
**Subject:** Still need help with your plumbing project?

```text
Hi {{firstName|there}},

One quick final check-in on the quote from {{businessName}}. If you already got taken care of, no worries at all — and if you want to hold a spot on the schedule, just reply here or call {{businessPhone}}.

{{businessName}}
{{businessPhone}}
```

## Stage Automations

- **Moving a job to Quoted starts quote follow-up:** At stage **Quoted**, start **Plumbing quote follow-up**.
- **Moving a job to Done starts retention checklist:** At stage **Done**, start **Post-job review and annual check-in**.

## Team Checklists

### Post-job review and annual check-in

| Day | Task | Details |
|---|---|---|
| Day 1 | Send direct Google review link while the repair is fresh | Same-day requests earn the highest response rate from relieved homeowners. |
| Day 7 | Quick check-in confirming zero drips and clean water pressure | Catches minor adjustments early and builds word-of-mouth trust. |
| Day 360 | 12-month water heater flush and shut-off valve check reminder | Brings past repair customers back for steady preventive maintenance. |

## Weekly Social Posting Schedule

### Weekly posting times

| Day | Time | Networks |
|---|---|---|
| Tuesday | 08:00 | facebook, linkedin |
| Thursday | 11:30 | facebook, instagram |
| Saturday | 09:00 | facebook |

## Setup Details Needed Before Launch

- **What is your plumbing company called?** — Shown as the sender on your follow-up emails.
- **Best dispatch phone number for urgent calls** — Printed in your emails so customers can call instead of replying.
- **Office or mailing address** — Emails to customers must show a postal address.
- **Primary town or service hub**
- **Standard service hours** — For example: Mon to Sat, 7 to 6.

## Launch Checklist

- [ ] **Check your business name, phone, and mailing address** — These appear on every customer follow-up email the pack sends.
- [ ] **Set up the email address your messages come from** — Automatic follow-up emails stay paused until a sending address is verified.
- [ ] **Submit your own main request form once** — Confirm the submission lands cleanly in Contacts and opens a new tracked job.
- [ ] **Read the follow-up emails and tune them to sound like you** — Follow-ups arrive turned off so nothing goes out before you review them.
- [ ] **Turn the automatic follow-up on** — Once on, moving a job to the quoted stage starts the follow-up automatically.

---

[Install **Plumbing Launch Pack** in 1 click on a free Growth Hub Slot](https://growthautomations.com/start?pack=plumbing-launch-pack).

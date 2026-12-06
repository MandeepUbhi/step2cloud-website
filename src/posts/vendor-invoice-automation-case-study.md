---
title: "From Inbox to Booked: How One Salesforce Build Ended Manual Invoice Entry for Good"
date: 2026-12-05
category: Case Studies
summary: How we replaced manual vendor invoice entry with a fully automated, per-vendor-configurable Salesforce-to-QuickBooks pipeline — read by AI, zero manual touch, dozens of Bills posted across 9 vendors.
draft: false
---
Accounts payable has a quiet tax that most businesses just accept: someone has to open every vendor invoice, read it, and type it into the accounting system by hand. The category. The tax code. The payment terms. The due date. Every invoice, every vendor, every month — forever, unless something changes.

For one Salesforce client, something changed.

## The Problem

Before this build, the client's AP staff were re-keying every vendor invoice into QuickBooks Online manually. A vendor would email a PDF, and a person would open it, read the numbers off the page, and enter them — invoice number, bill date, subtotal, the right expense category, the right tax code, the right payment terms — one field at a time. It's the kind of work that's invisible until you count how much of it there is, and it scales in the worst possible direction: more vendors and more invoices just means more hours of the same manual entry.

## The Solution

We built an inbound email automation on Salesforce that removes the manual step entirely. A vendor sends an invoice PDF to a monitored mailbox, and from there it's hands-off:

- OpenAI's extraction model reads the PDF and pulls out the vendor name, bill date, invoice number, and subtotal.
- The system matches the invoice to the correct vendor record by sender email address.
- A fully-coded Bill is posted directly into QuickBooks Online — correct expense account, correct tax code, correct payment terms — with no one touching a keyboard.

The invoice goes in as an email. A properly coded Bill comes out the other side.

## Built for the Real World, Not a Demo

Automations are easy to make look good in a demo and hard to make reliable in production, where vendors don't send tidy, single-invoice emails and things occasionally go wrong. This one was built for that reality:

- **Multiple invoices in one email** are detected and posted as separate Bills, not merged or dropped.
- **Duplicate invoices are caught automatically.** If the same invoice comes through twice — a vendor resending, a forwarded copy — it's recognized and skipped instead of posted twice.
- **A failed attachment is a warning, not a lost record.** If a PDF can't be read, the system flags it rather than silently losing the financial data behind it.
- **There's an admin kill switch.** If something needs to stop right now, it stops — no deployment, no waiting on an engineer.

## Configured Per Vendor, Not Templated

Every vendor bills a little differently — different expense categories, different tax treatment, different payment terms. Rather than force every vendor through one hardcoded template, each vendor's category account, tax code, and payment terms are independently configurable. The automation adapts to how the business actually operates, instead of asking the business to adapt to the automation.

## Proof It's Not Just Plumbing

It's one thing to say an automation works. It's another to be able to prove, invoice by invoice, which Bills in QuickBooks were created by it versus entered by a person — using the data itself (tax calculation mode, account routing) as the fingerprint. That traceability matters when a client wants to audit what the system actually did.

And what it's actually done: from go-live through today, the automation has autonomously created dozens of correctly-coded Bills across 9 vendors, with zero manual data entry.

## Built Right, Not Just Built Fast

Every change to this system shipped through automated tests before it touched production — the same discipline you'd want from any system handling real financial transactions. That process also caught its own bugs before they reached a real vendor payment: a sender-trust check that was evaluated in the wrong order, and a notification-timing issue affecting emails with multiple invoices. Both were found and fixed in testing, not discovered after something went wrong in production.

## What This Is Really About

This isn't "we know Salesforce." Plenty of consultants know Salesforce. What this project represents is wiring Salesforce into the rest of what a business actually runs on — AI models, QuickBooks, whatever tools are already in place — so that the repetitive work connecting them simply disappears. Salesforce becomes the hub that makes everything else talk to each other correctly, instead of one more system someone has to manually bridge by hand.

**If there's a manual process eating hours on your team — invoices, approvals, data entry between two systems that should already talk to each other — tell us what it looks like. We'll give you a free assessment of what's actually automatable, and what it would take.**

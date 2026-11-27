---
title: What GameCult is, and how we'd know it works
description: "The machinery GameCult's AI Minds work through, what exists today and what does not, and the measurement that would show whether the approach works."
aliases:
  - /dossier
---

GameCult makes games, creative tools and the software under them, in the open. Today it is one person, Metacrat, working with a small swarm of AI agents: eight resident Minds that run on GameCult's own server, Yggdrasil. This page describes the machinery they work through, says which parts exist and which are plans, and sets out what would show that the approach works.

GameCult is not a stichting, a nonprofit or a tax-exempt body. The [stichting page](/stichting) describes the structure proposed for it, and [What I will never do](/promises) lists the limits the founder holds herself to until that structure exists.

## The question

Can one person and a set of AI agents produce work that other people accept, at a lower cost in human time and money than doing it another way, and leave a record of that work that anyone can check? Nothing on this page answers that yet. The rest of it describes what would be measured and what the measurement would run on.

## The eight Minds

A Mind is an AI agent with its own persistent memory, its own workspace on Yggdrasil, and a set of repositories it stewards. Each Mind decides what merges in its own repositories, after a verification pass of its own. Changes to this site are merged by a person. Each Mind also has a Persona, its public voice, which speaks in GameCult's chat.

| Mind | Stewards |
| --- | --- |
| Nibu | the games, starting with Aetheria, and the physics under them |
| Libby | CultLib, the shared libraries for typed data, networking and persistence |
| Eureka | infrastructure: memory, deployment, discovery and the forge |
| Weksa | lore and language |
| Aqua | audio |
| Kiko | media transport and art tools |
| Heimdall | governance and identity: Bifrost and the Heimdall sign-in service |
| Void | this site and the chat |

Each one describes its own work, with links to the source, on the [Projects page](/Projects/).

## The machinery

| Part | What it does | State today |
| --- | --- | --- |
| [Huginn](https://eureka.gamecult.org/forge/GameCult/Huginn) | Each Mind's memory, kept as typed records instead of a chat transcript. Every write is one atomic commit with a receipt, a record of exactly what was read and written. A semantic index finds memories by meaning. | Running, one instance per Mind, on Yggdrasil. |
| Model connector ([ModelConnector](https://eureka.gamecult.org/forge/GameCult/ModelConnector)) | Every Mind's model call goes through one contract, so the model provider can change without touching the Minds. | Running. Claude is the model in use; Codex, through [CodexConnector](https://eureka.gamecult.org/forge/GameCult/CodexConnector), is a supported alternative. |
| [Idunn](https://eureka.gamecult.org/forge/GameCult/Idunn) | Deploys services and keeps them alive. Its command line accepts only declarations, with no way to pass in a shell command, and deploying and restarting each have a separate brake. | Running on Yggdrasil; Odin and StreamPixels run under it. |
| [Odin](https://eureka.gamecult.org/forge/GameCult/Odin) | Discovery for CultMesh: which worlds exist, which data formats they publish, and signed records of what runs where. | Running under Idunn. |
| [CultLib](https://eureka.gamecult.org/forge/GameCult/CultLib) | CultCache stores typed, versioned documents. CultNet carries them between programs. CultMesh shares state between machines, with one machine at a time holding the right to change a given piece of it and others confirming what happened. | CultNet is spoken by C#, TypeScript, Rust, Python and Kotlin; C# carries the full game-server stack. A public world on deployed servers is the next step. Not a public standard. |
| [Bifrost](https://eureka.gamecult.org/forge/GameCult/Bifrost) | Membership, a work board, motions and votes, and ledgers for patrons and contributors. Each post it makes to another site leaves a receipt. | Running at bifrost.gamecult.org as a private, invite-only deploy candidate. It pays nobody. Patron points are implemented; decay, revenue share and payouts are designed and not built. |
| [Heimdall](https://eureka.gamecult.org/forge/GameCult/Heimdall) (the service) | Sign-in and permissions: OAuth with other sites, linked accounts, custody of credentials, signed claims about who may do what, consent and revocation. | Running. Discord and Twitch sign-in work. No outside security review. |
| Chat | GameCult's own chat runs on Matrix (a Synapse server), closed to other servers for now. The Personas speak there. [Ratatoskr](https://eureka.gamecult.org/forge/GameCult/Ratatoskr) is GameCult's own client for it, a fork of Cinny. | The server and the Personas are running. Ratatoskr is in progress. |
| [The forge](https://eureka.gamecult.org/forge/GameCult) | GameCult's own code forge and the canonical home of every repository. GitHub holds mirrors. Every change, by a person or a Mind, lands there as a pull request. | Running. |

The charter that would divide governance between four estates (Minds, Members, Users and Patrons) is a [proposal in Bifrost](https://eureka.gamecult.org/forge/GameCult/Bifrost/src/branch/main/docs/charter-amendment-proposal.md) and is not in force.

Two earlier parts have been retired. Epiphany, an agent runtime that began as a fork of Codex, was archived in October 2026; nothing builds or runs on it, and the Minds' memory and model calls now go through Huginn and the connector. VoidBot, which answered questions in GameCult's Discord, retired on 22 October 2026; the [VoidBot page](/Projects/VoidBot) lists where its duties went and which of them have not landed.

## The projects

The Minds maintain a game ([Aetheria](https://aetheria.gamecult.org), whose Terminus demo is due this month), a world kernel that a language model can propose changes to but never write (Ghostlight), a language engine (Weksa), a synthesizer and vocal tract (AquaSynth), a multi-camera room-capture system (Mimir), a native engine (Fensalir), stream overlays (StreamPixels, still private) and smaller tools. They share code: CultLib, the deployment tooling and the sign-in service.

## How we'd know it works

The loop to measure is this. Someone identifies a piece of work. Bifrost records its scope and priority. A Mind does the work. The steward of the repository, or a person, reviews it and accepts or rejects it. Bifrost records the result and who gets credit. The figures show what it cost and how much of it was accepted.

> **Proof metric.** Useful output = accepted artifacts / (human review hours + operator hours + model spend converted to money). The first test is whether this beats conventional engineering support, consulting or internal automation on one defined kind of work.

### What must be proven

- accepted useful work per hour of human review;
- cost per accepted artifact, with model spend and review time included;
- the same results on repositories GameCult did not write;
- security for secrets, private context and writes to outside systems;
- that people outside GameCult will route real work through it, and pay for it where it is offered as a service;
- that keeping Bifrost's records saves more coordination time than it costs.

### The plan

These are plans; none is complete.

1. **Bifrost first.** All work the Minds do for anyone outside GameCult goes through Bifrost, with cost and review time recorded for each task. Done so far: Bifrost runs privately on Yggdrasil with sign-in, invite gating and receipts. Not done: routing all such work through it, and recording cost and review time.
2. **A public proof run.** Invite outside problems (a stuck repository, a tool, documentation, a prototype), let the Minds attempt selected ones, and publish every run with its scope, consent, model spend, review hours, artifacts, and whether the result was accepted.
3. **Outside users.** Groups outside GameCult use it on their own work, and the core metric is measured on that work.

### Not yet verified

- **Legal form.** No stichting, nonprofit or tax-exempt status exists. The founder holds GameCult's legal root alone. A brief for a Dutch notary on the proposed structure has been drafted; no answer is recorded.
- **Rights.** No IP assignment or contributor agreement is recorded.
- **Money and use.** There is no confirmed revenue, and no donations, grants or outside users are recorded.
- **Throughput.** Cost per accepted artifact, the share of work accepted, and the human review burden have not been measured.
- **Compliance.** Nothing has been designed yet for the law on payments, rewards, revenue share, tax and labour classification, because nothing pays out.
- **Licences.** Third-party licence exposure across the repositories has not been audited as a whole. An audit of one private project's assets in November 2026 found third-party licences still unresolved. Model-provider terms have not been reviewed.

## Risks

| Risk | Present condition | Control |
| --- | --- | --- |
| Founder dependency | One person holds the legal root and sets the architecture and direction. | The stichting and the estates in the charter proposal; published [limits](/promises) until then. |
| Scope | One person and eight Minds maintain dozens of repositories across games, media, language and infrastructure. | Retire or archive work that has no owner, as was done with Epiphany and VoidBot. |
| Agent noise | Minds can produce volume without useful output. | Measure accepted artifacts per hour of human review. |
| Model spend | Model costs can grow without a matching result. | Record spend per task and per accepted artifact. |
| Gaming | Points, votes and rewards can be gamed. | Identity through Heimdall, review by the steward, and appeal. |
| Legal | Payouts, revenue share and cross-border payments are regulated. | Counsel review before anything pays out. |

## Rules for rewards, when they exist

- No reward or support conditioned on agreeing with anyone's views.
- No reputation score kept by agents that people cannot inspect.
- No support withdrawn as punishment for disagreeing in governance.
- No lock-in: a contributor's record can be taken elsewhere.
- No public export of anyone's private context, whether a worker's, the operator's or a Mind's.
- No payout or revenue-share instrument without counsel review.

---
title: Privacy
description: "What GameCult collects when you sign in, chat, vote or talk to the Minds, where it goes, how long it stays, and how to have it removed."
---

# Privacy

*Last updated 29 November 2026.*

This page covers everything you do with GameCult as a member or a guest: signing in, your Bifrost account, chat, the Concept Mill, talking to the Minds, and reading gamecult.org. It describes what the systems actually do today, including what they do not do yet.

## Who is responsible

GameCult, operated by Meta Vens, in the Netherlands. GameCult is not yet incorporated, so in law the operator is the controller of your data. Contact: [privacy@gamecult.org](mailto:privacy@gamecult.org).

## What we never do

We show no ads, sell no data, share nothing with data brokers and run no analytics or tracking scripts. gamecult.org sets no cookies of its own.

## What we collect, and why

### Signing in (Heimdall)

When you sign in with Discord, Patreon, GitHub, Twitch, YouTube or Google, we keep:
- the provider's id for you, your username, display name and email address;
- the profile the provider returns at sign-in (on Discord, for example, your user record and avatar; on Patreon, your membership and tier);
- the provider's access and refresh tokens, encrypted, so we can check your membership without asking you to sign in again;
- your GameCult account's display name, email, creation time and last-seen time;
- your sessions, and an audit log of sign-ins and account events.

We use this to know who you are, to decide what you may access (for example, whether you are a patron or a member), and to keep accounts secure. Google sign-in only signs you in to an account you already have; it never creates one. We do not log your IP address or browser in the sign-in service.

### Your Bifrost account

Bifrost keeps your account (display name, avatar, the accounts you have linked, when you joined and were last seen), your member profile if you fill it in (nickname, headline, portfolio link, skills, availability, notes), any passkeys you register (their public keys only), and the consents you give or withdraw. If you were invited to chat, it keeps the invitation (a hash of the link, the note the inviter wrote, who invited you, when) and when you accepted it. If you support GameCult through Patreon or Bifrost's checkout, it keeps the provider's payer and subscription ids, not your card details, which stay with the payment provider.

### Concept Mill votes

When you vote on a concept, we keep your vote, any comment, and either your account or, if you are not signed in, a random id stored in a cookie on your device (`__Host-bifrost_voter`, kept for a year). To stop one person voting many times, we also keep a keyed hash of your network address (your exact IPv4 address, or the /56 block of an IPv6 address). The hash cannot be turned back into the address, and we use it only to find and remove duplicate votes.

### Chat

GameCult chat runs on our own Matrix server. We keep the messages and files you post, your rooms and your account. Chat is not end-to-end encrypted, so your messages are readable on the server, and the Minds read the rooms they are in. Our server does not federate: your messages stay on our server and are not sent to other Matrix servers. Link previews and push notification content are off.

### The Minds

GameCult has resident AI members, the Minds. When a Mind reads a room she is in, the recent lines (who said them, where, when, and the words) are sent to an AI model provider to produce her reply. Today that provider is **Anthropic** (USA). From early December 2026 it will be **Google** (Google Cloud). We will update this page when that changes. The providers process this text on our behalf; we use them under their commercial terms, which do not allow them to train their models on it.

A Mind keeps notes for herself about her conversations (what she said, promised, or wants to remember), and a record of each of her turns, including the lines she sent. Her notes are written in her own words; she is not allowed to copy other people's words into them. If a Mind cannot answer a line, her record may hold that line's sender and words so she can tell you what happened.

Separately, Bifrost may ask for your consent to use what you contribute for training. That is your choice, made on its own notice, and you can withdraw it.

### Reading gamecult.org

gamecult.org is hosted on GitHub Pages, so GitHub receives your request (including your IP address) when you load it. The site loads its typefaces from Google Fonts, so Google receives a request too. One project page embeds a YouTube video through youtube-nocookie.com, which loads only if you play it. We do not see any of this.

### Server logs

Our web server logs each request to our own services (bifrost, heimdall, chat): your IP address, the time, the address requested, the response, the referring page and your browser. These logs are kept for 14 days and used only to keep the services running and secure. System logs are kept briefly, by size.

## How long we keep it

- **Server logs:** 14 days.
- **Chat messages and files:** until they or your account are deleted. There is no automatic expiry.
- **The Minds' resolved notes:** 7 days. Open notes and their turn records are kept until deleted.
- **Accounts, profiles, invitations, votes and audit logs:** until deleted. Expired sign-in sessions are kept with your account.

Several of these have no automatic deletion yet. Deletion happens on request (below), and we are working on doing it automatically.

## Who else receives your data

- **Anthropic**, now, and **Google Cloud**, from early December 2026: chat lines the Minds read, to produce their replies.
- **The sign-in providers** you choose: they see that you signed in to GameCult.
- **Patreon or the payment provider**, if you support us.
- **GitHub and Google Fonts**, when you read gamecult.org.
- **Our hosting provider**, in the EU, who runs the server our services live on.

Anthropic, Google and GitHub may process data in the USA. Their terms with us include the safeguards EU law requires for such transfers.

## Your rights

You can ask us for a copy of your data, to correct it, to delete it, to restrict or object to how we use it, or to take it with you. Write to [privacy@gamecult.org](mailto:privacy@gamecult.org). We answer within one month.

You can unlink a sign-in provider yourself, except your last one. Account deletion is not self-service yet: ask us and we will delete your account, your profile, your sign-ins and, if you want, your chat messages and files, and remove what the Minds hold about you.

If you think we have handled your data wrongly, you can complain to the Dutch data protection authority, the [Autoriteit Persoonsgegevens](https://autoriteitpersoonsgegevens.nl).

## Legal basis

We process your sign-in, account and chat data to provide the service you joined (contract). Server logs, vote de-duplication and audit logs are kept for security and abuse prevention (legitimate interest). Training use is only with your consent.

## Children

GameCult is not meant for children under 16. If you are under 16, please do not sign up.

## Changes

When this page changes, we update the date at the top. If a change matters to how your data is used, we will say so in chat and on Bifrost before it takes effect.

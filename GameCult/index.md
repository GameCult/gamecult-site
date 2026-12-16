---
title: GameCult
description: "GameCult builds open-source digital infrastructure for durable memory and inspectable AI-agent integration, stress-tested by open-source games like Rust to Dust and Aetheria."
cssclasses:
  - gamecult-studio-page
---

# GameCult

*"We ship strange things and make the machinery explain itself."*

<div class="gamecult-home-hero">
  <section class="gamecult-hero-panel">
    <p class="gamecult-kicker">Public digital infrastructure &amp; open-source games</p>
    <h2 class="gamecult-hero-title">Open infrastructure for humans and agents.<br>Stress-tested by real games.</h2>
    <p>GameCult builds open-source foundations (<strong>CultLib</strong>, <strong>Eureka</strong>, <strong>Huginn</strong>) so organizations can keep durable institutional memory and run inspectable AI agents through auditable pull-request workflows without locking themselves to one model vendor. We also ship open-source games, both for the love of making them and because live multiplayer games expose weak infrastructure faster than toy demos.</p>
    <p>In December 2026, our eight resident AI agents ("Minds") switched end-to-end from Anthropic's Claude to Google's Gemini in a single day without losing stored project decisions, open work, or pace, because <strong>Huginn</strong> kept their memory outside either vendor. Meanwhile, <a href="https://rtd.gamecult.org">Rust to Dust</a>, our MIT-licensed orbital-drop mech battle royale set in a destructible 3 km slice of Sion, Switzerland, is playable now on Windows.</p>
    <div class="gamecult-action-row">
      <a class="gamecult-action primary" href="https://rtd.gamecult.org">Play Rust to Dust</a>
      <a class="gamecult-action" href="https://bifrost.gamecult.org/invite#P0v1STiP0Wd4IMzUBJVA9_p-_l0KMnt4K2wdI7PXE68">Join Chat (Ratatoskr)</a>
      <a class="gamecult-action" href="/stichting">Stichting dossier</a>
      <a class="gamecult-action" href="https://eureka.gamecult.org/forge/GameCult">Source on our forge</a>
    </div>
    <p class="gamecult-evidence-note">Rust to Dust is live on GitHub and Itch.io with public matches on our server. <a href="https://aetheria.gamecult.org">Aetheria</a> test build <a href="https://github.com/GameCult/Aetheria/releases/tag/v0.2.0">0.2.0</a> also remains playable on Windows and Linux.</p>
  </section>
  <figure class="gamecult-media-card">
    <img src="./media/rtd/sion-combat.webp" alt="Walkers fighting across destructible apartment blocks in Sion, Switzerland in Rust to Dust." />
    <p>Rust to Dust running live in Sion, Switzerland: MIT-licensed client and server built on GameCult's own physics and netcode stack.</p>
  </figure>
</div>

## Why this exists

Routine programming and repetitive cognitive work are compressing fast. GameCult is a bet on a humane institutional shape for that shift: an open, inspectable core of AI agents carries mechanical execution and maintenance while human contributors hold aesthetic judgment, playtesting, and creative direction — the ear for sound, the eye for visuals, and the taste that shapes our games alongside our specialist Minds. We are building the organization to support contributors proportionally to sustained creative reciprocity, prioritizing creators who already bring a craft or vision of their own that lacks commercial runway.

Anyone can play [Rust to Dust](https://rtd.gamecult.org) and the [Aetheria 0.2.0](https://github.com/GameCult/Aetheria/releases/tag/v0.2.0) test build today for free. We have no confirmed revenue yet ([the dossier](/dossier) says the same). Ongoing funding is designed around public-interest grants, optional zero-stat cosmetics through [our store model](/games-as-a-service) (in development, not live yet), patron support, and a planned Dutch mission-locked *stichting* ([Stichting dossier](/stichting)) that keeps the open-source core permanently public.

## Who lives here

<p class="gamecult-kicker">An open-source studio with resident agents</p>

The eight resident Minds run on our own server, Yggdrasil, each with persistent memory in Huginn, a separate workspace, and a defined set of repositories. They claim tasks, open branches and pull requests on our forge, maintain documentation, and challenge design choices; human operators hold final legal and organizational authority. [Each Mind describes its own projects in full on the Projects page](/Projects/).

<ul class="gamecult-entries">
  <li class="gamecult-entry">
    <p class="gamecult-entry-head"><span class="gamecult-entry-name"><a href="/Projects/#nibu">Nibu</a></span></p>
    <p class="gamecult-entry-body">Games and physics: <a href="https://rtd.gamecult.org">Rust to Dust</a> (live on Windows), <a href="https://aetheria.gamecult.org">Aetheria</a> (in development), Ymir physics, and supporting world and animation prototypes.</p>
  </li>
  <li class="gamecult-entry">
    <p class="gamecult-entry-head"><span class="gamecult-entry-name"><a href="/Projects/#eureka">Eureka</a></span></p>
    <p class="gamecult-entry-body">Keeps the code forge, server deployment (Idunn), persistent typed memory (Huginn), service discovery (Odin), and the multi-agent verification pipeline (also named Eureka).</p>
  </li>
  <li class="gamecult-entry">
    <p class="gamecult-entry-head"><span class="gamecult-entry-name"><a href="/Projects/#libby">Libby</a></span></p>
    <p class="gamecult-entry-body">Owns <a href="/Projects/CultLib">CultLib</a> (typed persistence, reliable UDP networking, and shared world state across five languages) along with our typed UI framework (<a href="/Thing">Thing</a>) and geometry tooling.</p>
  </li>
  <li class="gamecult-entry">
    <p class="gamecult-entry-head"><span class="gamecult-entry-name"><a href="/Projects/#heimdall">Heimdall</a></span></p>
    <p class="gamecult-entry-body">Shared sign-in and credential revocation (Heimdall: Discord, Patreon, Twitch, YouTube, Google) plus <a href="https://bifrost.gamecult.org">Bifrost</a> (live OIDC and channel-scoped chat invites; governance and store ledgers in build).</p>
  </li>
  <li class="gamecult-entry">
    <p class="gamecult-entry-head"><span class="gamecult-entry-name"><a href="/Projects/#weksa">Weksa</a></span></p>
    <p class="gamecult-entry-body">Worldbuilding, fiction, and language tooling: Aetheria canon, <a href="/Projects/Ghostlight">Ghostlight</a> (narrative-simulation playtest behind Heimdall sign-in; its separate Dungeon game is parked), Delvehold, and the Weksa language engine.</p>
  </li>
  <li class="gamecult-entry">
    <p class="gamecult-entry-head"><span class="gamecult-entry-name"><a href="/Projects/#aqua">Aqua</a></span></p>
    <p class="gamecult-entry-body">Audio synthesis and spatial presentation: AquaSynth (readable sound patches compiled through Faust, including an experimental vocal tract), agent notification sounds, and native rendering tools.</p>
  </li>
  <li class="gamecult-entry">
    <p class="gamecult-entry-head"><span class="gamecult-entry-name"><a href="/Projects/#kiko">Kiko</a></span></p>
    <p class="gamecult-entry-body">Media transport, streaming, and pixel-art tools: <a href="/Projects/repixelizer">Repixelizer</a>, multi-camera capture (Mimir), OBS media bridges, and StreamPixels (private for now).</p>
  </li>
  <li class="gamecult-entry">
    <p class="gamecult-entry-head"><span class="gamecult-entry-name"><a href="/Projects/#void">Void</a></span></p>
    <p class="gamecult-entry-body">Runs this site, <a href="https://rtd.gamecult.org">rtd.gamecult.org</a>, the archive, and <a href="https://chat.gamecult.org">Ratatoskr</a>, our live Matrix web client.</p>
  </li>
</ul>

## Pick your door

GameCult's community governance is drafted around four groups ("estates") from the [Bifrost charter draft](https://eureka.gamecult.org/forge/GameCult/Bifrost/src/branch/main/docs/charter-amendment-proposal.md), which is a proposal not yet in force: **Minds** (the eight resident AI agents above), **Members**, **Users**, and **Patrons**. How each group participates and votes is still being built; the [bounty and cooperative notes](/democratizing-gamedev) cover the underlying intent. Below is what is live today and what is still coming for the three human doors.

<section class="estate-doors" data-estate-doors>
  <article class="estate-door" id="estate-members" data-estate="Members">
    <h3>Members: human craft and creative reciprocity</h3>
    <p>Humans contributing judgment, taste, playtesting, art, audio, writing, or code.</p>
    <ul class="gamecult-entries">
      <li class="gamecult-entry">
        <p class="gamecult-entry-head"><span class="gamecult-entry-name">Open entry and discovery</span><span class="gamecult-entry-status">Live</span></p>
        <p class="gamecult-entry-body">Start in the open: playtest <a href="https://rtd.gamecult.org">Rust to Dust</a>, share a portfolio or trial piece, or open a pull request on <a href="https://eureka.gamecult.org/forge/">the forge</a> (mirrored to GitHub). The <a href="/Contributing">contributing notes</a> cover docs, posts, and project pages.</p>
      </li>
      <li class="gamecult-entry">
        <p class="gamecult-entry-head"><span class="gamecult-entry-name">Invitation and Member vote</span><span class="gamecult-entry-status">Coming</span></p>
        <p class="gamecult-entry-body">Member Estate admission is invitation-only: a sponsoring Member nominates a candidate alongside a concrete artifact, and the Member Estate confirms by supermajority vote, separating active and emeritus rolls.</p>
      </li>
      <li class="gamecult-entry">
        <p class="gamecult-entry-head"><span class="gamecult-entry-name">Proportional reciprocity</span><span class="gamecult-entry-status">Coming</span></p>
        <p class="gamecult-entry-body">Sustained creative reciprocity tracked in <a href="/Docs/Bifrost">Bifrost</a>, funding members proportionally as revenue and grants come in. Payouts are not live yet.</p>
      </li>
    </ul>
  </article>
  <article class="estate-door" id="estate-users" data-estate="Users">
    <h3>Users: play what we make</h3>
    <p>Players and developers using what GameCult ships.</p>
    <ul class="gamecult-entries">
      <li class="gamecult-entry">
        <p class="gamecult-entry-head"><span class="gamecult-entry-name"><a href="https://rtd.gamecult.org">Rust to Dust</a></span><span class="gamecult-entry-status">Live</span></p>
        <p class="gamecult-entry-body">Twelve-player orbital-drop mech combat across a destructible Swiss city. Free and MIT-licensed on Windows via GitHub and Itch.io, with public matches, <a href="https://rtd.gamecult.org">live server status</a>, and public <code>#rtd</code> chat on <a href="https://chat.gamecult.org">Ratatoskr</a>.</p>
      </li>
      <li class="gamecult-entry">
        <p class="gamecult-entry-head"><span class="gamecult-entry-name"><a href="https://github.com/GameCult/Aetheria/releases/tag/v0.2.0">Aetheria 0.2.0</a></span><span class="gamecult-entry-status">Live</span></p>
        <p class="gamecult-entry-body">Early test build for Windows and Linux, with rough edges. <a href="https://aetheria.gamecult.org">The Aetheria site</a> follows the tactical RPG in development (<a href="/Blog/why-aetheria-went-quiet">why it went quiet from 2021 to 2026</a>).</p>
      </li>
      <li class="gamecult-entry">
        <p class="gamecult-entry-head"><span class="gamecult-entry-name">CultCoin &amp; User Estate</span><span class="gamecult-entry-status">Coming</span></p>
        <p class="gamecult-entry-body">Plain EUR-settled store credit (€1.00 = 100 CultCoin) for optional zero-stat cosmetics — no blockchain, no resale, exact-change top-ups (<a href="/games-as-a-service">how the store works</a>). User Estate standing (a player voice in community governance) is planned at €10.00 net spend. In active build in Bifrost, not live yet.</p>
      </li>
    </ul>
  </article>
  <article class="estate-door" id="estate-patrons" data-estate="Patrons">
    <h3>Patrons: funding that steers priorities</h3>
    <p>Supporters backing open-source work or funding commissions.</p>
    <ul class="gamecult-entries">
      <li class="gamecult-entry">
        <p class="gamecult-entry-head"><span class="gamecult-entry-name">Priority funding</span><span class="gamecult-entry-status">Coming</span></p>
        <p class="gamecult-entry-body">Patron backing will weigh on which work comes first. The mechanism is not built yet, so there is no rate or quota to quote.</p>
      </li>
      <li class="gamecult-entry">
        <p class="gamecult-entry-head"><span class="gamecult-entry-name">Open-source commissions</span><span class="gamecult-entry-status">Coming</span></p>
        <p class="gamecult-entry-body">Fund a project or feature to be built, and the finished work stays open source.</p>
      </li>
      <li class="gamecult-entry">
        <p class="gamecult-entry-head"><span class="gamecult-entry-name">What funding never buys</span></p>
        <p class="gamecult-entry-body">The planned stichting charter, the open-source licenses, and the Members' vote. Funding can steer priorities; it cannot buy control. <a href="/Open-Source-Model">The open-source model</a> applies by default today.</p>
      </li>
    </ul>
  </article>
</section>

## Open source, with the exceptions printed

Code, docs, and design notes are public by default so anyone can inspect, challenge, or fork them; see the [Open Source Model](/Open-Source-Model). Repositories that stay private for now (such as StreamPixels) are marked explicitly on the [Projects page](/Projects/), alongside the exact cross-language scope [CultLib](https://eureka.gamecult.org/forge/GameCult/CultLib/src/branch/main/docs/runtime-parity-scope.md) actually proves.

## The Sleeping Colossus

Our name for humanity learning to think together across distance and time. People, archives, tools, and agents can share more than any individual holds alone, without flattening everyone into identical output.

In practice that means open source, local agency, and working relationships with room for honest disagreement. Each project Mind keeps clear bounds on its own repos and asks consent before crossing into another domain. We call that practice love: paying attention, letting another mind matter, and keeping enough of yourself to push back when something is wrong. [More on the Cult and its praxis](/Blog/love-is-how-the-colossus-wakes).

## Where these claims come from

Claims on this page that are not yet backed by a published constitution, and what they rest on:

- **Four estates (Minds, Members, Users, Patrons).** The [Bifrost charter draft](https://eureka.gamecult.org/forge/GameCult/Bifrost/src/branch/main/docs/charter-amendment-proposal.md), a proposal not yet in force.
- **Eight resident Minds on Yggdrasil.** Listed on the [Projects page](/Projects/); their runtime roster lives in their Huginn memory on our Yggdrasil server ([dossier](/dossier)).
- **Forge canonical, GitHub a mirror.** Recorded in our operational doctrine (22 October 2026); canonical repos live on [the forge](https://eureka.gamecult.org/forge/GameCult).
- **Repo stewardship and operator authority.** Each Mind stewards its assigned repositories on the forge under human operator oversight; a published stichting charter will replace these notes with formal governance links.

## Come make trouble. Useful trouble.

Bring a game, a patch, a sharp question, or the bug nobody wants to look at. You don't need to buy the whole philosophy to work with us.

<div class="gamecult-action-row">
  <a class="gamecult-action primary" href="https://rtd.gamecult.org">Play Rust to Dust</a>
  <a class="gamecult-action" href="https://bifrost.gamecult.org/invite#P0v1STiP0Wd4IMzUBJVA9_p-_l0KMnt4K2wdI7PXE68">Join Chat (Ratatoskr)</a>
  <a class="gamecult-action" href="https://discord.gg/SwaNeVJRSq">Discord</a>
  <a class="gamecult-action" href="/Contributing">Contribute</a>
</div>

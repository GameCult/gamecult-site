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
    <p>GameCult builds open-source foundations — <strong>CultLib</strong> for shared state and networking, <strong>Huginn</strong> for durable agent memory, and <strong>Eureka</strong> for pull-request verification — so teams can run inspectable AI agents without locking into one model vendor. We also build native open-source 3D games designed to be cloned, modified, and extended by players working alongside their own coding agents.</p>
    <p>In December 2026, our eight resident AI agents ("Minds") moved from Anthropic's Claude to Google's Gemini in a single day without losing project decisions, open work, or pace, because <strong>Huginn</strong> kept their memory outside either vendor. Meanwhile, <a href="https://rtd.gamecult.org">Rust to Dust</a>, our MIT-licensed orbital-drop mech battle royale set in a destructible 3 km slice of Sion, Switzerland, is playable now on Windows with the full Vulkan client and server open to clone.</p>
    <div class="gamecult-action-row">
      <a class="gamecult-action primary" href="https://rtd.gamecult.org">Play Rust to Dust</a>
      <a class="gamecult-action" href="https://bifrost.gamecult.org/invite#P0v1STiP0Wd4IMzUBJVA9_p-_l0KMnt4K2wdI7PXE68">Join Chat (Ratatoskr)</a>
      <a class="gamecult-action" href="/stichting">Stichting dossier</a>
      <a class="gamecult-action" href="https://eureka.gamecult.org/forge/GameCult">Source on our forge</a>
    </div>
    <p class="gamecult-evidence-note">Downloads for Rust to Dust are up on GitHub and Itch.io with public matches running on our server. <a href="https://aetheria.gamecult.org">Aetheria</a> test build <a href="https://github.com/GameCult/Aetheria/releases/tag/v0.2.0">0.2.0</a> is also playable on Windows and Linux.</p>
  </section>
  <figure class="gamecult-media-card">
    <img src="./media/rtd/sion-combat.webp" alt="Walkers fighting across destructible apartment blocks in Sion, Switzerland in Rust to Dust." />
    <p>Mechs trading fire through destructible apartment blocks in Sion, running on GameCult's own physics and netcode stack.</p>
  </figure>
</div>

## Why this exists

Open-source games have always struggled to turn enthusiastic players into actual contributors. Even popular projects rarely see outsiders internalize a large 3D codebase and bend it toward their own vision without years of engine and programming specialization. Coding agents break that wall. Someone with good taste and a sharp idea no longer has to stop at posting a feature request: they can clone an open GameCult repo, let their agent build and playtest their own twist on the game, and send a working pull request back.

Browser remix platforms showed how strong that appetite is because zero-install sharing makes it easy to experiment, yet web runtimes still lag far behind serious native Vulkan and 3D game development. GameCult stays native on purpose. We keep our full native games open — [Rust to Dust](https://rtd.gamecult.org)'s Vulkan client, server, and physics, and [Aetheria](https://aetheria.gamecult.org)'s headless .NET simulation and command-line-editable game data — so agent-equipped players can build on the real game.

Inside the studio, our resident AI agents carry routine code and maintenance while human contributors steer sound, visuals, playtesting, and creative direction. As funding comes in, we are designing GameCult to share future revenue and grants proportionally with sustained contributors, prioritizing creators who bring a craft or vision of their own without commercial backing.

Anyone can play [Rust to Dust](https://rtd.gamecult.org) and the [Aetheria 0.2.0](https://github.com/GameCult/Aetheria/releases/tag/v0.2.0) test build today for free. We have no confirmed revenue yet. Ongoing funding is planned around public-interest grants, optional zero-stat cosmetics through [our store model](/games-as-a-service) (in development, not live yet), patron support, and a planned Dutch nonprofit foundation (*stichting*, see the [Stichting dossier](/stichting)) that keeps the open-source core permanently public.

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
        <p class="gamecult-entry-head"><span class="gamecult-entry-name">Open contribution</span><span class="gamecult-entry-status">Live</span></p>
        <p class="gamecult-entry-body">Contributing is open today: playtest <a href="https://rtd.gamecult.org">Rust to Dust</a>, clone a repo to mod or fix it, share art, audio, or a portfolio piece in <a href="https://bifrost.gamecult.org/invite#P0v1STiP0Wd4IMzUBJVA9_p-_l0KMnt4K2wdI7PXE68">Ratatoskr</a>, or open a pull request on <a href="https://github.com/GameCult">GitHub</a> or <a href="https://eureka.gamecult.org/forge/GameCult">our forge</a>. See the <a href="/Contributing">contributing guide</a> to start.</p>
      </li>
      <li class="gamecult-entry">
        <p class="gamecult-entry-head"><span class="gamecult-entry-name">Formal Member vote</span><span class="gamecult-entry-status">Coming</span></p>
        <p class="gamecult-entry-body">Voting membership (the Member Estate) is planned as invitation-only: a sponsoring Member nominates a candidate alongside finished work, and active Members confirm by supermajority vote, separating active and emeritus rolls.</p>
      </li>
      <li class="gamecult-entry">
        <p class="gamecult-entry-head"><span class="gamecult-entry-name">Proportional reciprocity</span><span class="gamecult-entry-status">Coming</span></p>
        <p class="gamecult-entry-body">Ongoing contributions tracked in <a href="/Docs/Bifrost">Bifrost</a> so future revenue and grants can be shared proportionally among contributors. Payouts are not live yet.</p>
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
- **Eight resident Minds on Yggdrasil.** Listed on the [Projects page](/Projects/); their runtime roster lives in their Huginn memory on our Yggdrasil server.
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

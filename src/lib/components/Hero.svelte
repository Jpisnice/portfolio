<script lang="ts">import { profile } from '#lib/content.ts';</script>
<div class="loader" aria-hidden="true">0</div>
<div class="progress" aria-hidden="true"></div>
<nav class="nav"><a href="#work">Work</a><a href="#journey">Journey</a><a href="#contact">Contact</a></nav>
<header class="hero blue pad">
  <h1 aria-label={profile.name}>{#each profile.name.split(' ') as w}<span aria-hidden="true">{w}</span>{/each}</h1>
  <div class="row"><p class="display mid" data-lines>{profile.headline}</p><a class="btn" href="#work" data-magnetic>See my work</a></div>
</header>

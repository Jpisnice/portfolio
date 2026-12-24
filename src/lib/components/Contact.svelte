<script lang="ts">import { profile } from '#lib/content.ts';</script>
<footer class="pad blue contact" id="contact">
  <h2 class="display huge" data-lines>Let’s build something people use.</h2>
  <div class="row">
    <a class="btn" data-magnetic href="mailto:{profile.email}" aria-label="Email me"><span data-scramble aria-hidden="true">Email me</span></a>
    <a href={profile.github}>GitHub</a><a href={profile.linkedin}>LinkedIn</a>
  </div>
</footer>

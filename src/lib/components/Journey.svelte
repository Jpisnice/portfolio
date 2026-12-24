<script lang="ts">import { profile } from '#lib/content.ts';</script>
<section class="pad journey" id="journey">
  <h2 class="display" data-lines>The path so far</h2>
  <div class="timeline">
    <svg viewBox="0 0 4 100" preserveAspectRatio="none" aria-hidden="true"><line x1="2" y1="0" x2="2" y2="100" /></svg>
    <ol>{#each profile.history as [what, when, detail]}<li><h3>{what}</h3><p>{when}</p><p>{detail}</p></li>{/each}</ol>
  </div>
</section>

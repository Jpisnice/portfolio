<script lang="ts">
  import { profile } from '#lib/content.ts';
  const tools = ['TypeScript', 'Rust', 'Python', 'Go', 'Next.js', 'React', 'Node.js', 'Bun', 'Docker', 'MCP', 'LLM fine-tuning'];
</script>
<section class="pad toolkit">
  <h2 class="display" data-lines>Toolkit</h2>
  <div class="tray">{#each tools as t}<span class="chip">{t}</span>{/each}</div>
  <ul>{#each profile.certificates as c}<li>{c}</li>{/each}</ul>
</section>

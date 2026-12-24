<script lang="ts">
  let { id }: { id: string } = $props();
  const lines = ['$ npx @jpisnice/shadcn-ui-mcp-server', '  --framework svelte', '› component source', '› demo', '› blocks', '› metadata'];
  const flow = ['Search', 'Screen for fit', 'Draft', 'You approve', 'Fill the form', 'You press Submit'];
  const regs = ['A', 'F', 'B', 'C', 'D', 'E', 'H', 'L', 'SP', 'PC'];
  const ops = ['ADD', 'ADC', 'SUB', 'SBC', 'INC', 'DEC', 'AND', 'OR', 'XOR', 'CP'];
</script>
<div class="scene" aria-hidden="true">
  {#if id === 'mcp'}
    <div class="term">{#each lines as l}<code class="step">{l}</code>{/each}</div>
  {:else if id === 'job'}
    {#each flow as f}<span class="step pill" class:you={f.startsWith('You')}>{f}</span>{/each}
  {:else if id === 'gb'}
    <div class="grid">{#each regs as r}<span class="step cell">{r}</span>{/each}</div>
    <div class="ops">{#each ops as o}<code class="step">{o}</code>{/each}</div>
  {:else if id === 'sixty'}
    <p class="target">Target 65</p>
    <div class="sum"><b class="step">8</b><i class="step">×</i><b class="step">7</b><i class="step">=</i><b class="step">56</b></div>
    <div class="sum"><b class="step">56</b><i class="step">+</i><b class="step">9</b><i class="step">=</i><b class="step hit">65</b></div>
  {:else}
    <svg viewBox="0 0 300 220">
      <path class="edges" d="M150 30 70 110M150 30 230 110M70 110 30 190M70 110 110 190M230 110 190 190M230 110 270 190" />
      <path class="walk" d="M150 30 70 110 110 190" />
      {#each [[150,30],[70,110],[230,110],[30,190],[110,190],[190,190],[270,190]] as [x, y]}<circle class="step" cx={x} cy={y} r="14" />{/each}
    </svg>
    <p class="target step">intent: deepen</p>
  {/if}
</div>
<style>
  .scene { display: grid; gap: .7rem; justify-items: stretch; font: 800 clamp(1.1rem, 2vw, 1.8rem)/1.2 'Anybody', sans-serif; }
  .term { display: grid; gap: .6rem; padding: 1.5rem; border-radius: 1rem; background: #000; color: #eaff00; }
  code { font: 500 1rem/1.4 ui-monospace, monospace; }
  .pill { border: 2px solid; border-radius: 99px; padding: .5rem 1.2rem; }
  .you { background: #000; border-color: #000; color: #fff; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: .5rem; }
  .cell { background: #000; color: #eaff00; border-radius: .6rem; padding: .6rem 1rem; }
  .ops { display: flex; flex-wrap: wrap; gap: .4rem; }
  .ops code { border: 2px solid; border-radius: .4rem; padding: .1rem .5rem; }
  .sum { display: flex; align-items: center; justify-content: space-between; }
  .sum b { background: #000; color: #fff; border-radius: 1rem; min-width: 2.4em; text-align: center; padding: .6em 0; }
  .sum i { font-style: normal; }
  .sum .hit { background: #2415ff; }
  .target { margin: 0; text-align: center; }
  svg { width: 100%; max-height: 40vh; fill: none; stroke: currentColor; stroke-width: 2; }
  .edges { opacity: .3; }
  .walk { stroke: #ff4a1c; stroke-width: 6; }
  circle { fill: #000; }
</style>
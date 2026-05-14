
<script lang="ts">
  import { swu } from '@sutton-signwriting/font-ttf'
  let {posX, posY, options, word = $bindable(), selectWord = $bindable()} = $props()

  $effect(() => {
    if (word.at(-1) == " ")
      selectWord(options[0].sign)
  })
</script>


<div class="relative top-{posY} left-{posX} flex-col flex-wrap w-fit ">
  {#each options as option}
    <div class="hover:bg-blue-300 p-2 border border-black flex justify-center" onclick={
         (e) => {selectWord(option.sign)}
       }>
      {@html swu.signSvg(option.sign)}
      {option.word}
    </div>
  {/each}
</div>

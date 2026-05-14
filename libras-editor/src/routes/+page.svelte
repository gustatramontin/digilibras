<script lang="ts">
  import sign_dictionary from '$lib/signs.csv?raw'
  import { Trie } from '$lib/trie.ts'
  import { swu } from '@sutton-signwriting/font-ttf'
  import Options from '$lib/options.svelte'
  
  const trie_tree: Trie.Node = Trie.import_signs(sign_dictionary)


  function match(word) {
    if (word === "")
      return ""
    
    const signs = Trie.prefix_search(trie_tree, Trie.normalize(word))

    return signs.sign

  }

  function sign_options(word) {
    if (word === "")
      return ""
    
    const signs = Trie.search_signs(trie_tree, Trie.normalize(word))

    return signs
  }

  function insert_sign(word) {
    content += word
    currentWord = ""
  }
  let content = $state('')
  let currentWord = $state('')
  let topWord = $state('')
  let signsToChoose = $derived(sign_options(currentWord))
  let signs = $derived(content.split(" ").map(match).join(""))
</script>
  
<div class="p-5">
  <header class="flex flex-row items-center">
    {@html swu.signSvg("𝠀񁸑񉛍񉛍񁸓𝠃𝤝𝤧񁲇𝣱𝤈񉛍𝤏𝤈񆸃𝣰𝣥񁸑𝣿𝣥")}
    <div style="flex-col">
      <h1 class="text-5xl">DigiLibras</h1>
      <p class="text-xl">&copy; Gustavo Tramontin Pedro</p>
    </div>
  </header>
  <main class="flex flex-col gap-5">

    <div class="border rounded-md flex text-2xl">
      <pre> &gt; </pre><input bind:value={currentWord} class="grow focus:outline-none">
    </div>
    <div class="border border-black min-h-100 text-2xl">
      <Options posX={0} posY={0} options={signsToChoose} word={currentWord} selectWord={word => {insert_sign(word)}}/>
      Saida SignWriting:
      {#key content}
        {@html swu.columnsSvg(content, {
          width: 500,
          height: 500,
        })}
      {/key}
    </div>
    <div class="font-[SuttonSignWritingOneD] text-2xl"> 
      Saida Unicode: 
        {content}
    </div>

  </main>
</div>

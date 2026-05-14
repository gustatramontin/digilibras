
export namespace Trie {

  type Char = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h' | 'i' | 'j' | 'k' | 'l' | 'm' | 'n' | 'o' | 'p' | 'q' | 'r' | 's' | 't' | 'u' | 'v' | 'w' | 'x' | 'y' | 'z' 

  export type Node = {
    sign: string
    word: string
    keys: {
      [key in Char]?: Node
    }
  }
  export type Entry = {
    sign: string
    word: string
  }

  export function create(): Node {
    const new_node: Node = {
      sign: "",
      word: "",
      keys: {}
    }
    return new_node
  }

  export function normalize(key: string): Char[] {
    return key.toLowerCase().replace(/[^a-z]/g, "").split("") as Char[]
  }

  export function insert(root: Node, key: Char[], sign: string, word: string): void {

    const char: Char = key[0].toLowerCase() as Char
    const key_tail = key.slice(1)

    if (!root.keys[char])
      root.keys[char] = create() 

    if (key_tail.length > 0)
      insert(root.keys[char], key.slice(1), sign, word)
    else {
      root.keys[char].sign = sign
      root.keys[char].word = word
    }

  }

  export function prefix_search(root: Node, key: Char[]): Node {
    const char: Char = key[0]
    const tail = key.slice(1)

    if (!root.keys[char])
      return root

    if (tail.length > 0)
        return prefix_search(root.keys[char], tail)

    return root.keys[char]
  }


  export function search_signs(root: Node, key: Char[]): Entry[] {
    const node = prefix_search(root, key)
    let signs: Entry[] = get_children(node)

    return signs
  }

  export function get_children(root: Node): Entry[] {
    let signs: Entry[] = root.sign ? [{sign: root.sign, word: root.word}] : []

    let key: Char
    for (key in root.keys) {
      signs = [...signs, ...get_children(root.keys[key] as Node)]
    }

    return signs
  }


  export function import_signs(signs: string): Node {
    const root: Node = Trie.create()
    const lines = signs.split("\n")

    for (let line of lines) {
      const [words,sign] = line.split(",")
      if (!words || !sign) continue

      for (let word of words.split("|")) {
        const word_normalized = Trie.normalize(word)
        if (word_normalized.length == 0)
          continue

        Trie.insert(root, word_normalized, sign, word)
      }
    }

    return root

  }

}

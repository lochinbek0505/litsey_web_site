/** O'zbek lotin yozuvini kirillga o'giradi (uz → oz locale uchun). */
const AP = "['ʼ‘’`ʻ]"
const PAIRS: Array<[RegExp, string]> = [
  [new RegExp(`O${AP}`, 'g'), 'Ў'],
  [new RegExp(`o${AP}`, 'g'), 'ў'],
  [new RegExp(`G${AP}`, 'g'), 'Ғ'],
  [new RegExp(`g${AP}`, 'g'), 'ғ'],
  [/SH/g, 'Ш'], [/Sh/g, 'Ш'], [/sh/g, 'ш'],
  [/CH/g, 'Ч'], [/Ch/g, 'Ч'], [/ch/g, 'ч'],
  [/YO/g, 'Ё'], [/Yo/g, 'Ё'], [/yo/g, 'ё'],
  [/YU/g, 'Ю'], [/Yu/g, 'Ю'], [/yu/g, 'ю'],
  [/YA/g, 'Я'], [/Ya/g, 'Я'], [/ya/g, 'я'],
  [/(^|[^A-Za-zʼ'ʻ‘’])YE/g, '$1Е'], [/(^|[^A-Za-zʼ'ʻ‘’])Ye/g, '$1Е'], [/(^|[^A-Za-zʼ'ʻ‘’])ye/g, '$1е'],
  [/(^|[^A-Za-zʼ'ʻ‘’])E/g, '$1Э'], [/(^|[^A-Za-zʼ'ʻ‘’])e/g, '$1э'],
  [/lits/g, 'лиц'], [/Lits/g, 'Лиц'],
  [new RegExp(AP, 'g'), 'ъ'],
]
const SINGLE: Record<string, string> = {
  A: 'А', B: 'Б', C: 'С', D: 'Д', E: 'Е', F: 'Ф', G: 'Г', H: 'Ҳ', I: 'И', J: 'Ж', K: 'К', L: 'Л', M: 'М',
  N: 'Н', O: 'О', P: 'П', Q: 'Қ', R: 'Р', S: 'С', T: 'Т', U: 'У', V: 'В', W: 'В', X: 'Х', Y: 'Й', Z: 'З',
}

export function latinToCyrillic(input: string): string {
  if (!input) return input
  // URL, email va heshteglarni o'zgartirmaymiz
  return input.replace(/(https?:\/\/\S+|\S+@\S+|#\S+|[^\s]+)/g, (tok) => {
    if (/^(https?:\/\/|#)|@/.test(tok)) return tok
    let s = tok
    for (const [re, v] of PAIRS) s = s.replace(re, v)
    return s.replace(/[A-Za-z]/g, (c) => {
      const u = SINGLE[c.toUpperCase()] ?? c
      return c === c.toUpperCase() ? u : u.toLowerCase()
    })
  })
}

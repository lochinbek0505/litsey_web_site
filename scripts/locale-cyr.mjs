// locales/uz-Latn.json → locales/uz-Cyrl.json (o'zbek lotin → kirill). Ishga tushirish: npm run i18n:cyr
import fs from 'node:fs'
const src = JSON.parse(fs.readFileSync('locales/uz-Latn.json','utf8'))
const PROTECT = ['Ctrl+Enter','Telegram','XX XXX-XX-XX','{n}','{i}','{id}','{y}','{q}','{s}','{doc}','{time}','lex.uz','PDF','Ctrl K']
const AP = "['ʼ‘’`ʻ]"
function word(s){
  const map = [
    [new RegExp('O'+AP,'g'),'Ў'],[new RegExp('o'+AP,'g'),'ў'],[new RegExp('G'+AP,'g'),'Ғ'],[new RegExp('g'+AP,'g'),'ғ'],
    [/SH/g,'Ш'],[/Sh/g,'Ш'],[/sh/g,'ш'],[/CH/g,'Ч'],[/Ch/g,'Ч'],[/ch/g,'ч'],
    [/YO/g,'Ё'],[/Yo/g,'Ё'],[/yo/g,'ё'],[/YU/g,'Ю'],[/Yu/g,'Ю'],[/yu/g,'ю'],[/YA/g,'Я'],[/Ya/g,'Я'],[/ya/g,'я'],
    [/(^|[^A-Za-zʼ'ʻ‘’])YE/g,'$1Е'],[/(^|[^A-Za-zʼ'ʻ‘’])Ye/g,'$1Е'],[/(^|[^A-Za-zʼ'ʻ‘’])ye/g,'$1е'],
    [/(^|[^A-Za-zʼ'ʻ‘’])E/g,'$1Э'],[/(^|[^A-Za-zʼ'ʻ‘’])e/g,'$1э'],
    [new RegExp(AP,'g'),'ъ'],
  ]
  for (const [r,v] of map) s = s.replace(r,v)
  const single = {A:'А',B:'Б',D:'Д',E:'Е',F:'Ф',G:'Г',H:'Ҳ',I:'И',J:'Ж',K:'К',L:'Л',M:'М',N:'Н',O:'О',P:'П',Q:'Қ',R:'Р',S:'С',T:'Т',U:'У',V:'В',X:'Х',Y:'Й',Z:'З',C:'С',W:'В'}
  return s.replace(/[A-Za-z]/g, c => { const u = single[c.toUpperCase()]; return c === c.toUpperCase() ? u : u.toLowerCase() })
}
function tr(str){
  let s=str
  // himoyalangan bo'laklar vaqtincha ⟦n⟧ belgisi bilan almashtiriladi
  PROTECT.forEach((p,i)=>{ s = s.split(p).join(`⟦${i}⟧`) })
  s = word(s)
  return s.replace(/⟦(\d+)⟧/g,(_,i)=>PROTECT[+i])
}
const walk = v => typeof v==='string'?tr(v):Array.isArray(v)?v.map(walk):typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,walk(x)])):v
const out = walk(src)
// staff dept keys must stay latin (they are keys) — handled since keys untouched
let json = JSON.stringify(out, null, 2) + '\n'
json = json.replace(/литсей/g, 'лицей').replace(/Литсей/g, 'Лицей').replace(/ЛИТСЕЙ/g, 'ЛИЦЕЙ').replace(/lex\.uzъда очиш/g, 'lex.uz сайтида очиш').replace(/Telegramъда/g, 'Telegram орқали')
fs.writeFileSync('locales/uz-Cyrl.json', json)

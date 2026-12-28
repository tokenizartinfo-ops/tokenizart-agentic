const assert=require('node:assert/strict'),fs=require('node:fs'),p=require('node:path'),test=require('node:test'),crypto=require('node:crypto')
const read=s=>fs.readFileSync(s,'utf8'),json=s=>JSON.parse(read(s))
test('All public learning routes use the active multilingual edition',()=>{
 const a=json('contracts/tokenizart-public-action-guides.v2.json'),v1=json('contracts/tokenizart-public-action-guides.v1.json')
 assert.equal(a.guides.length,109);assert.equal(a.chapters.length,21)
 assert.deepEqual(new Set(a.chapters.flatMap(c=>c.steps)),new Set(a.guides.map(g=>g.id)))
 assert.equal(a.may_execute||a.may_sign||a.account_access,false)
 for(const l of ['es','en','pt']){
 const doc=read(a.languages[l].text)
 for(const g of a.guides){
 const x=g.locales[l];assert.equal(new URL(x.interactive).hash,'#'+l+'/'+g.id);assert.ok(doc.includes(x.interactive));assert.ok(x.pdf.startsWith(a.languages[l].pdf+'#page='));assert.equal(g.state,g.id==='apple'?'preview':'guide_only')
 }}
 for(const f of v1.guides)for(const v of f.visuals){const g=a.guides.find(z=>z.id===v.guide_id);assert.ok(g);assert.equal(v.source_url,g.locales.es.pdf);assert.equal(v.page,Number(new URL(v.source_url).hash.slice(6)))}
 const verified=new Set()
 for(const [lang,prefix] of [['es',''],['en','en/'],['pt','pt-br/']]) {
  const entry='https://www.tokenizart.com/'+prefix+'atelier/manual/'
  assert.equal(a.languages[lang].index,entry)
  verified.add(entry)
  for(const chapter of a.chapters) {
   const url=chapter.links[lang]
   assert.equal(url,entry+'#ch-'+chapter.id)
   verified.add(url)
  }
 }
 assert.equal(verified.size,66)
 for(const k of ['skills','okf','docs','contracts'])for(const file of fs.readdirSync(k,{recursive:true}).filter(f=>/\.(md|json)$/.test(f))){
   const raw=read(p.join(k,file))
   // Retain the legacy path ban after subtracting exactly the 66 checked canonical targets.
   const unchecked=raw.replace(/https:\/\/www\.tokenizart\.com\/(?:en\/|pt-br\/)?atelier\/manual\/[^\s"'<>)]*/g,url=>verified.has(url)?'':url)
   assert.doesNotMatch(unchecked,/Atelier-Manual-del-Usuario|atelier-manual-p[0-9]|\/2024\/04\/Atelier|tokenizart\.com\/(?:en\/|pt-br\/)?atelier\/manual\//i,file)
 }
 for(const x of json('okf/v0.2/manifest.json').files)assert.equal(crypto.createHash('sha256').update(fs.readFileSync('okf/v0.2/'+x.path)).digest('hex'),x.sha256,x.path)
})

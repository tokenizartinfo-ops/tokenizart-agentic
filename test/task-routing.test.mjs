import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {runCli} from '../src/cli.js'

const read=path=>readFileSync(path,'utf8')
const json=path=>JSON.parse(read(path))
const config=json('contracts/task-routing.v1.json')
const publicGuides=json(config.humanLabels)
test('a human locale cannot alter authorization or change another locale’s page',()=>{
  assert.equal(config.technicalLanguage,'en')
  assert.deepEqual([config.execute,config.sign,config.accountAccess],[false,false,false])
  assert.equal(new Set(publicGuides.guides.map(x=>x.id)).size,109)
  const errors=[]
  for(const [lang,{pages,etag}] of Object.entries(config.destinations)){
    assert.match(etag,/^[a-f0-9]{64}$/)
    assert.equal(Object.keys(pages).length,109)
    const text=read(publicGuides.languages[lang].text)
    for(const {id,locales} of publicGuides.guides){
      const {interactive,pdf}=locales[lang]
      const page=pages[id]
      assert.ok(Number.isInteger(page)&&page>0)
      assert.equal(new URL(interactive).hash,'#'+lang+'/'+id)
      const line=text.split('\n').find(row=>row.includes(interactive+')'))
      if(!pdf.endsWith('Atelier-'+lang.toUpperCase()+'.pdf#page='+page)||!line?.includes(pdf+')'))errors.push(lang+'/'+id)
    }
  }
  assert.deepEqual(errors,[])
})
test('bundle manifest is reproducible from ordered source entries',()=>{
 const mf=json('okf/v0.2/manifest.json')
 const entries=mf.files.map(x=>Object.fromEntries(Object.entries(x).sort(([a],[b])=>a<b?-1:a>b?1:0)))
 assert.equal(createHash('sha256').update(JSON.stringify(entries)).digest('hex'),mf.bundle_sha256)
})
test('demo URL aliases work in all languages without a connection',async()=>{
 for(const [alias,key] of Object.entries(config.demoFlowAliases))for(const lang of ['en','es','pt']){
    const result=await runCli(['--profile','staging','--json','demo','open','--flow',alias,'--lang',lang],
      {env:{},clientFactory:async()=>{throw Error('offline only')}})
    assert.equal(result.exitCode,0)
    const {searchParams}=new URL(JSON.parse(result.stdout).data.url)
    assert.equal(searchParams.get('flow'),key)
    assert.equal(searchParams.get('lang'),lang)
 }
})

test('one English instruction owner per task and explicit human-language routing',()=>{
  const d=json('contracts/skill-directory.v1.json')
  assert.equal(d.technicalLanguage,'en')
  assert.equal(d.readOnly,true)
  const ids=Object.values(d.skills).flatMap(s=>s.tasks)
  assert.deepEqual([...ids].sort(),publicGuides.guides.map(x=>x.id).sort())
  assert.equal(Object.keys(d.skills).length,22)
  for(const key of d.sharedByAtelier)assert.ok(Object.hasOwn(d.skills,key))
  for(const [key,entry] of Object.entries(d.skills)){
    const skill=read('skills/'+key+'/SKILL.md')
    assert.ok(skill.includes('name: '+key+'\n'))
    assert.ok(skill.includes(d.entrypoint))
    assert.ok(skill.includes('tools/list'))
    assert.ok(skill.includes('read_atelier_manual')||entry.topic)
    for(const id of entry.tasks)assert.ok(skill.includes('`'+id+'`'),key+' '+id)
    assert.doesNotMatch(skill,/\/2024\/04\/|\bp[aá]gina \d+|#page=\d+|[a-f0-9]{40}\/skills\//i)
  }
})

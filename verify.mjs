import {preview} from 'vite'
import {chromium} from '@playwright/test'
import assert from 'node:assert/strict'
const server=await preview({preview:{port:4187,host:'127.0.0.1',strictPort:true}})
const browser=await chromium.launch({channel:'msedge'})
try{
const p=await browser.newPage({baseURL:'http://127.0.0.1:4187'})
await p.route('https://images.pexels.com/**',r=>r.abort())
await p.goto('/solutions')
const urls=await p.locator('a').evaluateAll(links=>[...new Set(links.filter(a=>a.origin===location.origin).map(a=>a.pathname))])
assert.equal(urls.length,17)
for(const width of [375,320,768,1051,1440]){
await p.setViewportSize({width,height:900})
for(const url of urls){
await p.goto(url)
await p.waitForSelector('h1',{timeout:2500})
if(['/privacy-policy','/terms-and-conditions'].includes(url)){
  assert.equal(await p.locator('.footerPolicies a').count(),2)
  assert(await p.locator('.legalItem').count()>=5)
  assert(await p.locator('.legal h2').evaluateAll(nodes=>nodes.every(node=>node.textContent.trim())))
  await p.click('.legalIndex a:last-child')
  assert(p.url().endsWith('#questions'))
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  continue
}
await p.waitForFunction(()=>document.querySelector('img').naturalWidth>0)
assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth && document.querySelector('img').naturalWidth>0),url+' '+width)
if(url==='/'){
if(width===375 || width===1440){
await p.waitForTimeout(1300)
await p.screenshot({path:width+'.png'})
}
await p.emulateMedia({reducedMotion:'reduce'})
assert.equal(await p.evaluate(()=>getComputedStyle(document.querySelector('.slide h1')).animationName),'none')
await p.emulateMedia({reducedMotion:'no-preference'})
await p.click('[aria-label="Next slide"]')
assert.match(await p.innerText('h1'),/Every machine/)
for(const role of ['Maintenance teams','Plant managers','Shift leaders']){
await p.getByRole('button',{name:role}).click()
await p.waitForFunction(()=>document.querySelector('.teamImage img').naturalWidth>0)
assert.equal(await p.getByRole('button',{name:role}).getAttribute('aria-pressed'),'true')
}
assert.equal(await p.locator('.sceneGrid a').count(),3)
for(const photo of await p.locator('main img').all()) await photo.scrollIntoViewIfNeeded()
await p.waitForFunction(()=>[...document.images].every(img=>img.naturalWidth>0))
assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
if(width===375 || width===1440){
await p.waitForTimeout(850)
await p.screenshot({path:'home-'+width+'.png',fullPage:true})
}
await p.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}))
if(width<=1050)await p.click('.toggle')
await p.click('[aria-label="Toggle solutions"]')
assert.equal(await p.locator('aside a').count(),8)
}
if(url==='/help-center'){
await p.fill('input','midnight')
assert.equal(await p.locator('details').count(),1)
await p.click('summary')
}
if(url==='/blogs'){
const cards=p.locator('.postCard')
assert.equal(await cards.count(),6)
const links=await cards.evaluateAll(nodes=>nodes.map(node=>node.href))
assert.equal(new Set(links).size,6)
if([375,1440].includes(width)){
  for(const [i,link] of links.entries()){
    const title=await cards.nth(i).locator('h2').innerText()
    await cards.nth(i).click()
    await p.waitForURL(link)
    await p.reload()
    assert.equal(await p.innerText('h1'),title)
    assert.equal(await p.locator('.story img').count(),3)
    assert.equal(await p.locator('.storyText p').count(),6)
    assert.equal(await p.locator('.related .postCard').count(),2)
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    await p.locator('.contents a').last().click()
    await p.waitForFunction(()=>[...document.querySelectorAll('.story img')].every(img=>img.naturalWidth>0))
    await p.locator('.storyText a').click()
    await p.waitForURL('**/blogs')
  }
}
}
if(!['/blogs','/help-center','/gallery','/solutions/roi-calculator'].includes(url)){
assert.equal(await p.locator('section.soft').count(),1)
}
if(url==='/gallery'){
assert.equal(await p.locator('.gallery').count(),8)
await p.locator('.gallery').first().click()
await p.waitForSelector('dialog[open]')
}
if(url.endsWith('calculator')){
await p.locator('input').first().fill('5')
assert.match(await p.innerText('h2'),/20.0%/)
await p.click('main button.primary')
assert.match(await p.innerText('h2'),/140.0%/)
}
}
console.log(width,'passed')
}
}finally{await browser.close();server.httpServer.close()}











import {preview} from 'vite'
import {chromium} from '@playwright/test'
import assert from 'node:assert/strict'
const server=await preview({preview:{port:4187,host:'127.0.0.1',strictPort:true}})
const browser=await chromium.launch({channel:'msedge'})
try{
const p=await browser.newPage({baseURL:'http://127.0.0.1:4187'})
await p.route('https://**',r=>r.abort())
await p.goto('/missing-page')
assert.equal(await p.innerText('h1'),'Page not found')
await p.goto('/sitemap')
const urls=await p.locator('a').evaluateAll(links=>[...new Set(links.filter(a=>a.origin===location.origin).map(a=>a.pathname))])
assert.equal(urls.length,25)
for(const width of [375,320,768,1051,1440]){
await p.setViewportSize({width,height:900})
for(const url of urls){
await p.goto(url,{waitUntil:'domcontentloaded'})
await p.waitForSelector('h1',{timeout:2500})
if(url!=='/gallery'&&!url.startsWith('/blogs/'))assert.equal(await p.locator('.readingBlock').count(),1,url)
assert(!/couldn’t display|Page not found/.test(await p.innerText('h1')),url)
assert(await p.evaluate(()=>[...document.querySelectorAll('a')].every(a=>a.origin!==location.origin || a.pathname!==location.pathname || !a.hash || document.getElementById(a.hash.slice(1)))),url)
if(['/privacy-policy','/terms-and-conditions'].includes(url)){
  assert.equal(await p.locator('.footerPolicies a').count(),2)
  assert(await p.locator('.legalItem').count()>=5)
  assert(await p.locator('.legal h2').evaluateAll(nodes=>nodes.every(node=>node.textContent.trim())))
  await p.click('.legalIndex a:last-child')
  assert(p.url().endsWith('#questions'))
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  continue
}
if(!url.endsWith('calculator')) await p.waitForFunction(()=>document.querySelector('img').naturalWidth>0)
assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),url+' '+width)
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
await p.click('[aria-controls="panel-Solutions"]')
assert.equal(await p.locator('#panel-Solutions section a').count(),8)
await p.keyboard.press('Escape')
await p.click('[aria-controls="panel-Resources"]')
assert.equal(await p.locator('#panel-Resources section a').count(),5)
await p.keyboard.press('Escape')
}
if(url==='/getting-started'){
  await p.locator('.pilotTask input').first().check()
  assert.match(await p.innerText('main'),/1 of 5 complete/)
  await p.getByText('Reset checklist').click()
  assert.match(await p.innerText('main'),/0 of 5 complete/)
}
if(url==='/sitemap'){
  await p.fill('main input','privacy')
  assert.equal(await p.locator('.directoryLink').count(),1)
}
if(url==='/help-center'){
await p.fill('input','midnight')
assert.equal(await p.locator('details').count(),1)
await p.click('summary')
}
if(url==='/blogs'){
const cards=p.locator('.postCard')
assert.equal(await cards.count(),6)
await p.fill('main input','fixture')
assert(await cards.count()>0 && await cards.count()<6)
await p.fill('main input','')
const links=await cards.evaluateAll(nodes=>nodes.map(node=>node.href))
assert.equal(new Set(links).size,6)
if([375,1440].includes(width)){
  for(const [i,link] of links.entries()){
    const title=await cards.nth(i).locator('h2').innerText()
    await cards.nth(i).click()
    await p.waitForURL(link)
    await p.reload()
    assert.equal(await p.innerText('h1'),title)
    assert.equal(await p.locator('.story img').count(),5)
    assert.equal(await p.locator('.storyText > div:not(#checklist) > p').count(),10)
    assert.equal(await p.locator('.related .postCard').count(),2)
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    for(const photo of await p.locator('.story img').all())await photo.scrollIntoViewIfNeeded()
    await p.locator('.contents a').last().click()
    await p.waitForFunction(()=>[...document.querySelectorAll('.story img')].every(img=>img.naturalWidth>0))
    await p.locator('.storyText a').click()
    await p.waitForURL('**/blogs')
  }
}
}
if(!url.startsWith('/blogs/') && !['/sitemap','/getting-started','/blogs','/help-center','/gallery','/solutions/roi-calculator'].includes(url)){
assert.equal(await p.locator('section.soft').count(),1)
}
if(url==='/gallery'){
assert.equal(await p.locator('.gallery').count(),18)
await p.locator('.gallery').first().click()
await p.waitForSelector('dialog[open]')
assert((await p.innerText('.observation')).length>80)
await p.keyboard.press('ArrowRight')
assert.match(await p.innerText('.photoControls'),/2 \/ 18/)
await p.keyboard.press('Escape')
}
if(url.endsWith('calculator')){
await p.locator('input').first().fill('5')
assert.match(await p.innerText('.roiValue'),/20.0%/)
await p.locator('#estimate-0').fill('0')
assert.equal(await p.innerText('.roiValue'),'-100.0%')
await p.locator('#estimate-2').fill('0')
assert.equal(await p.innerText('.roiValue'),'—')
await p.click('.resetEstimate')
assert.match(await p.innerText('.roiValue'),/140.0%/)
}
}
console.log(width,'passed')
}
}finally{await browser.close();server.httpServer.close()}












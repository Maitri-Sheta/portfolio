const {chromium}=require('playwright')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
const p=await b.newPage({reducedMotion:'reduce',hasTouch:true,deviceScaleFactor:.65})
p.on('console',m=>{if(m.type()==='error')console.log(m.text())})
p.on('pageerror',console.error)
await p.route('http://127.0.0.1:5173/**',route=>route.fulfill({path:'dist'+(new URL(route.request().url()).pathname==='/'?'/index.html':new URL(route.request().url()).pathname)}))
await p.context().route('https://drive.google.com/**',r=>r.fulfill({contentType:'text/html',body:'<html></html>'}))
p.setDefaultTimeout(5000)
for(const width of [1440,1024,768,390,320]){
await p.setViewportSize({width,height:900})
await p.goto('http://127.0.0.1:5173/')
await p.locator('h1').waitFor()
console.log(width,await p.evaluate(()=>[document.body.scrollWidth,document.querySelectorAll('.tags span').length,...Array.from(document.querySelectorAll('article,.hero,section')).filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.className)]))
await p.screenshot({path:'work/'+width+'.png'})
if(width<=950)await p.click('.menu')
await p.click('nav a[href="#projects"]')
await p.locator('summary').first().click()
await p.locator('details[open]').waitFor()
if(width===1440)await p.screenshot({path:'work/projects.png'})
await p.click('header button')
const assert=require('node:assert/strict')
assert.equal(await p.locator('.skills article').count(),6)
assert.deepEqual(await p.locator('.skills article').last().locator('span').allTextContents(),['AWS','Google Cloud','Docker','Git','GitHub'])
assert.doesNotMatch(await p.locator('.skills').innerText(),/Data Processing|Pandas|NumPy|Linux/)
assert.equal(await p.evaluate(()=>document.body.scrollWidth),width)
const resume=p.getByRole('link',{name:'Download Resume'})
assert.equal(await resume.getAttribute('download'),null)
const [popup]=await Promise.all([p.waitForEvent('popup'),width<=390?resume.tap():resume.click()])
await popup.waitForLoadState()
assert.equal(popup.url(),'https://drive.google.com/file/d/1Fq_jynr0OQd4-JEJjQrSZJdVeDWn2HsH/view?usp=sharing')
await popup.close()
console.log(await p.evaluate(()=>[...document.querySelectorAll('a')].every(a=>a.hash?!!document.querySelector(a.hash):!a.href.startsWith('https')||a.target==='_blank')))
}
}finally{await b.close()}
})()




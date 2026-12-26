const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const c=require('../config');const content=require('../content');
const read=f=>fs.readFileSync(path.join(__dirname,'../site',f),'utf8');
test('generated pages, language SEO and enrolment content',()=>{
 cp.execFileSync(process.execPath,['build.js'],{cwd:path.join(__dirname,'..')});
 for(const [lang,route] of [['en',''],['mr','mr/'],['hi','hi/']]){
  const html=read(route+'index.html');
  assert.ok(html.includes('<html lang="'+lang+'">'));
  assert.ok(html.includes('<title>'+c.brand+' | '+content[lang].title+'</title>'));
  assert.ok(html.includes(c.siteUrl+'/'+route+'"'));
  assert.ok(html.includes('name="description"'));
  assert.equal((html.match(/href="https:\/\/wa\.me\//g)||[]).length,1);
  assert.equal((html.match(/href="tel:/g)||[]).length,1);
  assert.equal((html.match(/href="mailto:/g)||[]).length,1);
  assert.equal((html.match(/<details>/g)||[]).length,5);
  assert.equal((html.match(/<li><h3>/g)||[]).length,5);
  assert.equal((html.match(/class="tile"/g)||[]).length,13);
  for(const id of ['name','problem','area','day','time']) assert.ok(html.includes('id="'+id+'"'));
  assert.ok(html.includes(content[lang].bio));
  assert.ok(!/Dr\. Mrunal PhysioHealth|Mon-Fri|review count|★★★★★/.test(html));
 }
 assert.ok(read('index.html').includes(c.googleVerification));
 assert.equal((read('sitemap.xml').match(/<loc>/g)||[]).length,3);
 assert.ok(read('robots.txt').includes(c.siteUrl+'/sitemap.xml'));
 assert.ok(fs.existsSync(path.join(__dirname,'../site/logo.png')));
});
test('enquiry sends encoded fields to the correct WhatsApp number, not a server',()=>{
 const vm=require('node:vm');
 let listener,redirect;
 const fields=Object.fromEntries(['name','problem','area','day','time'].map((k,i)=>[k,{value:['Test Visitor','Knee & back','Pune','2027-01-01','14:30'][i],setCustomValidity(){},addEventListener(){}}]));
 const form={elements:fields,dataset:{phone:c.phone,hello:'Hello'},hidden:true,addEventListener(type,fn){if(type==='submit')listener=fn},reportValidity:()=>true,querySelector:selector=>({textContent:selector.match(/"(.+)"/)[1]})};
 const ctx={document:{querySelector:()=>form},window:{location:{assign:url=>redirect=url}},URL,Intl,Date,Object};
 vm.runInNewContext(read('script.js'),ctx);
 assert.equal(form.hidden,false);
 assert.ok(fields.day.min);
 listener({preventDefault(){}});
 const url=new URL(redirect);assert.equal(url.origin,'https://wa.me');assert.equal(url.pathname,'/'+c.phone);
 for(const field of Object.values(fields)) assert.ok(url.searchParams.get('text').includes(field.value));
 form.reportValidity=()=>false;redirect=undefined;listener({preventDefault(){}});assert.equal(redirect,undefined);
});

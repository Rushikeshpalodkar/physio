'use strict';
const fs = require('node:fs');
const path = require('node:path');
const config = require('./config');
const content = require('./content');
const dest = path.join(__dirname,'site');
const routes = {en:'/',mr:'/mr/',hi:'/hi/'};
const privacy = {en:'/privacy.html',mr:'/privacy-mr.html',hi:'/privacy-hi.html'};
const esc = x => String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const icon = '<img src="/logo.svg" width="44" height="44" alt="">';
const brand = '<a class="brand" href="#home">'+icon+'<span>'+esc(config.brand)+'</span></a>';
const languages = lang => '<nav class="languages" aria-label="Language">'+Object.keys(routes).map(l=>'<a href="'+routes[l]+'" lang="'+l+'" hreflang="'+l+'"'+(l===lang?' aria-current="page"':'')+'>'+({en:'EN',mr:'मराठी',hi:'हिन्दी'}[l])+'</a>').join('')+'</nav>';
const contactLinks = c => '<div class="contact-actions"><a class="action wa" href="https://wa.me/'+config.phone+'">'+esc(c.wa)+'</a><a class="action call" href="tel:+'+config.phone+'">'+esc(c.call)+' <span>'+esc(config.phoneDisplay)+'</span></a></div>';
const cards = items => '<div class="cards">'+items.map(([title,desc],i)=>'<article class="tile"><span class="number">'+String(i+1).padStart(2,'0')+'</span><h3>'+esc(title)+'</h3><p>'+esc(desc)+'</p></article>').join('')+'</div>';
const section = (id,title,body) => '<section id="'+id+'" class="section"><div class="wrap"><h2>'+esc(title)+'</h2>'+body+'</div></section>';
const keys=['name','problem','area','day','time'];
const limits=[80,160,100,0,0];
const field=(label,i)=>'<label for="'+keys[i]+'">'+esc(label)+'</label>'+(i===1?'<textarea id="problem" name="problem" maxlength="160" rows="3"></textarea>':'<input id="'+keys[i]+'" name="'+keys[i]+'" type="'+(['text','text','text','date','time'][i])+'" '+(limits[i]?'maxlength="'+limits[i]+'"':'')+' required'+(i===0?' autocomplete="name"':'')+'>');
const head=(lang,title,desc,homepage=false)=>{
 const route=routes[lang],url=config.siteUrl;
 const schema={'@context':'https://schema.org','@graph':[{'@type':'Organization','@id':url+'/#organization',name:config.brand,url:url+'/',telephone:'+'+config.phone,email:config.email,logo:url+'/logo.png'},{'@type':'WebSite','@id':url+'/#website',name:config.brand,url:url+'/',inLanguage:['en','mr','hi'],publisher:{'@id':url+'/#organization'}}]};
 return '<!doctype html>\n<html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title><meta name="description" content="'+esc(desc)+'"><link rel="icon" href="/logo.svg" type="image/svg+xml"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/fonts/fonts.css">'+(homepage?'<meta property="og:type" content="website"><meta property="og:site_name" content="'+esc(config.brand)+'"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(desc)+'"><meta property="og:url" content="'+esc(url+route)+'"><link rel="canonical" href="'+esc(url+route)+'">'+Object.keys(routes).map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+esc(url+routes[l])+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+esc(url+'/')+'">'+(lang==='en'?'<meta name="google-site-verification" content="'+esc(config.googleVerification)+'"><script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,'\\u003c')+'</script>':''):'')+'</head>';
};
for(const [lang,c] of Object.entries(content)){
 const ids=['services','help','how','about','faq','contact'];
 const nav='<nav class="main-nav" aria-label="Main">'+c.nav.map((v,i)=>'<a href="#'+ids[i]+'">'+esc(v)+'</a>').join('')+'</nav>';
 const form='<div class="form-panel"><h3>'+esc(c.contact)+'</h3><p>'+esc(c.formIntro)+'</p><form id="contactForm" data-hello="'+esc(c.hello)+'" data-phone="'+config.phone+'" hidden>'+c.fields.map((l,i)=>'<div class="field">'+field(l,i)+'</div>').join('')+'<p class="note">'+esc(c.note)+'</p><button class="action wa" type="submit">'+esc(c.submit)+'</button></form><noscript><p>'+esc(c.fallback)+'</p></noscript></div>';
 const html=head(lang,config.brand+' | '+c.title,c.description,true)+'<body><header id="home" class="header"><div class="wrap header-inner">'+brand+languages(lang)+contactLinks(c)+'</div><div class="wrap">'+nav+'</div></header><main><section class="hero"><div class="wrap hero-inner"><div><p class="eyebrow">PUNE · MAHARASHTRA</p><h1>'+esc(c.headline)+'</h1><p class="tagline">'+esc(c.tagline)+'</p><p class="intro">'+esc(c.intro)+'</p><a class="action primary" href="#contact">'+esc(c.contact)+'</a><p class="local-line" lang="mr">पुणे आणि महाराष्ट्रात फिजिओथेरपी. घरी किंवा ऑनलाइन. WhatsApp वर संपर्क करा.</p></div><div class="hero-art" aria-hidden="true"><svg viewBox="0 0 400 360" fill="none"><circle cx="200" cy="180" r="145" fill="#d9f4f2"/><circle cx="200" cy="180" r="115" stroke="#91cbc4" stroke-width="2"/><circle cx="216" cy="85" r="27" fill="#efae7c"/><path d="M135 133Q204 153 241 119L309 95M195 147L178 226 103 290M178 226L255 277 307 274" stroke="#176c69" stroke-width="25" stroke-linecap="round" stroke-linejoin="round"/><path d="M91 316H324" stroke="#91cbc4" stroke-width="3" stroke-linecap="round"/></svg></div></div></section>'+
 section('services',c.services,cards(c.serviceItems)+'<p class="wellness">'+esc(c.wellness)+'</p>')+
 section('help',c.help,cards(c.helpItems))+
 section('how',c.how,'<ol class="steps">'+c.steps.map(([t,d])=>'<li><h3>'+esc(t)+'</h3><p>'+esc(d)+'</p></li>').join('')+'</ol>')+
 section('about',c.about,'<div class="bio"><img src="/logo.svg" width="96" height="96" alt="" loading="lazy"><p>'+esc(c.bio)+'</p></div>')+
 section('faq',c.faq,'<div class="faq">'+c.faqs.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('')+'</div>')+
 section('contact',c.contact,'<div class="contact-grid"><div class="contact-info"><p class="place">Pune</p><p>'+esc(c.fee)+'</p><p>'+esc(c.hours)+'</p><a class="email" href="mailto:'+esc(config.email)+'">'+esc(config.email)+'</a><p><a href="'+privacy[lang]+'">'+esc(c.privacy)+'</a></p></div>'+form+'</div>')+
 '</main><footer><div class="wrap footer-inner">'+brand+'<p>© '+esc(config.brand)+'</p><a href="'+privacy[lang]+'">'+esc(c.privacy)+'</a></div></footer><script src="/script.js" defer></script></body></html>\n';
 const file=path.join(dest,routes[lang].slice(1),'index.html');fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,html);
 fs.writeFileSync(path.join(dest,privacy[lang].slice(1)),head(lang,c.privacy+' | '+config.brand,c.privacy)+'<body><main class="wrap privacy-page"><a href="'+routes[lang]+'">'+esc(config.brand)+'</a><h1>'+esc(c.privacy)+'</h1>'+c.policy.map(p=>'<p>'+esc(p)+'</p>').join('')+'<a href="'+routes[lang]+'">'+esc(config.brand)+'</a></main></body></html>');
}
fs.writeFileSync(path.join(dest,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+Object.values(routes).map(r=>'  <url><loc>'+esc(config.siteUrl+r)+'</loc></url>').join('\n')+'\n</urlset>\n');
fs.writeFileSync(path.join(dest,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+config.siteUrl+'/sitemap.xml\n');
console.log('Built all three static pages.');
fs.writeFileSync(path.join(dest,'404.html'),head('en','Page not found | '+config.brand,'Page not found').replace('</head>','<meta name="robots" content="noindex"></head>')+'<body><main class="wrap privacy-page"><h1>Page not found</h1><p><a href="/">Return to '+esc(config.brand)+'</a></p>'+languages('en')+'</main></body></html>');

'use strict';
// Local preview only. Not required on Cloudflare.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'site'),port=Number(process.env.PORT)||3000;
const headers=Object.fromEntries(fs.readFileSync(path.join(root,'_headers'),'utf8').split(/\r?\n/).filter(l=>/^  [\w-]+:/.test(l)).map(l=>{const i=l.indexOf(':');return [l.slice(2,i),l.slice(i+1).trim()]}));
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.woff2':'font/woff2','.png':'image/png','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8','.xml':'application/xml; charset=utf-8'};
http.createServer((req,res)=>{
 let file,status=200;
 try{
  const route=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  if(route.split('/').some(p=>p.startsWith('.')||p.startsWith('_')))throw Error();
  file=path.resolve(root,'.'+route);if(file!==root&&!file.startsWith(root+path.sep))throw Error();
  if(fs.existsSync(file)&&fs.statSync(file).isDirectory()){
   if(!route.endsWith('/')){res.writeHead(301,{Location:route+'/'});res.end();return}
   file=path.join(file,'index.html');
  }
  if(!fs.existsSync(file)&&fs.existsSync(file+'.html'))file+='.html';
  if(!fs.statSync(file).isFile()||!mime[path.extname(file)])throw Error();
 }catch{status=404;file=path.join(root,'404.html')}
 res.writeHead(status,{...headers,'Content-Type':mime[path.extname(file)]});if(req.method==='HEAD')return res.end();fs.createReadStream(file).pipe(res);
}).listen(port,'127.0.0.1',()=>console.log('Local preview: http://localhost:'+port));

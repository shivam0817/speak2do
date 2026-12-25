import {readFileSync} from 'node:fs'
export function assets(req,res){
  const types={'/':'text/html','/style.css':'text/css','/bundle.js':'text/javascript'}
  if (!Object.hasOwn(types,req.url)) return false
  res.writeHead(200,{'Content-Type':types[req.url]+'; charset=utf-8'})
  res.end(readFileSync(req.url==='/'?'index.html':req.url.slice(1)))
  return true
}
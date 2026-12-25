import {createServer} from 'node:http'
import {assets} from './static.mjs'
createServer((req,res)=>{if(!assets(req,res))res.writeHead(404).end()}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'))
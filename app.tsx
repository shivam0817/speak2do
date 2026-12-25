import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {command} from './commands.mjs'
type Task={id:number,title:string,done:boolean}
function load():Task[]{try{return JSON.parse(localStorage.getItem('tasks-v1')||'[]')}catch{return []}}
function App(){
 const [tasks,set]=useState<Task[]>(load),[text,type]=useState(''),[query,search]=useState('')
 const [msg,say]=useState(''),[busy,listen]=useState(false)
 function run(input:string){
  try{
   const next=command(tasks,input)
   localStorage.setItem('tasks-v1',JSON.stringify(next))
   set(next);type('');say('Saved on this device.')
  }catch(e){say(String(e))}
 }
 function voice(){
  const w=window as any, Speech=w.SpeechRecognition||w.webkitSpeechRecognition
  if(!Speech){say('Speech recognition unavailable. Type a command instead.');return}
  try{
   const mic=new Speech();mic.lang='en-IN'
   mic.onresult=(e:any)=>{type(e.results[0][0].transcript);say('Review what was heard, then choose Apply.')}
   mic.onerror=()=>say('Could not hear a command. Check permissions or type instead.')
   mic.onend=()=>listen(false)
   mic.start();listen(true);say('Listening…')
  }catch{listen(false);say('Microphone unavailable. Try typing.')}
 }
 return <><header><div><small>Personal workspace</small><h1>Speak2Do</h1></div><mark>{tasks.filter(t=>!t.done).length} open</mark></header>
 <p>Say “add buy groceries”, “complete 1”, “reopen 1” or “delete 1”. Review before applying.</p>
 <form onSubmit={e=>{e.preventDefault();run(text)}}><button type="button" disabled={busy} onClick={voice}>{busy?'Listening…':'Use voice'}</button>
 <input aria-label="Command" value={text} onChange={e=>type(e.target.value)} placeholder="Add a task…"/><button disabled={busy||!text.trim()}>Apply</button></form>
 <p role="status">{msg}</p><nav><input type="search" placeholder="Find a task" aria-label="Find a task" onChange={e=>search(e.target.value)}/></nav>
 {tasks.length===0&&<section>Your first task will appear here.</section>}
 {tasks.filter(t=>t.title.toLowerCase().includes(query.toLowerCase())).map(t=><article key={t.id}><div><small>#{t.id} · {t.done?'Done':'Open'}</small><strong>{t.done?<s>{t.title}</s>:t.title}</strong></div>
 <button onClick={()=>run((t.done?'reopen ':'complete ')+t.id)}>{t.done?'Reopen':'Complete'}</button><button className="secondary" onClick={()=>run('delete '+t.id)}>Delete</button></article>)}</>
}
createRoot(document.getElementById('root')!).render(<App/>)
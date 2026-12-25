export function command(tasks, input) {
  const text=input.trim().replace(/[.!?]+$/,'').trim()
  const add=/^(?:add|create)\s+(.+)$/i.exec(text)
  if(add && add[1].length<=160){
    const id=Math.max(0,...tasks.map(t=>t.id))+1
    return [...tasks,{id,title:add[1],done:false}]
  }
  const match=/^(complete|reopen|delete)\s+(?:task\s+)?(\d+|one|two|three|four|five)$/i.exec(text)
  if(!match)throw Error('Try “add read chapter one” or “complete task 1”. Use up to 160 characters.')
  const n=match[2].toLowerCase()
  const id=Number(n)||['','one','two','three','four','five'].indexOf(n)
  if(!tasks.some(t=>t.id===id))throw Error('That task number does not exist.')
  if(match[1].toLowerCase()==='delete')return tasks.filter(t=>t.id!==id)
  return tasks.map(t=>t.id===id?{...t,done:match[1].toLowerCase()==='complete'}:t)
}
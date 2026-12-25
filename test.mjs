import test from 'node:test'
import assert from 'node:assert/strict'
import {command} from './commands.mjs'
test('voice command lifecycle',()=>{
 const a=command([],'Add buy groceries.')
 assert.equal(a[0].title,'buy groceries')
 const b=command(a,'Complete task one.')
 assert.equal(b[0].done,true)
 assert.deepEqual(command(b,'reopen 1'),a)
 assert.deepEqual(command(a,'delete 1'),[])
})
test('reject unclear or unknown commands',()=>{
 for(const s of ['','add','complete','delete 9','add '+'x'.repeat(161)])assert.throws(()=>command([],s))
})
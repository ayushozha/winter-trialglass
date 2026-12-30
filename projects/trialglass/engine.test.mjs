import test from 'node:test'
import assert from 'node:assert/strict'
import * as model from './engine.mjs'
test('noise widens the interval without moving the estimate',()=>{
 const a=model.forecast([[1,1]],1,1),b=model.forecast([[1,1]],1,4)
 assert.equal(a.mu,b.mu);assert.ok(b.values[0]<a.values[0]);assert.equal(a.values[3],a.mu)
})
test('precise studies dominate',()=>assert.ok(model.forecast([[1,.1],[-7,4]],0,1).mu>.99))
test('rejects missing errors',()=>{for(const t of ['','1,','1,-2','x,3'])assert.throws(()=>model.parse(t))})

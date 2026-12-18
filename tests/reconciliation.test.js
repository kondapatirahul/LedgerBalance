import test from 'node:test'
import assert from 'node:assert/strict'
import {parseCsv} from '../src/features/reconciliation/parseCsv.js'
import {importStatement} from '../src/features/reconciliation/statementImport.js'
import {reconcileStatement} from '../src/features/reconciliation/reconcile.js'
import {reconciliationCsv} from '../src/features/reconciliation/reconciliationCsv.js'

test('CSV supports escaped quotes, line breaks and BOM',()=>{
  assert.deepEqual(parseCsv('\uFEFFa,b\r\n"one,two","a""b"\r\n"x\ny",z'),[['a','b'],['one,two','a"b'],['x\ny','z']])
  assert.throws(()=>parseCsv('"unclosed'))
  assert.throws(()=>parseCsv('"value"x'))
})
test('statement validates signed amounts and unique references',()=>{
  assert.deepEqual(importStatement('date,amount,reference\n2026-01-01,-2.15,R1'),[{id:'R1',date:'2026-01-01',delta:-215}])
  for(const row of ['2026-02-30,1,A','2026-01-01,0,A','2026-01-01,1.111,A','2026-01-01,1,A\n2026-01-02,2,A']) {
    assert.throws(()=>importStatement('date,amount,reference\n'+row))
  }
})
const entry=(id,delta,date='2026-01-01',accountId='a')=>({id,delta,at:date,accountId})
const record=(id,delta,date='2026-01-01')=>({id,delta,date})
test('reconciliation matches only selected account and date range',()=>{
  const result=reconcileStatement([entry('a',100),entry('other',100,'2026-01-01','b'),entry('past',200,'2025-12-31')],[record('r',100)],'a')
  assert.equal(result.complete,true)
  assert.equal(result.matched.length,1)
  assert.equal(result.difference,0)
})
test('duplicate dates and amounts are ambiguous rather than arbitrarily matched',()=>{
  const result=reconcileStatement([entry('a',100),entry('b',100)],[record('r',100)],'a')
  assert.equal(result.complete,false)
  assert.equal(result.ambiguous.length,1)
  assert.equal(result.matched.length,0)
})
test('unmatched records retain signed difference and safe CSV references',()=>{
  const result=reconcileStatement([entry('a',-100)],[record('=unsafe',200)],'a')
  assert.equal(result.difference,300)
  assert.equal(result.missingStatement.length,1)
  assert.equal(result.missingLocal.length,1)
  assert.ok(reconciliationCsv(result).includes("'=unsafe"))
})

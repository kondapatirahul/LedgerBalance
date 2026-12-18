import test from 'node:test'
import assert from 'node:assert/strict'
import { readdir } from 'node:fs/promises'
import { emptyLedger, createAccount, accountBalance } from '../src/features/ledger/accounts.js'
import { postMovement } from '../src/features/ledger/postings.js'
import { validateLedger } from '../src/features/ledger/validation.js'
import { encodeBackup, decodeBackup } from '../src/features/ledger/backup.js'
import { buildStatement } from '../src/features/ledger/statements.js'
import { filterEntries } from '../src/features/ledger/entryFilters.js'
import { monthlyFlow } from '../src/features/ledger/monthlyFlow.js'
import { summarizeLedger } from '../src/features/ledger/overview.js'
import { importStatement } from '../src/features/reconciliation/statementImport.js'
import { reconcileStatement } from '../src/features/reconciliation/reconcile.js'

const folder = new URL('./fixtures/', import.meta.url)
const files = (await readdir(folder)).filter(name => /^ledger-regression-\d+\.js$/.test(name)).sort()
assert.ok(files.length > 0, 'Regression fixtures are required')

function decimal(paise) {
  const negative = paise < 0
  const absolute = Math.abs(paise)
  return (negative ? '-' : '') + Math.floor(absolute / 100) + '.' + String(absolute % 100).padStart(2,'0')
}

for (const file of files) {
  const { default: cases } = await import(new URL(file, folder))
  for (const fixture of cases) {
    test(fixture.id, () => {
      let state = emptyLedger()
      const created = fixture.operations[0][4] + 'T00:00:00Z'
      for (const id of ['a','b','c']) {
        state = createAccount(state, { name: id, type:'bank' }, id, created)
      }
      for (const [index, [kind, accountId, targetId, amount, date]] of fixture.operations.entries()) {
        const previous = state
        state = postMovement(state, { kind, accountId, targetId, amount }, 'm'+index, date+'T12:00:00Z')
        assert.equal(state.events.length, previous.events.length+1)
        assert.equal(previous.entries.length + (kind==='transfer'?2:1), state.entries.length)
      }
      assert.deepEqual(Object.fromEntries(['a','b','c'].map(id=>[id,accountBalance(state,id)])), fixture.balances)
      assert.deepEqual(summarizeLedger(state),{
        balance: Object.values(fixture.balances).reduce((a,b)=>a+b,0),
        deposits:fixture.inflow, withdrawals:fixture.outflow, accounts:3
      })
      assert.equal(validateLedger(state),state)
      assert.deepEqual(decodeBackup(encodeBackup(state)),state)
      const statement = buildStatement(state,fixture.account,fixture.from,fixture.to)
      assert.equal(statement.opening,fixture.opening)
      assert.equal(statement.closing,fixture.closing)
      assert.deepEqual(statement.rows.map(row=>row.id),fixture.statementIds)
      const filtered = filterEntries(state.entries,state.accounts,{min:decimal(fixture.minPaise),max:decimal(fixture.maxPaise)})
      assert.deepEqual(filtered.map(row=>row.id),fixture.matchingIds)
      assert.deepEqual(monthlyFlow(state.entries).map(m=>[m.month,m.inflow,m.outflow,m.net]),fixture.monthly)
      const csv = ['date,amount,reference',...fixture.imported.map(([id,date,delta])=>[date,decimal(delta),id].join(','))].join('\n')
      const result = reconcileStatement(state.entries,importStatement(csv),'a')
      assert.deepEqual([result.matched.length,result.ambiguous.length,result.missingLocal.length,result.missingStatement.length,result.difference],fixture.reconciliation)
    })
  }
}

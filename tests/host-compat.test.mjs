import assert from 'node:assert/strict'
import test from 'node:test'
import { inject } from '../src/index.js'

test('DSH 0.4 can satisfy the host timer dependency', () => {
  const availableServices = new Set(['agents', 'webServer', 'std:timer', 'commands', 'goals'])
  assert.deepEqual(inject.filter(key => !availableServices.has(key)), [])
  assert.ok(inject.includes('std:timer'), 'declare the timer service before using it')
})

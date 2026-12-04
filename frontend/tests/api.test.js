import test from 'node:test';import assert from 'node:assert/strict';
// Contract smoke test: the API client exports all expected employee operations.
test('frontend API module exposes CRUD methods',async()=>{const {api}=await import('../src/js/api.js');for(const method of ['employees','createEmployee','updateEmployee','deleteEmployee','login','register'])assert.equal(typeof api[method],'function')});

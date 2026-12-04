import test from 'node:test';import assert from 'node:assert/strict';import {validateRegistration} from '../src/validators/employee.validator.js';
test('registration requires valid name, email and password',()=>assert.deepEqual(validateRegistration({name:'Mina Das',email:'mina@example.com',password:'strong-pass-1'}),[]));
test('registration rejects weak password',()=>assert.ok(validateRegistration({name:'Mina Das',email:'mina@example.com',password:'123'}).length));

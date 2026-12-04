import test from 'node:test';import assert from 'node:assert/strict';import {validateEmployee,validateCredentials} from '../src/js/validation.js';
test('valid employee passes validation',()=>assert.deepEqual(validateEmployee({name:'Asha Rao',email:'asha@example.com',department:'Engineering'}),[]));
test('invalid employee reports required fields',()=>assert.equal(validateEmployee({name:'A',email:'bad',department:''}).length,3));
test('password requires at least eight characters',()=>assert.ok(validateCredentials({email:'a@b.com',password:'short'}).length));

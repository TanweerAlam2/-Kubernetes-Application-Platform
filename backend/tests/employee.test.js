import test from 'node:test';import assert from 'node:assert/strict';import {validateEmployee} from '../src/validators/employee.validator.js';
test('employee payload is valid',()=>assert.deepEqual(validateEmployee({name:'Ravi Kumar',email:'ravi@example.com',department:'IT',job_title:'Engineer'}),[]));
test('employee payload rejects invalid email',()=>assert.ok(validateEmployee({name:'Ravi Kumar',email:'bad',department:'IT'}).length));
test('partial update validates supplied fields',()=>assert.deepEqual(validateEmployee({job_title:'Lead'},{partial:true}),[]));

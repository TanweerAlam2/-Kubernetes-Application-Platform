import test from 'node:test';import assert from 'node:assert/strict';import app from '../src/app.js';import request from 'supertest';
test('root endpoint returns service information',async()=>{const response=await request(app).get('/');assert.equal(response.status,200);assert.equal(response.body.service,'employee-platform-api')});
test('unknown route returns 404',async()=>{const response=await request(app).get('/not-a-route');assert.equal(response.status,404)});

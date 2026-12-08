const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');
const { getGreeting } = require('../src/greetingService');

describe('Greeting Service Unit Tests', () => {
  it('returns default greeting when name is omitted', () => {
    assert.equal(getGreeting(), 'Hello, World!');
  });

  it('returns personalized greeting when name is provided', () => {
    assert.equal(getGreeting('Alice'), 'Hello, Alice!');
  });
});

describe('GET /api/greet Integration Tests', () => {
  it('responds with default JSON greeting', async () => {
    const res = await request(app).get('/api/greet');
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, { message: 'Hello, World!' });
  });

  it('responds with personalized JSON greeting', async () => {
    const res = await request(app).get('/api/greet?name=Bob');
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, { message: 'Hello, Bob!' });
  });
});

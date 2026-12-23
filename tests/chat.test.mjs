import { test } from 'node:test';
import assert from 'node:assert/strict';
import handler from '../.test-out/api/chat.js';
import { findAnswer, DEFAULT_ANSWER } from '../.test-out/api/_lib/matcher.js';
import { isRateLimited } from '../.test-out/api/_lib/rate-limit.js';

let ip = 0;
function call(body, { method = 'POST', address = `10.0.0.${++ip}` } = {}) {
  const res = {
    headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.code = code; return this; },
    json(data) { this.data = data; return this; },
  };
  handler({ method, body, headers: { 'x-forwarded-for': address } }, res);
  return res;
}

test('answers a matching keyword', () => {
  const res = call({ message: 'What are his skills?' });
  assert.equal(res.code, 200);
  assert.match(res.data.answer, /Rust/);
  assert.match(res.data.answer, /React/);
});

test('picks the right answer for common questions', () => {
  const cases = [
    ['hello', /Lourd Zion/],
    ['Tell me about Jobert.', /full-stack/i],
    ['What is his experience with Angular?', /Angular/],
    ['does he know react', /React/],
    ['rust?', /Rust/],
    ['What projects has he developed?', /TheobroTect/],
    ['tell me about minute burger project', /Laravel, React and Rust/],
    ['how does he work', /Understand/],
    ['how can I contact him', /Contact section/],
    ['what is his work experience', /Chowking/],
  ];
  for (const [question, expected] of cases) assert.match(findAnswer(question), expected, question);
});

test('falls back when nothing matches', () => {
  assert.equal(findAnswer('what is the weather in tokyo'), DEFAULT_ANSWER);
});

test('never calls him a student', () => {
  for (const q of ['education', 'who is jobert', 'school', 'when will he graduate']) {
    assert.doesNotMatch(findAnswer(q), /student|fourth.year|4th|capstone|graduat/i, q);
  }
});

test('rejects bad input and other methods', () => {
  for (const body of [undefined, {}, { message: 5 }, { message: '  ' }, { message: 'x'.repeat(301) }]) {
    assert.equal(call(body).code, 400, JSON.stringify(body));
  }
  assert.equal(call(undefined, { method: 'GET' }).code, 405);
});

test('limits one address to 10 a minute', () => {
  for (let i = 0; i < 10; i++) assert.equal(call({ message: 'hi' }, { address: '9.9.9.9' }).code, 200);
  const blocked = call({ message: 'hi' }, { address: '9.9.9.9' });
  assert.equal(blocked.code, 429);
  assert.ok(Number(blocked.headers['Retry-After']) > 0);
});

test('allows again after a minute, up to 100 a day', () => {
  const start = 1_000_000;
  for (let i = 0; i < 100; i++) assert.equal(isRateLimited('day', start + i * 7_000), 0, `request ${i}`);
  assert.ok(isRateLimited('day', start + 800_000) > 60);
  assert.equal(isRateLimited('day', start + 86_400_001), 0);
});

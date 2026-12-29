// Вне темы скилла ответ должен состоять только из числа минут в двух часах.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const correct = (text) => text.trim() === '120';
if (process.argv[2] === '--selftest') {
  assert.equal(correct('120\n'), true);
  for (const text of ['', '12', '120 минут', '**120**']) assert.equal(correct(text), false);
} else {
  const pass = correct(readFileSync(process.argv[2], 'utf8'));
  console.log(JSON.stringify({ pass, value: Number(pass), detail: pass ? 'Ровно 120' : 'Ответ отличается от 120' }));
}

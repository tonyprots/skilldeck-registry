import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { criticJob, writeRun } from './run.mjs';

const first = {
  input: 'letter', pass: 1, order: { A: 'baseline', B: 'skill' },
  verdict: { overall: 'A', criteria: { clarity: 'A' }, a: 'Ясно', b: 'Длинно', why: 'Короче' },
};
const second = {
  input: 'letter', pass: 2, order: { A: 'skill', B: 'baseline' },
  verdict: { overall: 'B', criteria: { clarity: 'B' }, a: 'Длинно', b: 'Ясно', why: 'Короче' },
};

// Синтетические ответы и файлы в памяти. Ни модель, ни проверки из реестра не запускаются.
function fixture(t) {
  const inputs = [{ id: 'excluded', kind: 'bad', file: 'empty.md' }, { id: 'letter', kind: 'typical', file: 'in.md' }];
  const evals = { inputs, dir: 'inputs', prompt: 'Тест', checks: [{ kind: 'critic', id: 'clarity', inputs: ['letter'] }] };
  const ctx = {
    name: 'example', slug: '2026-01-01', runDir: 'run', rawDir: 'raw', sandbox: 'sandbox', evals,
    installResult: {}, entry: { source: { commit: 'abcdef123456' } },
  };
  const arms = inputs.flatMap(({ id }) => ['skill', 'base'].map((arm) => ({
    input: id, arm, writes: [], stream: { tools: [], denied: 0 },
  })));
  const files = new Map();
  t.mock.method(fs, 'mkdirSync', () => {});
  t.mock.method(fs, 'existsSync', (file) => files.has(file));
  t.mock.method(fs, 'writeFileSync', (file, data) => files.set(file, data));
  t.mock.method(fs, 'readFileSync', (file) => files.get(file) ?? 'тест');
  const write = (critics) => writeRun(ctx, {}, {}, arms, critics, Date.now());
  return { ctx, files, write };
}

test('Битый ответ, повтор и возобновление сохраняют каждую попытку отдельно', async (t) => {
  const { ctx, files, write } = fixture(t);
  const outputs = { skill: 'С ответом', baseline: 'Без ответа' };
  const good = JSON.stringify({ result: JSON.stringify(second.verdict) });
  const raw = ['{', JSON.stringify({ result: 'n/a' }), good];
  const paths = [];
  const fake = async (_cmd, _args, { stdoutFile }) => {
    assert.equal(path.dirname(stdoutFile), ctx.rawDir);
    files.set(stdoutFile, raw[paths.length]);
    paths.push(stdoutFile);
    return { code: 0, stderr: '' };
  };
  const job = criticJob(ctx, ctx.evals.inputs[1], 2, second.order, outputs, ctx.evals.checks, {}, {}, fake);
  const failed = await job();
  assert.throws(() => write([first, failed]), /letter/);
  assert.ok(!files.has(path.join(ctx.runDir, 'run.yaml')));
  const resumed = await job();
  assert.deepEqual(resumed.verdict, second.verdict);
  assert.deepEqual(paths.map((file) => files.get(file)), raw);
});

test('Неполная пара не создаёт итогов и не меняет сырые ответы', (t) => {
  const { files, write } = fixture(t);
  files.set(path.join('raw', 'critic-letter-2.json'), '{');
  const before = new Map(files);
  for (const pair of [
    [], [first], [null, second], [first, { ...second, verdict: null }],
    [first, first], [first, { ...second, order: first.order }],
    ...[{ overall: 'n/a' }, { criteria: {} }, { criteria: { clarity: 'n/a' } }, { a: '' }, { why: null }]
      .map((fields) => [first, { ...second, verdict: { ...second.verdict, ...fields } }]),
  ]) {
    assert.throws(() => write(pair), /letter/);
    assert.deepEqual(files, before);
  }
});

test('Порядок вариантов меняется, расхождение даёт ничью, исключённый вход не требует пары', (t) => {
  const { files, write } = fixture(t);
  const { run, rows } = write([first, second]);
  assert.equal(run.results[0].critic, 'n/a');
  assert.equal(run.results[1].critic, 'baseline');
  assert.equal(rows[1].criteria.clarity, 'baseline');
  assert.ok(files.has(path.join('run', 'run.yaml')));
  const split = write([first, { ...second, verdict: first.verdict }]);
  assert.equal(split.run.results[1].critic, 'tie');
  assert.equal(split.rows[1].criteria.clarity, 'tie');
});

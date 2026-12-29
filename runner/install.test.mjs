import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { checkArmConfig, checkArms, cloneName, matchesPin, parseStream, runChecks, sandboxInstall } from './run.mjs';
import { installCommands } from '../scripts/lib.mjs';

test('установщик сохраняет случайный каталог внутри TMPDIR песочницы', () => {
  const entry = { name: 'sample', agents: ['codex'], source: { repo: 'sample/sample', path: 'skills/sample', commit: 'abc123456789' } };
  const manual = installCommands(entry).find((c) => c.id === 'manual').code;
  const code = sandboxInstall(manual);
  assert.equal(code.split('\n')[0], 'skill_tmp=$(mktemp -d "$TMPDIR/skilldeck.XXXXXXXX") &&');
  assert.deepEqual(code.split('\n').slice(1), manual.split('\n').slice(1));
});

test('без полного SHA клона проверка закреплённой версии не проходит', () => {
  const pin = 'abc123456789';
  assert.equal(matchesPin(null, pin), false);
  assert.equal(matchesPin(pin, pin), false);
  assert.equal(matchesPin('d'.repeat(40), pin), false);
  assert.equal(matchesPin(pin.padEnd(40, '1'), pin), true);
});

test('собственный установщик может иначе называть клон', () => {
  const cmd = 'git clone https://github.com/sample/project "$skill_tmp"/project &&';
  assert.equal(cloneName(cmd, 'sample'), 'project');
  assert.equal(cloneName(cmd.replace('/project &&', '/../project &&'), 'sample'), 'sample');
});

test('продолжение требует совпадения версии, модели, инструментов, задания и входа', (t) => {
  const files = new Map([['inputs/a.md', 'текст']]);
  t.mock.method(fs, 'existsSync', (file) => files.has(file));
  t.mock.method(fs, 'readdirSync', () => [...files.keys()]);
  t.mock.method(fs, 'readFileSync', (file) => files.get(file));
  t.mock.method(fs, 'writeFileSync', (file, data) => files.set(file, data));
  const evals = { dir: 'inputs', prompt: 'тест', inputs: [{ id: 'a', file: 'a.md' }] };
  const ctx = { rawDir: 'raw', install: 'установка', installResult: { head: 'a'.repeat(40) }, evals };
  const check = (opts = {}) => checkArmConfig(ctx, { model: 'm', ...opts }, { agentVersion: '1' });
  check();
  files.set('skill-a.meta.json', '{}');
  check();
  for (const opts of [{ armTools: 'Read,Write,Skill' }, { model: 'other' }]) assert.throws(() => check(opts), /Условия/);
  for (const [obj, key] of [[ctx.installResult, 'head'], [evals, 'prompt']]) {
    const saved = obj[key];
    obj[key] = 'другое';
    assert.throws(check, /Условия/);
    obj[key] = saved;
  }
  files.set('inputs/a.md', 'изменённый текст');
  assert.throws(check, /Условия/);
  files.delete('raw/arm-config.json');
  assert.throws(check, /Условия/);
});

test('для обычного входа нужен успешный вызов именно этого скилла, для плохого — проверка', (t) => {
  const inputs = [{ id: 'a', kind: 'typical' }, { id: 'b', kind: 'bad' }];
  const ctx = { name: 'sample', rawDir: 'raw', evals: { inputs, checks: [{ inputs: ['b'] }] } };
  const call = { type: 'tool_use', name: 'Skill', id: '1', input: { skill: 'sample' } };
  const reply = { type: 'tool_result', tool_use_id: '1', content: 'ok' };
  const event = (type, block) => JSON.stringify({ type, message: { content: [block] } });
  t.mock.method(fs, 'existsSync', () => true);
  t.mock.method(fs, 'readFileSync', () => [event('assistant', call), event('user', reply)].join('\n'));
  const check = () => checkArms(ctx, [{ arm: 'skill', input: 'a', stream: parseStream('log') }]);
  check();
  reply.is_error = true;
  assert.throws(check, /вызова/);
  reply.is_error = false;
  call.input.skill = 'sample-other';
  assert.throws(check, /вызова/);
  call.input.skill = 'sample';
  ctx.evals.checks = [];
  assert.throws(check, /нет проверки/);
});

test('сбой скрипта останавливает прогон, корректный отрицательный ответ участвует в сравнении', () => {
  const ctx = { rawDir: 'raw', evals: { dir: 'in', checks: [{ id: 'scope', kind: 'script', run: 'test {output}' }] } };
  const check = (status, stdout) => runChecks(ctx, { id: 'b', file: 'b.md' }, 'out', () => ({ status, stdout }));
  const fail = '{"pass":false,"value":0}';
  assert.equal(check(0, fail).scope.pass, false);
  for (const [code, out] of [[1, fail], [0, '{'], [0, '{"pass":"true","value":1}'], [0, '{"pass":true}']]) {
    assert.throws(() => check(code, out), /сбой проверки/);
  }
});

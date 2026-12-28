import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { buildIndex, installCommands, loadRegistry } from './lib.mjs';

const { entries } = loadRegistry({ withRuns: false });

test('индекс указывает на обе карточки и единственную команду проверенной версии', () => {
  const published = loadRegistry({ production: true, withRuns: false });
  assert.deepEqual(published.errors, []);
  const { skills } = buildIndex(published.entries, { site: 'https://skilldeck.ru/' });
  for (const skill of skills) {
    assert.equal(skill.json, skill.url + '.json');
    assert.equal(skill.md, skill.url + '.md');
    assert.equal(skill.install_url, skill.url + '#install');
    const pinned = skill.install.filter((command) => command.pinned);
    assert.deepEqual(pinned.map((command) => command.id), ['manual'], skill.name);
    assert.ok(pinned[0].code.includes(skill.source.commit), skill.name);
    assert.ok(pinned[0].code.startsWith('skill_tmp=$(mktemp -d) &&'), skill.name);
  }
});

test('ограниченный набор устанавливается только из отобранных файлов', () => {
  const set = entries.find((entry) => entry.name === 'redkollegiya');
  const commands = installCommands(set);
  assert.deepEqual(commands.map((c) => c.id), ['manual']);
  const [{ code }] = commands;
  assert.equal(set.members.length, 7);
  assert.ok(code.startsWith('skill_tmp=$(mktemp -d) &&'));
  for (const { source } of [set, ...set.members]) assert.ok(code.includes(source.commit));
  assert.ok(code.includes('"$skill_tmp"/vinogradov/SKILL.md'));
  assert.ok(!code.includes('"$skill_tmp"/vinogradov/ '));
});

test('команды для терминала синтаксически верны, пояснения доступны агенту', () => {
  const { skills } = buildIndex(entries);
  for (const entry of skills) {
    const manual = entry.install.find((x) => x.id === 'manual');
    if (!manual) continue;
    const check = spawnSync('bash', ['-n'], { input: manual.code });
    assert.equal(check.status, 0, entry.name);
  }
  assert.match(skills.find((entry) => entry.name === 'ui-ux-pro-max').install_note, /scripts\/search\.py/);
});

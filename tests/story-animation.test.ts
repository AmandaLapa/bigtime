import assert from 'node:assert/strict';
import test from 'node:test';
import { getStoryFrame, getEditionProgress } from '../src/lib/story-animation.ts';

test('preserva os estados inicial e montado e as quatro edições', () => {
  const initial = getStoryFrame(0);
  assert.equal(initial.strapOpacity, 0);
  assert.equal(initial.topOffset, -330);
  assert.equal(initial.bottomOffset, 330);
  assert.equal(initial.caseScale, .58);
  assert.equal(initial.screenOpacity, 0);
  const assembled = getStoryFrame(.5);
  assert.equal(assembled.strapOpacity, 1);
  assert.equal(assembled.caseScale, 1);
  assert.equal(assembled.screenOpacity, 1);
  for (let index = 0; index < 4; index++) {
    const frame = getStoryFrame(getEditionProgress(index));
    assert.equal(frame.edition, index);
    assert.equal(frame.zoom, 1);
    assert.equal(frame.rotation, 0);
  }
});

test('a rotação alterna a fotografia no meio de cada transição', () => {
  for (const [index, start, end] of [[0,.13,.27], [1,.40,.54], [2,.67,.81]]) {
    const before = getStoryFrame(.5 + (start + (end-start)*.49)*.5);
    const after = getStoryFrame(.5 + (start + (end-start)*.51)*.5);
    assert.equal(before.edition,index);
    assert.equal(after.edition,index+1);
    assert.ok(before.rotation<90);
    assert.ok(after.rotation>90);
    assert.equal(after.flip,true);
  }
});

test('progresso normalizado e propriedades sempre finitas em 1.001 posições', () => {
  for (let i = 0; i <= 1000; i++) {
    const f = getStoryFrame(i/1000);
    for (const value of Object.values(f)) if (typeof value === 'number') assert.ok(Number.isFinite(value));
    for (const alpha of [f.strapOpacity, f.caseOpacity, f.screenOpacity, f.editionOpacity, f.captionOpacity]) assert.ok(alpha >= 0 && alpha <= 1);
    assert.ok(f.edition >= 0 && f.edition <= 3);
  }
  assert.equal(getStoryFrame(-1).raw, 0);
  assert.equal(getStoryFrame(2).raw, 1);
});

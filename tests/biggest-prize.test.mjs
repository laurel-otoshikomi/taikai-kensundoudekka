import assert from 'node:assert/strict';
import test from 'node:test';
import { getBiggestPrizeCatches } from '../src/ranking-core.js';

const fish = (zekken, length, weight) => ({ zekken, length, weight });
const ranking = [1, 2, 3, 4].map(zekken => ({ zekken }));
const winners = catches => getBiggestPrizeCatches(catches, ranking).map(row => row.zekken);

test('uses the weight of the longest catch, including repeated catches at that length', () => {
    const catches = [fish(1, 48, 1800), fish(1, 50, 1200), fish(2, 50, 1500)];
    assert.deepEqual(winners(catches), [2, 1]);
    assert.deepEqual(winners([...catches, fish(1, 50, 1600)]), [1, 2]);
});

test('one unweighed fish anywhere in the tie makes tournament order decide all places', () => {
    for (const missing of [0, null, undefined]) {
        const catches = [fish(3, 50, 1800), fish(1, 50, 1200), fish(4, 50, missing), fish(2, 50, 1500)];
        assert.deepEqual(winners(catches), [1, 2, 3]);
        assert.deepEqual(winners(catches.reverse()), [1, 2, 3]);
    }
});

test('length comes first and equal weights retain tournament order', () => {
    assert.deepEqual(winners([fish(2, 50, 900), fish(4, 51, 0), fish(1, 50, 900)]), [4, 1, 2]);
    assert.deepEqual(winners([]), []);
});

const test = require('node:test');
const assert = require('node:assert/strict');
const { quickSort } = require('./quicksort');

test('sorts a basic array', () => {
    assert.deepEqual(quickSort([64, 34, 25, 12, 22, 11, 90]), [11, 12, 22, 25, 34, 64, 90]);
});

test('handles an already sorted array', () => {
    assert.deepEqual(quickSort([1, 2, 3, 4]), [1, 2, 3, 4]);
});

test('handles a reverse sorted array', () => {
    assert.deepEqual(quickSort([5, 4, 3, 2, 1]), [1, 2, 3, 4, 5]);
});

test('handles duplicate values', () => {
    assert.deepEqual(quickSort([3, 1, 2, 1, 3, 2]), [1, 1, 2, 2, 3, 3]);
});

test('handles empty and single-element arrays', () => {
    assert.deepEqual(quickSort([]), []);
    assert.deepEqual(quickSort([42]), [42]);
});

test('does not mutate the original array', () => {
    const input = [4, 2, 3, 1];
    const original = [...input];
    quickSort(input);
    assert.deepEqual(input, original);
});

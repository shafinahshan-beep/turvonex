const test = require('node:test');
const assert = require('node:assert');
const { relativeLabel } = require('../clock.js');

test('same offset says "same time"', () => assert.strictEqual(relativeLabel(0), 'same time'));
test('ahead whole hours', () => assert.strictEqual(relativeLabel(120), '2h ahead'));
test('behind with minutes', () => assert.strictEqual(relativeLabel(-90), '1h 30m behind'));
test('ahead under an hour', () => assert.strictEqual(relativeLabel(30), '30m ahead'));

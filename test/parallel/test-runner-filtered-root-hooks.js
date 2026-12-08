'use strict';
require('../common');
const { spawnSyncAndAssert } = require('../common/child_process');

spawnSyncAndAssert(process.execPath, [
  '--test-name-pattern=^no match$',
  '-e',
  `
    const { before, after, test } = require('node:test');
    const { setImmediate } = require('node:timers/promises');
    let setupFinished = false;

    before(async () => {
      await setImmediate();
      setupFinished = true;
    });

    after(() => console.log('setup finished:', setupFinished));

    test('filtered test', () => {
      throw new Error('This test should be filtered out');
    });
  `,
], {
  stdout: /setup finished: true/,
});

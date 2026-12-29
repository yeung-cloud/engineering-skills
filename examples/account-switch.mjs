import assert from 'node:assert/strict';

// The selected account changes immediately. Only its newest request may render.
function createView(load, render) {
  return async function select(account) {
    const data = await load(account);
    render(data);
  };
}

function createGuardedView(load, render) {
  let latest = 0;
  return async function select(account) {
    const id = ++latest;
    const data = await load(account);
    if (id === latest) render(data);
  };
}

// Issue every selection first. Resolve the pending loads in a controlled order.
async function replay(makeView, accounts, order) {
  const requests = [];
  const frames = [];
  const select = makeView(account => {
    const { promise, resolve } = Promise.withResolvers();
    requests.push({ account, resolve });
    return promise;
  }, frame => frames.push(frame));

  const pending = accounts.map(account => select(account));
  for (const id of order) {
    const request = requests[id - 1];
    request.resolve(`${request.account} #${id}`);
    await pending[id - 1];
  }
  return frames;
}

const cases = [
  { accounts: ['A', 'B'], order: [2, 1], before: ['B #2', 'A #1'], after: ['B #2'] },
  { accounts: ['A', 'B'], order: [1, 2], before: ['A #1', 'B #2'], after: ['B #2'] },
  { accounts: ['A', 'B', 'A'], order: [2, 3, 1], before: ['B #2', 'A #3', 'A #1'], after: ['A #3'] },
];

const runs = 2;
for (const { accounts, order, before, after } of cases) {
  for (let run = 0; run < runs; run++) {
    const original = await replay(createView, accounts, order);
    const guarded = await replay(createGuardedView, accounts, order);
    assert.deepEqual(original, before);
    assert.deepEqual(guarded, after);
    if (run === 0) {
      console.log(`${accounts.join(' -> ')} (resolve ${order.join(', ')})`);
      console.log(`  before: ${original.join(' -> ')}`);
      console.log(`  after:  ${guarded.join(' -> ')}`);
    }
  }
}
console.log(`Passed ${cases.length} cases, ${runs} runs each, both versions checked.`);

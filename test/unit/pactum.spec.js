const pactum = require('../../src/index');
const expect = require('chai').expect;

describe('pactum', () => {

  it('clone', () => {
    const actual = pactum.clone({ a: 'b' });
    expect(actual).deep.equals({ a: 'b'});
  });

  it('clone - importing as a function', () => {
    const { clone } = pactum;
    const actual = clone({ a: 'b' });
    expect(actual).deep.equals({ a: 'b'});
  });

  it('sleep', async () => {
    await pactum.sleep(1);
  });

  it('sleep - importing as a function', async () => {
    const { sleep } = pactum;
    await sleep(1);
  });

  it('getStoreKey - returns the key as a stash key', () => {
    const { getStoreKey } = pactum.stash;
    expect(getStoreKey('stash-key'), '$S{stash-key}');
  });
  it('getMapKey - returns the key as a map key', () => {
    const { getMapKey } = pactum.stash;
    expect(getMapKey('map-key'), '$M{map-key}');
  });
  it('getFunctionKey - returns the key as a function key', () => {
    const { getFunctionKey } = pactum.stash;
    expect(getFunctionKey('function-key'), '$S{function-key}');
  });

  it('exposes named exports to ES module imports', async () => {
    const esm = await import('../../src/index.js');
    const names = [
      'spec', 'flow', 'fuzz', 'e2e', 'sleep', 'clone', 'parse',
      'expect', 'events', 'handler', 'mock', 'reporter', 'request',
      'response', 'settings', 'stash', 'state', 'utils'
    ];
    for (const name of names) {
      expect(esm[name], name).equals(pactum[name]);
    }
    expect(esm.default).equals(pactum);
  });


});
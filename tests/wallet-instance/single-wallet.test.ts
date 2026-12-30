import { describe, expect, it } from '@jest/globals';

import { SingleWallet } from '../../src/wallet-instance/keychain/single-wallet';

const HEX_KEY = '11'.repeat(32);

describe('SingleWallet private key import', () => {
  it('imports a 64-character hex private key', () => {
    const wallet = new SingleWallet({ privateKeys: [HEX_KEY] });
    expect(wallet.accounts).toHaveLength(1);
    expect(wallet.serialize().privateKeys).toEqual([HEX_KEY]);
  });

  it('imports a 0x-prefixed hex private key', () => {
    const wallet = new SingleWallet({ privateKeys: ['0x' + HEX_KEY] });
    expect(wallet.accounts).toHaveLength(1);
    expect(wallet.serialize().privateKeys).toEqual([HEX_KEY]);
  });

  it('imports a 0X-prefixed hex private key', () => {
    const wallet = new SingleWallet({ privateKeys: ['0X' + HEX_KEY] });
    expect(wallet.accounts).toHaveLength(1);
    expect(wallet.serialize().privateKeys).toEqual([HEX_KEY]);
  });

  it('derives the same public key from the prefixed and plain forms', () => {
    const plain = new SingleWallet({ privateKeys: [HEX_KEY] });
    const prefixed = new SingleWallet({ privateKeys: ['0x' + HEX_KEY] });
    expect(prefixed.retrievePublicKeys()).toEqual(plain.retrievePublicKeys());
  });

  it('rejects a 66-character unprefixed hex string', () => {
    expect(
      () => new SingleWallet({ privateKeys: [HEX_KEY + '11'] }),
    ).toThrow('Invalid Hexadecimal format');
  });

  it('rejects a 0x-prefixed value with non-hex characters', () => {
    expect(
      () => new SingleWallet({ privateKeys: ['0x' + 'zz'.repeat(32)] }),
    ).toThrow('Invalid Hexadecimal format');
  });

  it('rejects a 0x-prefixed value that is shorter than 64 hex digits', () => {
    expect(
      () => new SingleWallet({ privateKeys: ['0x' + '11'.repeat(30)] }),
    ).toThrow('Invalid private key format');
  });

  it('rejects a 63-character hex private key', () => {
    expect(
      () => new SingleWallet({ privateKeys: ['11'.repeat(31) + '1'] }),
    ).toThrow('Invalid private key format');
  });
});

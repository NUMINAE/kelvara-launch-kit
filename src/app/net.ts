// Everything Testnet mode needs from the TON libraries. main.ts loads this file
// only when someone switches to Testnet, so Demo mode stays light.
export { Address, beginCell } from '@ton/core';
export {
  contracts, faucetMessages, payMessages, claimMessages, usdtWalletOf, kvraWalletOf,
  friendly, kvraFor, USDT_UNIT, KVRA_UNIT, FAUCET_AMOUNT,
} from './chain';
export type { Kit, TcMessage } from './chain';

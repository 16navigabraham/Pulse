// This configuration file is used by the raindex client
// to do various read operations on the orderbooks configured in the YAML file.
// It is also used to generate the calldatas to do operations on orders and vaults.
// The latest version we use in our applications can be found in our repository
// https://github.com/rainlanguage/rain.strategies/blob/main/settings.yaml

export const RAIN_SDK_CONFIG_YAML = `
  version: 2
  networks:
    base:
      rpc: https://mainnet.base.org
      chain-id: 8453
      network-id: 8453
      currency: ETH
    arbitrum:
      rpc: https://arb1.arbitrum.io/rpc
      chain-id: 42161
      network-id: 42161
      currency: ETH
  subgraphs:
    base: https://api.thegraph.com/subgraphs/name/graphprotocol/graph-network-base
    arbitrum: https://api.thegraph.com/subgraphs/name/arbitrum-foundation/docs-arbitrum-io
  orderbooks:
    base:
      address: '0x0000000000000000000000000000000000000000' # Replace with actual orderbook address
      network: base
      subgraph: base
    arbitrum:
      address: '0x0000000000000000000000000000000000000000' # Replace with actual orderbook address
      network: arbitrum
      subgraph: arbitrum
  tokens:
    base-weth:
      network: base
      address: '0x4200000000000000000000000000000000000006'
      decimals: 18
      label: WETH
      symbol: WETH
    arbitrum-weth:
        network: arbitrum
        address: '0x82af49447d8a07e3bd95bd0d56f35241523fbab1'
        decimals: 18
        label: WETH
        symbol: WETH
`;

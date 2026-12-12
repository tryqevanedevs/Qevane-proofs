# Qevane proofs

Ethereum-style Merkle Patricia trie inclusion verification against an independently supplied root.

Part of [Qevane Engineering](https://github.com/tryqevanedevs), targeting [@Enter_Elysium](https://x.com/Enter_Elysium).

## Usage

```sh
npm install --ignore-scripts
npm test
```

## Trust boundaries

Verifies inclusion of raw trie value bytes under a caller-supplied 32-byte root and hashed key. Does not authenticate headers, finality, Elysium compatibility, account semantics, storage semantics or non-inclusion. No audited proof engine claim.

[Design notes](docs/ARCHITECTURE.md) · [Security](SECURITY.md)

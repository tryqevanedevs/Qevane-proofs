# Proof boundary

The verifier walks compact hex-prefix paths and branch nodes, checking Keccak-256 references and canonical RLP. The input key is already hashed. Account and storage key helpers only derive keys. The value is raw encoded trie data. A valid path does not establish that its root belongs to a canonical block. Root provenance and independent chain finality are outside this module.

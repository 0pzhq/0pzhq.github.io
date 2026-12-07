globalThis.OZ_NETWORK = {
  "version": 2,
  "release": "BASELINE-054",
  "servers": [
    {
      "id": "oz001",
      "services": {
        "mqtt": {
          "url": "wss://oz001.mooo.com/mqtt",
          "admission": "https://oz001.mooo.com/admission/v1/challenge",
          "health": "https://oz001.mooo.com/health/v1",
          "capabilities": [
            "admission-v1",
            "oz-protocol-052",
            "shared-network-memory-v1",
            "persona-consolidation-v2",
            "cleanup-batch"
          ]
        },
        "nostr": {
          "url": "wss://oz001.mooo.com/nostr",
          "admission": "https://oz001.mooo.com/admission/v1/nostr",
          "capabilities": [
            "external-introduction-v1"
          ]
        }
      }
    }
  ]
};

/* OZ resource 675541169980400400 */

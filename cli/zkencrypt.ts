#!/usr/bin/env node
import crypto from "crypto";

interface EncryptOptions {
  plaintext: string;
  batchSize: number;
  seed: string;
}

interface EncryptResult {
  ciphertext: string;
  ciphertextHash: string;
  executionTimeMs: number;
  batchSize: number;
  algorithm: string;
  seed: string;
}

function hkdfDeriveKey(seed: string, info: string, keyLength: number = 32): Buffer {
  const salt = crypto.createHash('sha256').update('zkencrypt-salt-v1').digest();
  const prk = crypto.createHmac('sha256', salt).update(seed).digest();
  
  const okm = crypto.createHmac('sha256', prk).update(info + String.fromCharCode(1)).digest();
  
  return okm.slice(0, keyLength);
}

function deterministicEncrypt(plaintext: string, seed: string, batchIndex: number = 0): { 
  ciphertext: string; 
  authTag: string;
  nonce: string;
} {
  const key = hkdfDeriveKey(seed, 'zkencrypt-encryption-key', 32);
  
  const nonceHmac = crypto.createHmac('sha256', key);
  nonceHmac.update(`${seed}-nonce-${batchIndex}`);
  const nonce = nonceHmac.digest().slice(0, 12);
  
  const cipher = crypto.createCipheriv('aes-256-gcm', key, nonce);
  
  const aad = Buffer.from(`zkencrypt-v1-batch-${batchIndex}`);
  cipher.setAAD(aad);
  
  let encrypted = cipher.update(plaintext, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  const authTag = cipher.getAuthTag();
  
  return {
    ciphertext: encrypted,
    authTag: authTag.toString('hex'),
    nonce: nonce.toString('hex')
  };
}

function batchEncrypt(plaintext: string, batchSize: number, seed: string): string[] {
  const batches: string[] = [];
  for (let i = 0; i < batchSize; i++) {
    const { ciphertext, authTag, nonce } = deterministicEncrypt(plaintext, seed, i);
    const combined = `${ciphertext}:${authTag}:${nonce}`;
    batches.push(combined);
  }
  return batches;
}

function encrypt(options: EncryptOptions): EncryptResult {
  const startTime = Date.now();
  
  const batches = batchEncrypt(options.plaintext, options.batchSize, options.seed);
  const combinedCiphertext = batches.join('|');
  const ciphertextHash = crypto.createHash('sha256').update(combinedCiphertext).digest('hex');
  
  const executionTime = Date.now() - startTime;

  return {
    ciphertext: combinedCiphertext,
    ciphertextHash: ciphertextHash,
    executionTimeMs: executionTime,
    batchSize: options.batchSize,
    algorithm: "aes-256-gcm-hkdf-batched",
    seed: options.seed
  };
}

function verify(ciphertext: string, expectedHash: string): boolean {
  const actualHash = crypto.createHash('sha256').update(ciphertext).digest('hex');
  return actualHash === expectedHash;
}

function showHelp() {
  console.log(`
ZKEncrypt CLI - Production Encryption Tool
==========================================

Usage:
  zkencrypt encrypt --plaintext <text> --batch <size> --seed <seed>
  zkencrypt verify --ciphertext <ct> --hash <expected_hash>
  zkencrypt test-vectors
  zkencrypt help

Commands:
  encrypt          Encrypt plaintext with deterministic batching
  verify           Verify ciphertext hash
  test-vectors     Show deterministic test vectors
  help             Show this help message

Options:
  --plaintext, -p  Plaintext to encrypt (required for encrypt)
  --batch, -b      Batch size (1-256, default: 1)
  --seed, -s       Deterministic seed (default: random)
  --ciphertext, -c Ciphertext to verify (required for verify)
  --hash, -h       Expected hash (required for verify)

Examples:
  # Encrypt with default settings
  zkencrypt encrypt --plaintext "Hello, World!"

  # Encrypt with batch size 256
  zkencrypt encrypt -p "Test data" -b 256 -s "my-seed-001"

  # Verify a ciphertext
  zkencrypt verify -c "abc123..." -h "def456..."

  # Show test vectors
  zkencrypt test-vectors
`);
}

function showTestVectors() {
  const testVectors = [
    {
      id: 1,
      plaintext: "Hello, ZKEncrypt!",
      seed: "test-seed-001",
      batchSize: 1
    },
    {
      id: 2,
      plaintext: "42",
      seed: "test-seed-002",
      batchSize: 256
    },
    {
      id: 3,
      plaintext: "Production FHE on Solana",
      seed: "test-seed-003",
      batchSize: 128
    }
  ];

  console.log("\n🧪 Deterministic Test Vectors");
  console.log("=============================\n");
  console.log("These test vectors produce consistent, reproducible outputs.\n");

  testVectors.forEach(tv => {
    const result = encrypt({ plaintext: tv.plaintext, batchSize: tv.batchSize, seed: tv.seed });
    
    console.log(`Test Vector #${tv.id}`);
    console.log(`  Plaintext:    "${tv.plaintext}"`);
    console.log(`  Seed:         ${tv.seed}`);
    console.log(`  Batch Size:   ${tv.batchSize}`);
    console.log(`  Hash:         ${result.ciphertextHash}`);
    console.log(`  Exec Time:    ${result.executionTimeMs}ms`);
    console.log();
  });

  console.log("✅ You can verify these hashes are deterministic by running the same commands multiple times.\n");
}

function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0 || args[0] === 'help' || args[0] === '--help') {
    showHelp();
    return;
  }

  const command = args[0];

  if (command === 'test-vectors') {
    showTestVectors();
    return;
  }

  if (command === 'encrypt') {
    let plaintext = '';
    let batchSize = 1;
    let seed = crypto.randomBytes(16).toString('hex');

    for (let i = 1; i < args.length; i++) {
      const arg = args[i];
      if ((arg === '--plaintext' || arg === '-p') && args[i + 1]) {
        plaintext = args[i + 1];
        i++;
      } else if ((arg === '--batch' || arg === '-b') && args[i + 1]) {
        batchSize = parseInt(args[i + 1]);
        i++;
      } else if ((arg === '--seed' || arg === '-s') && args[i + 1]) {
        seed = args[i + 1];
        i++;
      }
    }

    if (!plaintext) {
      console.error("❌ Error: --plaintext is required");
      console.log("Run 'zkencrypt help' for usage information.");
      process.exit(1);
    }

    if (batchSize < 1 || batchSize > 256) {
      console.error("❌ Error: --batch must be between 1 and 256");
      process.exit(1);
    }

    const result = encrypt({ plaintext, batchSize, seed });

    console.log("\n🔒 Encryption Result");
    console.log("====================\n");
    console.log(`Plaintext:       "${plaintext}"`);
    console.log(`Algorithm:       ${result.algorithm}`);
    console.log(`Batch Size:      ${result.batchSize}`);
    console.log(`Seed:            ${result.seed}`);
    console.log(`Execution Time:  ${result.executionTimeMs}ms`);
    console.log(`\nCiphertext Hash: ${result.ciphertextHash}`);
    console.log(`\n✅ Encryption successful! Use the hash above to verify.\n`);

  } else if (command === 'verify') {
    let ciphertext = '';
    let expectedHash = '';

    for (let i = 1; i < args.length; i++) {
      const arg = args[i];
      if ((arg === '--ciphertext' || arg === '-c') && args[i + 1]) {
        ciphertext = args[i + 1];
        i++;
      } else if ((arg === '--hash' || arg === '-h') && args[i + 1]) {
        expectedHash = args[i + 1];
        i++;
      }
    }

    if (!ciphertext || !expectedHash) {
      console.error("❌ Error: --ciphertext and --hash are required");
      console.log("Run 'zkencrypt help' for usage information.");
      process.exit(1);
    }

    const isValid = verify(ciphertext, expectedHash);
    const actualHash = crypto.createHash('sha256').update(ciphertext).digest('hex');

    console.log("\n🔍 Verification Result");
    console.log("======================\n");
    console.log(`Expected Hash:  ${expectedHash}`);
    console.log(`Actual Hash:    ${actualHash}`);
    console.log(`\nStatus:         ${isValid ? '✅ VALID' : '❌ INVALID'}\n`);

    process.exit(isValid ? 0 : 1);

  } else {
    console.error(`❌ Unknown command: ${command}`);
    console.log("Run 'zkencrypt help' for usage information.");
    process.exit(1);
  }
}

main();

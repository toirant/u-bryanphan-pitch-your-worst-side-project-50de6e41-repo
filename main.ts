// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// SockMesh: enterprise-grade infrastructure for the humble laundry pile.
// Forty-seven services, one event stream, zero socks left unpaired.
const pitch =
  "Introducing SockMesh: 47 Kubernetes microservices and an AI agent swarm streaming sock events through Kafka to pair laundry by blockchain-verified toe-print!";

if (pitch.length < 1 || pitch.length > 160) {
  throw new Error(`pitch must be 1-160 characters, got ${pitch.length}`);
}

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
// No trailing newline: the file is exactly the one-line pitch.
writeFileSync(join(outputDir, "entry.txt"), pitch, "utf8");

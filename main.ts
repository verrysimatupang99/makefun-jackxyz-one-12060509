import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const artifactPath = join(outputDirectory, "entry.txt");

const marketEmoji = "\u{26D3}\u{FE0F}\u{200D}\u{1F4A5}";

const artifactBytes = Buffer.from(marketEmoji, "utf8");

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(artifactPath, artifactBytes);

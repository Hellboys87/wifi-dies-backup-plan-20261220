import * as fs from "node:fs";
import * as path from "node:path";

const sentence =
  "When the Wi-Fi dies completely, my backup plan is restarting the router, blaming the weather, then staring at my family like a nature documentary narrator meeting them for the first time.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function main(): void {
  const outputDir = resolveOutputDir();
  fs.mkdirSync(outputDir, { recursive: true });

  const outputPath = path.join(outputDir, "entry.txt");
  const normalized = sentence.replace(/\s+/g, " ").trim();
  fs.writeFileSync(outputPath, `${normalized}\n`, "utf8");

  console.log(`Wrote entry to ${outputPath}`);
}

main();

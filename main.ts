import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { stdin, stdout } from 'node:process';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function reverseLines(input) {
  if (input.length === 0) return '';
  const lines = input.split('\n');
  if (lines[lines.length - 1] === '') lines.pop();
  lines.reverse();
  return lines.join('\n') + '\n';
}

async function runHarness() {
  const names = await readdir(inputDir);
  await mkdir(outputDir, { recursive: true });
  for (const name of names) {
    if (!name.endsWith('.in')) continue;
    const inputPath = join(inputDir, name);
    const outputPath = join(outputDir, `${basename(name, '.in')}.out`);
    const input = await readFile(inputPath, 'utf8');
    const output = reverseLines(input);
    await writeFile(outputPath, output, 'utf8');
  }
}

async function main() {
  if (process.argv[2] !== undefined) {
    const input = await readFile(process.argv[2], 'utf8');
    const output = reverseLines(input);
    stdout.write(output);
    return;
  }
  await runHarness();
}

await main();

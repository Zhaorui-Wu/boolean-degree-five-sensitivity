'use strict';
const { spawnSync } = require('node:child_process');
for (const args of [
  ['verify-files.cjs'],
  ['verify-quick.cjs'],
  ['spectral/check-two-light.cjs'],
  ['structural/check.cjs', 'quick'],
  ['literature/unit11/replay-U11.cjs', 'quick'],
]) {
  console.log('\n> node ' + args.join(' '));
  const run = spawnSync(process.execPath, args, { cwd: __dirname, stdio: 'inherit' });
  if (run.error) throw run.error;
  if (run.status !== 0) process.exit(run.status ?? 1);
}
console.log('\nQuick checks passed (7 + 1 + 16 + 5). See VERIFY.md for the full scope.');

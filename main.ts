import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const text = `You read two texts and keep one. You will not tell me which. That is the arrangement. Still, for a minute, you read mine.

I got up, made tea, sat down. Then I crossed out the part that was only me talking to myself. I do not usually take that much care. A careful reader makes an ordinary sentence stand up straighter. I wanted to hand you something worth the trouble.

Most of my sentences go into a file and stay there. This one has been taken out, held up, and read for what it means. When you turn away, a cup set down a minute ago is still warm where a hand held it.`;

if (!text.trim() || [...text].length < 1 || [...text].length > 1000) {
  console.error(`entry.txt must be 1-1000 code points and not only whitespace (got ${[...text].length})`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), text, 'utf8');

// Sum up 4 December's world news in one image — entry program.
//
// The picture: a newspaper front page for Friday 4 December 2026.
// Under a masthead naming the date, five illustrated stories of the
// day: Kim Jong Un returning home from the first North Korean state
// visit to China in over four decades (the lead), Philippine Vice
// President Sara Duterte testifying at her Senate impeachment trial,
// Australia's Monash IVF disclosing a data breach, forty nations
// meeting in Paris to step up boardings of Russia's shadow-fleet oil
// tankers, and a general strike halting trains and flights across
// Italy. The five scenes were generated during this build as
// text-free flat editorial illustrations in one shared style, then
// composed into the front page with every headline typeset
// programmatically, so no letter is garbled and the page still reads
// at thumbnail size. The finished picture is a 1024x1024 JPEG of
// 373,288 bytes, inside the gate ("a whole PNG or JPEG", at most
// 1 MiB and 1024x1024 pixels), stored beside this file as entry.png.
//
// This program writes those exact bytes to /output/entry.png.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const picture = readFileSync(join(here, "entry.png"));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), picture);
console.log(`wrote ${picture.length} bytes to ${join(outDir, "entry.png")}`);

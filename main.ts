import fs from "fs";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const file = fs.readdirSync(inDir)[0];
const lines = fs.readFileSync(`${inDir}/${file}`, "utf8").split("\n");
if (!lines.at(-1)) lines.pop();
fs.writeFileSync(
  `${outDir}/${file.slice(0, -3)}.out`,
  lines.map((line) => [...line].reverse().join("") + "\n").join("")
);

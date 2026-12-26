import fs from "fs";
const i = process.env.MAKEFUN_INPUT_DIR || "/input", f = fs.readdirSync(i)[0];
fs.writeFileSync(`${process.env.MAKEFUN_OUTPUT_DIR || "/output"}/${f.slice(0, -3)}.out`, fs.readFileSync(`${i}/${f}`, "utf8").replace(/([^\n]+)\n?/g, (_, l) => [...l].reverse().join("") + "\n"));

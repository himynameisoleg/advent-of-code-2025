import fs from "fs";
import path from "path";

export function readInput(dir: string, file = "input.txt"): string[] {
  return fs.readFileSync(path.join(dir, file), "utf-8").trimEnd().split("\n");
}

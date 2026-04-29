// bun A.ts < A.txt
import * as fs from "fs";

const main = (input: string) => {
  const lines = input.trim().split("\n");

  const [H, W] = lines[0]!.split(" ").map(Number);

  const grid = lines.slice(1).map(line => line.split(""));

  // ここに処理を記述
}

main(fs.readFileSync("/dev/stdin", "utf8"));

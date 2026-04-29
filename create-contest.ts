#!/usr/bin/env bun
import * as fs from "fs";
import * as path from "path";
import { createInterface } from "readline";

const PROBLEMS = ["A", "B", "C", "D", "E", "F", "G"] as const;

const question = (prompt: string): Promise<string> => {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(prompt, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
};

const main = async () => {
  const contestNumber = await question("コンテスト番号を入力してください: ");

  if (!contestNumber) {
    console.error("エラー: コンテスト番号を入力してください");
    process.exit(1);
  }

  const contestDir = path.join(
    import.meta.dir,
    "contests",
    `${contestNumber}-ABC`
  );

  if (fs.existsSync(contestDir)) {
    console.error(`エラー: ${contestDir} は既に存在します`);
    process.exit(1);
  }

  const templatePath = path.join(import.meta.dir, "templates", "grid.ts");
  const template = fs.readFileSync(templatePath, "utf8");

  fs.mkdirSync(contestDir, { recursive: true });

  for (const problem of PROBLEMS) {
    const tsPath = path.join(contestDir, `${problem}.ts`);
    const txtPath = path.join(contestDir, `${problem}.txt`);
    fs.writeFileSync(tsPath, `// bun ${problem}.ts < ${problem}.txt\n${template}`);
    fs.writeFileSync(txtPath, "");
  }

  const absoluteDir = path.resolve(contestDir);
  console.log(`✓ ${absoluteDir} を作成しました`);
  console.log(`  - ${PROBLEMS.join(".ts, ")}.ts`);
  console.log(`  - ${PROBLEMS.join(".txt, ")}.txt`);
  console.log(`cd ${absoluteDir}`);
};

main();

# atcoder-template

このプロジェクトは、AtCoder Beginner Contest (ABC) の解答用ファイルと入力用ファイルをまとめて作成するための競プロ用テンプレートです。

コンテスト番号を入力すると、`contests/{番号}-ABC/` 配下に A〜G 問題分の TypeScript ファイルと入力テキストファイルを自動生成します。

初回だけ以下のinstallを行ってください

```bash
bun install
```

## コンテストテンプレート作成

コンテスト番号を入力して、A〜G問題用の grid テンプレートを一括作成する:

```bash
bun run create-contest
```

プロンプトでコンテスト番号（例: 447）を入力すると、`contests/{番号}-ABC/` に以下が作成されます:
- A.ts 〜 G.ts  ：回答
- A.txt 〜 G.txt：問題の入力

`bun run create-contest`実行後は、コンテストのディレクトリに移動してください
(cd contests/000-ABC)

---

This project was created using `bun init` in bun v1.2.15. [Bun](https://bun.sh) is a fast all-in-one JavaScript runtime.

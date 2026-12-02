# 使い方ガイド

## 必要なもの

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/)

## 1. リポジトリをクローンする

```bash
git clone <このリポジトリのURL>
cd github-handson-demo
```

## 2. サンプルプログラムを実行する

```bash
node src/index.js
```

次のように表示されれば成功です。

```
Hello GitHub Handson
```

## 3. 変更してみる

1. 作業用ブランチを作成します。

   ```bash
   git switch -c my-change
   ```

2. `src/index.js` などのファイルを編集します。
3. 変更をコミットしてプッシュします。

   ```bash
   git add .
   git commit -m "変更内容を書く"
   git push -u origin my-change
   ```

4. GitHub 上でプルリクエストを作成します。

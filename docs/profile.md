# プロフィール機能

`src/profile.js` は、プロフィール情報を作成して表示するサンプルです。

## 実行方法

```bash
node src/profile.js
```

実行結果:

```
名前: GitHub 太郎
役割: ハンズオン参加者
自己紹介: GitHub の使い方を練習しています。
```

## 関数

| 関数 | 説明 |
| --- | --- |
| `createProfile(name, role, bio)` | 名前・役割・自己紹介からプロフィールオブジェクトを作成します |
| `formatProfile(profile)` | プロフィールを表示用の文字列に整形します |

## カスタマイズ

`src/profile.js` の `createProfile(...)` に渡している値を自分の名前や自己紹介に書き換えて、実行してみましょう。

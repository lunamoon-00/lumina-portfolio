# Lumina Portfolio

AIエンジニアリング × AIクリエイティブのポートフォリオサイト。
ファッション誌の誌面のような作りで、ENGINEERING 号 / CREATIVE 号を切り替えて、開発の実績と映像の実績を見せる。

## 使っている技術

| 道具 | 使いどころ |
|---|---|
| Next.js（App Router） | ページをあらかじめ作っておき、速く表示する |
| TypeScript | 載せる中身（数字・作品）に型を付け、書き間違いを防ぐ |
| Tailwind CSS | スタイルの土台 |
| SVG | リボン・ちょうちょ・飾り線を、画像ではなく線で描く |
| next/font | フォントをサイト内から配信する |
| Vercel | 公開 |

## ファイルの場所

| ファイル | 中身 |
|---|---|
| `lib/content.ts` | トップページの数字・作品・説明文（文章を直すときはここ） |
| `lib/profile.ts` | ABOUT・HOW I BUILD ページの中身 |
| `components/Magazine.tsx` | トップページの誌面（表紙・特集・作品など） |
| `components/SubPage.tsx` | サブページの外枠 |
| `components/Ornaments.tsx` | 飾りの部品（リボン・ちょうちょ・飾り線） |
| `components/Effects.tsx` | 動き（号の切り替え・スクロール演出・作品の説明・カーソル） |
| `app/globals.css` | 見た目 |

## 手元で動かす

```bash
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開く。

## これからやること

- Midjourney の写真に差し替え（ENGINEERING 号の表紙・特集、開発の作品の仮の絵）

// すべてのページの外枠。フォントの読み込みと、<html>・<body> の設定をする
import type { Metadata } from 'next';
import { Italiana, Jacquard_24, Pinyon_Script, Shippori_Mincho, Zen_Kaku_Gothic_New, Cormorant_Garamond, Antonio } from 'next/font/google';
import { MODE_KEY } from '@/lib/mode';
import './globals.css';

// next/font：Googleのフォントを、このサイトの中に置いて配信する（表示が速く、Googleに通信しない）。
// variable に書いた名前の CSS変数ができ、globals.css から var(--font-〇〇) で使える。
// 日本語のフォントは文字数が多く、先読み（preload）すると重いので preload: false にしている。
const italiana = Italiana({ weight: '400', subsets: ['latin'], variable: '--font-italiana' });          // 細いキャピタルの英字
const jacquard = Jacquard_24({ weight: '400', subsets: ['latin'], variable: '--font-jacquard' });        // ゴシック体の英字（誌名・大見出し）
const pinyon = Pinyon_Script({ weight: '400', subsets: ['latin'], variable: '--font-pinyon' });          // 筆記体
const cormorant = Cormorant_Garamond({ weight: '400', style: 'italic', subsets: ['latin'], variable: '--font-cormorant' }); // 一言の英文
const antonio = Antonio({ weight: '200', subsets: ['latin'], variable: '--font-antonio' });             // 写真の上の細い英字
const mincho = Shippori_Mincho({ weight: ['500', '600', '800'], variable: '--font-mincho', preload: false });
const gothic = Zen_Kaku_Gothic_New({ weight: ['400', '500', '700'], variable: '--font-gothic', preload: false });

export const metadata: Metadata = {
  title: 'Lumina — AI Engineering × AI Creative',
  description: '福祉の現場を知るエンジニアとして、現場で使い続けられる業務システムをAIでつくっています。AIアイドル「I♥DOLL」などの映像制作も。',
};

// sessionStorage の MODE_KEY を読み、前に選んだ号（モード）を、画面が描かれる前に反映する
const MODE_SCRIPT = `(function(){try{var m=sessionStorage.getItem("${MODE_KEY}");if(m==="creative")document.documentElement.setAttribute("data-mode",m)}catch(e){}})()`;

const fontVars = [italiana, jacquard, pinyon, cormorant, antonio, mincho, gothic].map((f) => f.variable).join(' ');

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // data-mode：いまの号（モード）。スクリプトが engineering / creative を切り替える
    // suppressHydrationWarning：下の小さなスクリプトが data-mode を書き換えても、React がエラー扱いしないようにする
    <html lang="ja" data-mode="engineering" className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MODE_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

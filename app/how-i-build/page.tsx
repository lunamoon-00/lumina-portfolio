// HOW I BUILD：仕事の進め方（ヒアリングから、導入・改善まで）と、道具の選び方
import type { Metadata } from 'next';
import { SubPage, PageHead, Block } from '@/components/SubPage';
import { steps, toolbox } from '@/lib/profile';

export const metadata: Metadata = {
  title: 'HOW I BUILD — Lumina',
  description: '現場の話を聞くところから、Claude Code での実装、導入後の計測と改善まで。業務の仕組み化の進め方。',
};

const pad2 = (n: number) => String(n).padStart(2, '0');

export default function HowIBuildPage() {
  return (
    <SubPage current="/how-i-build">
      <PageHead
        folio="HOW I BUILD — LUMINA"
        title={<>How I<i>build</i></>}
        poem="Listen first, then build with care."
        head={<>現場の話を聞くことから、<br />はじめます。</>}
        lead={<>いいシステムは、いいコードより先に「現場の困りごとを正しくつかむこと」から生まれると考えています。ヒアリングから導入・改善まで、一人で一貫して担当しています。</>}
      />

      <Block en="PROCESS" ja="仕組みができるまで" no="01" title="5つのステップ">
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.en}>
              <div className="sno"><b>{pad2(i + 1)}</b><span>{s.en}</span></div>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p className="ex"><small>EXAMPLE</small>{s.example}</p>
              </div>
            </li>
          ))}
        </ol>
      </Block>

      <Block en="TOOLBOX" ja="道具の選び方" no="02" title="作るものに合わせて選ぶ">
        <ol className="cards">
          {toolbox.map((t, i) => (
            <li key={t.title}>
              <span className="cno">{pad2(i + 1)}</span><h3>{t.title}</h3><p>{t.text}</p>
              <p className="items">{t.items.join('・')}</p>
            </li>
          ))}
        </ol>
      </Block>

      <Block en="THIS SITE" ja="このサイトのこと" no="03" title={<>このサイトも、<br />Claude Code と作りました。</>}>
        <div className="story">
          <p>雑誌のような誌面をイメージして、1枚のHTMLで試作をつくり、見た目と動きを何度も直してから、Next.js と TypeScript に移しました。リボンやちょうちょの飾りは、画像ではなくSVG（線で描く図形）で描いています。</p>
          <p>コードはすべて公開しています。</p>
        </div>
        <div className="links more">
          <a href="https://github.com/lunamoon-00/lumina-portfolio" target="_blank" rel="noopener"><span><small>SOURCE CODE</small><b>GitHub で見る</b></span><i>↗</i></a>
        </div>
      </Block>
    </SubPage>
  );
}

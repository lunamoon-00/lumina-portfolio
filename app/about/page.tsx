// ABOUT：自己紹介（経歴・スキル・大事にしていること）
import type { Metadata } from 'next';
import { SubPage, PageHead, Block } from '@/components/SubPage';
import { career, facts, skills, values } from '@/lib/profile';

export const metadata: Metadata = {
  title: 'ABOUT — Lumina',
  description: '福祉・医療の現場で対人支援を経験し、いまは生成AIで業務を仕組み化するエンジニア。経歴・スキル・大事にしていること。',
};

const pad2 = (n: number) => String(n).padStart(2, '0');

export default function AboutPage() {
  return (
    <SubPage current="/about">
      <PageHead
        folio="ABOUT — LUMINA"
        title={<>About<i>me</i></>}
        poem="Nice to meet you, dear."
        head={<>現場を知っているから、<br />使われる仕組みをつくれる。</>}
        lead={<>Luminaです。福祉・医療の現場で対人支援の仕事を経験したあと、2025年10月に生成AIを学び始めました。いまは業務委託で9社と取引し、AIを使った業務システムの開発と、AI映像の制作をしています。</>}
      />

      <Block en="FACTS" ja="数字で見る、わたし" no="01">
        <div className="nums">
          {facts.map((f) => (
            <div className="num" key={f.value}><b>{f.value}</b><p style={{ whiteSpace: 'pre-line' }}>{f.label}</p></div>
          ))}
        </div>
      </Block>

      <Block en="STORY" ja="はじまり" no="02" title={<>「スキルが足りない」から<br />始まりました。</>}>
        <div className="story">
          <p>趣味で触り始めたAIが大好きになり、「仕事にしたら、ずっとAIを触っていられる」と思ってAIスクールの仕事に応募しました。勉強を始めて、まだ3か月のころです。</p>
          <p className="quote">「熱意はあるけど、スキルが足りない」</p>
          <p>面接ではそう言われました。「努力で追いつきます」と伝えて採用していただき、働き始める前に、1日10時間かけてスクールの教材をすべて学びました。</p>
          <p>いまは教材をつくる側として、専門知識のない方にもAIの使い方を伝えています。言ったことは、行動で証明する。それが、わたしの仕事のやり方です。</p>
        </div>
      </Block>

      <Block en="CAREER" ja="経歴" no="03">
        <ol className="timeline">
          {career.map((c) => (
            <li key={c.title} className={c.now ? 'now' : undefined}>
              <time>{c.when}</time>
              <div>
                <h3>{c.title}</h3>
                {c.text && <p>{c.text}</p>}
                {c.points && <ul>{c.points.map((p) => <li key={p}>{p}</li>)}</ul>}
              </div>
            </li>
          ))}
        </ol>
      </Block>

      <Block en="SKILLS" ja="使える技術・道具" no="04">
        <dl className="skills">
          {skills.map((s) => (
            <div key={s.group}><dt>{s.group}</dt><dd>{s.items.join('・')}</dd></div>
          ))}
        </dl>
      </Block>

      <Block en="VALUES" ja="大事にしていること" no="05">
        <ol className="cards">
          {values.map((v, i) => (
            <li key={v.title}><span className="cno">{pad2(i + 1)}</span><h3>{v.title}</h3><p>{v.text}</p></li>
          ))}
        </ol>
      </Block>

      <Block en="LICENSE" ja="資格" no="06">
        <p className="body">JADP認定 上級心理カウンセラー</p>
      </Block>
    </SubPage>
  );
}

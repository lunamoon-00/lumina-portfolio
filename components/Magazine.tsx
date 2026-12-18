// トップページの誌面。表紙 → 巻頭のことば → もくじ → 特集 → 数字 → 作品 → プロフィール → お問い合わせ
// 号（モード）ごとに出し分ける部分は data-m="eng" / "cre" を付ける（CSS がもう片方を隠す）
/* eslint-disable @next/next/no-img-element -- 外部の画像（YouTube）をそのまま出すため */
import { numbers, works, mailto, gmail, CONTACT_EMAIL } from '@/lib/content';
import { CopyMail } from './CopyMail';
import { Dec, Tag } from './Ornaments';

const COVER_IMG = 'https://i.ytimg.com/vi/QbhDjxC6-uI/maxresdefault.jpg';

/* ============ 表紙 ============ */
export function Cover() {
  return (
    <section className="stage">
      <svg className="ribbon r1" viewBox="0 0 300 200" aria-hidden="true"><use href="#ribbon" /></svg>
      <svg className="ribbon r2" viewBox="0 0 300 200" aria-hidden="true"><use href="#ribbon" /></svg>
      <svg className="strand" viewBox="0 0 120 600" preserveAspectRatio="none" aria-hidden="true"><use href="#strand" /></svg>
      <i className="pearl" style={{ left: '8%', top: '22%' }} /><i className="pearl s" style={{ left: '31%', top: '14%' }} />
      <i className="pearl" style={{ right: '9%', top: '18%' }} /><i className="pearl s" style={{ right: '24%', bottom: '12%' }} />
      <i className="pearl" style={{ left: '22%', bottom: '9%' }} /><i className="pearl s" style={{ right: '6%', top: '62%' }} />

      <div className="side l">
        <p className="folio">VOL.01 — WINTER 2026</p>
        <p className="no">01<sup>ISSUE</sup></p>
        <p className="poem">Sweet on the outside,<br />logical on the inside.</p>
        <h2 data-m="eng"><small>FEATURE</small>現場の1時間を、<br />3分にする仕組み。</h2>
        <h2 data-m="cre"><small>FEATURE</small>ゼロから立ち上げた、<br />AIアイドルの物語。</h2>
      </div>

      <div className="stampwrap">
        <div className="cover">
          <div className="photo eng" data-m="eng"><img src="/img/eng-cover.jpg" alt="水色のレースのドレスで、ノートPCに向かう女の子" /></div>
          <div className="photo" data-m="cre"><img src={COVER_IMG} alt="AIアイドル I♥DOLL" /></div>
          <div className="glitter" aria-hidden="true" />
          <h1 className="title">Lumina</h1>
          <p className="invite">I INVITE YOU TO<br />MY LITTLE AI WORLD.</p>
          <p className="tate" data-m="eng"><span>現場にやさしい、</span>AIの仕組み図鑑</p>
          <p className="tate" data-m="cre"><span>甘くて、せつない、</span>AIの映像絵本</p>
          <svg className="bf b1" aria-hidden="true"><use href="#bfly" /></svg>
          <svg className="bf b2" aria-hidden="true"><use href="#bfly" /></svg>
          <span className="stamp" aria-hidden="true">創刊号</span>
          <div className="foot">
            <p className="phrase" data-m="eng">Sweet Automation</p>
            <p className="phrase" data-m="cre">Poupée Japonaise</p>
            <svg className="orn" viewBox="0 0 360 40" aria-hidden="true"><use href="#orn" /></svg>
            <p className="blurb" data-m="eng">福祉施設に、7件の業務システムを導入。<br />現場の1時間を、3分にしました。</p>
            <p className="blurb" data-m="cre">AIアイドル「I♥DOLL」を、ひとりで立ち上げ。<br />直近1年で、11.4万回見られています。</p>
          </div>
        </div>
      </div>

      <div className="side r">
        <p className="folio">COVER STORY</p>
        <ol data-m="eng"><li>福祉施設の業務システム<span>P.04</span></li><li>SkillScope<span>P.06</span></li><li>申告ノート<span>P.06</span></li><li>動画制作の自動化<span>P.06</span></li></ol>
        <ol data-m="cre"><li>I♥DOLL<span>P.04</span></li><li>オリジナルMV<span>P.06</span></li><li>短編AIドラマ<span>P.06</span></li><li>AI LIVE SYSTEM<span>P.06</span></li></ol>
      </div>
      <p className="scroll">SCROLL</p>
    </section>
  );
}

/* ============ 巻頭のことば ============ */
export function EditorsNote() {
  return (
    <section className="sec">
      <div className="row rise">
        <Tag en="EDITOR'S NOTE" ja="はじめに" no="02" />
        <div>
          <p className="disp">Hello<i>dear</i></p>
          <Dec poem="Welcome to my little world of AI." />
          <div className="note">
            <p className="mhead" data-m="eng">現場を知っているから、<br />使われる仕組みをつくれる。</p>
            <p className="mhead" data-m="cre">好きな世界観を、<br />AIで、ひとつの作品に。</p>
            <p className="body">福祉・医療の現場で対人支援を経験したあと、2025年10月に生成AIを学び始めました。いまは業務委託で9社と取引し、AIを使った業務システムの開発と、AI映像の制作をしています。</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ もくじ ============ */
const TOC = [
  { href: '/#feature', p: 'P.04', en: 'FEATURE', eng: '現場の1時間を、3分に', cre: 'ゼロから、11.4万回' },
  { href: '/#numbers', p: 'P.05', en: 'NUMBERS', ja: '数字で見る、わたし' },
  { href: '/#works', p: 'P.06', en: 'WORKS', ja: '作品集' },
  { href: '/#profile', p: 'P.07', en: 'PROFILE', ja: 'プロフィール' },
  { href: '/how-i-build', p: 'P.08', en: 'HOW I BUILD', ja: '仕事の進め方' },
  { href: '/#contact', p: 'P.09', en: 'CONTACT', ja: 'お問い合わせ' },
];

export function Contents() {
  return (
    <section className="sec" id="contents">
      <div className="row rise">
        <Tag en="CONTENTS" ja="もくじ" no="03" />
        <div>
          <p className="disp">Contents</p>
          <Dec poem="Turn the page, slowly." />
          <nav className="toc">
            {TOC.map((t) => (
              <a key={t.href} href={t.href}>
                <span className="p">{t.p}</span>
                {t.ja ? <b>{t.ja}</b> : <><b data-m="eng">{t.eng}</b><b data-m="cre">{t.cre}</b></>}
                <small>{t.en}</small>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}

/* ============ 特集 ============ */
export function Feature() {
  return (
    <section className="sec" id="feature">
      <div className="row rise">
        <Tag en="FEATURE" ja="巻頭特集" no="04" />
        <div>
          <div className="feature" data-m="eng">
            <div>
              <div className="stampbox"><div className="ph clip"><img src="/img/eng-feature.jpg" alt="レースの手袋でスマホのチェックリストを持つ手" /></div></div>
              <p className="cap-line"><span>WELFARE SYSTEM</span><span>PHOTO COMING SOON</span></p>
            </div>
            <div>
              <p className="kicker">ENGINEERING / WELFARE</p>
              <p className="mhead">現場の1時間を、<br />3分に。</p>
              <p className="body">清掃の現場で写真を撮り、事業所に戻ってExcelに入力し、Slackに投稿する。この流れを、現場でボタン1つで終わる仕組みに変えました。福祉の現場で3年働いたから分かる「本当に必要な情報」を設計に入れています。最初の1件から信頼をいただき、7件のシステム開発につながりました。</p>
              <div className="chips"><span>ヒアリング</span><span>現地訪問</span><span>要件定義</span><span>設計・実装</span><span>導入・運用</span></div>
            </div>
          </div>
          <div className="feature" data-m="cre">
            <div>
              <div className="stampbox"><div className="ph clip"><img src={COVER_IMG} alt="I♥DOLL のMV" /></div></div>
              <p className="cap-line"><span>I♥DOLL — MUSIC VIDEO</span><span>YOUTUBE</span></p>
            </div>
            <div>
              <p className="kicker">CREATIVE / ORIGINAL IP</p>
              <p className="mhead">ゼロから、<br />11.4万回。</p>
              <p className="body">AIアイドル「I♥DOLL」を、企画・世界観・5人のキャラクター・作詞・AI音楽・MV・短編ドラマ・YouTube運用まで、ひとりで立ち上げました。直近1年で11.4万回の視聴、177人のチャンネル登録につながっています。</p>
              <div className="chips"><span>企画・世界観</span><span>キャラクター設計</span><span>作詞・AI音楽</span><span>MV・短編ドラマ</span><span>分析・改善</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ 数字 ============ */
export function Numbers() {
  return (
    <section className="sec" id="numbers">
      <div className="row rise">
        <Tag en="NUMBERS" ja="数字で見る、わたし" no="05" />
        <div>
          <p className="disp">In<i>numbers</i></p>
          <Dec poem="Small steps, honestly counted." />
          {(['eng', 'cre'] as const).map((m) => (
            <div className="nums" data-m={m} key={m}>
              {numbers.filter((n) => n.mode === m).map((n) => (
                <div className="num" key={n.unit}>
                  <b data-count={n.value} data-pre={n.prefix} data-suf={n.suffix}>0</b>
                  <span>{n.unit}</span>
                  <p>{n.text}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ 作品（ルックブック） ============ */
export function Works() {
  return (
    <section className="sec" id="works">
      <div className="row rise">
        <Tag en="WORKS" ja="作品集" no="06" />
        <div>
          <p className="disp">Lookbook</p>
          <Dec poem="Every work, made with love and logic." />
          <div className="looks" id="looks">
            {works.map((w, i) => (
              // 番号と「大きく出す・段ちがい」のクラスは、見えている作品だけで数えて、スクリプトが付ける
              <article className="look rise" data-i={i} data-m={w.mode} tabIndex={0} key={w.title} aria-label={`${w.title}の詳しい説明を開く`}>
                <div className="ph clip">{w.img ? <img src={w.img} alt="" loading="lazy" /> : <div className="art"><b>{w.art}</b></div>}</div>
                <div className="meta">
                  <span className="n">00</span>
                  <div><p className="k">{w.meta}</p><h3>{w.title}</h3><p className="st">{w.card[0]}　{w.card[1]}</p></div>
                  <span className="go">READ <i>→</i></span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ プロフィール ============ */
export function Profile() {
  return (
    <section className="sec" id="profile">
      <div className="row rise">
        <Tag en="PROFILE" ja="プロフィール" no="07" />
        <div className="prof">
          <div>
            <p className="nm">Lumina</p>
            <p className="rl">AI ENGINEER × AI CREATOR</p>
            <dl>
              <div><dt>WORK</dt><dd>フリーランス（業務委託で9社と取引）</dd></div>
              <div><dt>SINCE</dt><dd>2025年10月にAIを学び始める</dd></div>
              <div><dt>CAREER</dt><dd>福祉事業所の立ち上げ・リーダー（約3年）、医療事務、ライター</dd></div>
              <div><dt>SKILLS</dt><dd>Python・TypeScript・AWS・Google Cloud・Supabase・LLM API・n8n・Claude Code</dd></div>
              <div><dt>LICENSE</dt><dd>上級心理カウンセラー（JADP）</dd></div>
            </dl>
            <div className="links more">
              <a href="/about"><span><small>ABOUT</small><b>経歴と、大事にしていること</b></span><i>→</i></a>
              <a href="/how-i-build"><span><small>HOW I BUILD</small><b>仕事の進め方</b></span><i>→</i></a>
            </div>
          </div>
          <div className="qa">
            <div><p className="q"><span>Q.01</span>AIを仕事にしたきっかけは？</p><p className="a">趣味で触り始めたAIが大好きになって、「仕事にしたら、ずっとAIを触っていられる」と思ったから。面接では「熱意はあるけど、スキルが足りない」と言われて、働き始める前に1日10時間かけて教材をぜんぶ学びました。</p></div>
            <div><p className="q"><span>Q.02</span>仕事でいちばん大事にしていることは？</p><p className="a">理由まで伝えること。「なぜそうするのか」が分かれば、手順書にない場面でも自分で判断できるから。</p></div>
            <div><p className="q"><span>Q.03</span>AIとの付き合い方は？</p><p className="a">AIは優秀で、大好きな道具。でも、責任を負うのは人間です。最後のチェックは必ず自分でします。</p></div>
            <div><p className="q"><span>Q.04</span>作るときの進め方は？</p><p className="a">まず現場の話を聞くこと。いつも使っているSlackやExcelの中に組み込んで、入れる前と後の作業時間を必ず計ります。</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ お問い合わせ（サブページの最後にも使う） ============ */
export function Contact({ no = '08' }: { no?: string }) {
  return (
    <section className="sec" id="contact">
      <div className="row rise">
        <Tag en="CONTACT" ja="お問い合わせ" no={no} />
        <div>
          <p className="disp">Love<i>letter</i></p>
          <Dec poem="Write to me, anytime." />
          <div className="contact">
            <p className="mhead">いっしょに、<br />すてきな仕組みを。</p>
            <div>
              <div className="links">
                <a href={gmail('【採用・業務委託】ポートフォリオを拝見しました')} target="_blank" rel="noopener noreferrer"><span><small>FOR RECRUITERS</small><b>採用・業務委託のご連絡</b></span><i>→</i></a>
                <a href={gmail('【ご相談】MV・映像・仕組み化について')} target="_blank" rel="noopener noreferrer"><span><small>FOR CLIENTS</small><b>MV・映像・仕組み化のご相談</b></span><i>→</i></a>
              </div>
              <p className="mail">{CONTACT_EMAIL}</p>
              <p className="mail-alt">
                <CopyMail email={CONTACT_EMAIL} />
                <a href={mailto('ポートフォリオを拝見しました')}>メールアプリで開く</a>
              </p>
              <p className="mail-note">ボタンを押すと、Gmailの作成画面が開きます。ほかのメールを使うときは、アドレスをコピーしてください。</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ 最後の大きな誌名 ============ */
export function Footer() {
  return (
    <footer>
      <p className="word">LUMINA</p>
      <div className="foot"><span>© 2026 LUMINA</span><span>MADE WITH CLAUDE CODE</span></div>
    </footer>
  );
}

/* ============ 画面の上に重なるもの（作品の説明・ページめくり・カーソル） ============ */
export function Overlays() {
  return (
    <>
      <div className="paper" aria-hidden="true" />
      <div id="turn" aria-hidden="true"><p>NEXT ISSUE<b id="turnTitle">Creative</b></p></div>
      <div className="cursor" id="cursor" aria-hidden="true">VIEW</div>
      <div id="case" role="dialog" aria-modal="true" aria-label="作品の詳細">
        <div className="sheet"><button className="close" id="caseClose" aria-label="閉じる">×</button><div id="caseBody" /></div>
      </div>
    </>
  );
}

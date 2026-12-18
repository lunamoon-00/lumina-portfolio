// 上に固定されるメニュー。誌名・号（モード）の切り替え・ページへのリンク
// ページをまたぐリンクは、ふつうの <a> にしている（ページを読み込み直して、動きのスクリプトを最初から始めるため）
/* eslint-disable @next/next/no-html-link-for-pages -- 上の理由で、わざと <Link> を使っていない */

const LINKS = [
  { href: '/#works', label: 'WORKS' },
  { href: '/how-i-build', label: 'HOW I BUILD' },
  { href: '/about', label: 'ABOUT' },
  { href: '/#contact', label: 'CONTACT' },
];

/**
 * @param current いま開いているページ
 * @param onHero  表紙（濃い色の面）の上にあるか。トップページだけ true にして、最初は白い文字で出す
 */
export function Nav({ current, onHero = false }: { current?: '/how-i-build' | '/about'; onHero?: boolean }) {
  return (
    <header className={onHero ? 'top' : 'top solid'} data-hero={onHero ? '' : undefined}>
      <a href="/" className="mono"><i>L</i>LUMINA</a>
      <div className="issue-switch" role="group" aria-label="表示する号">
        <button data-set="engineering" aria-pressed="true">ENGINEERING</button>
        <span aria-hidden="true">&amp;</span>
        <button data-set="creative" aria-pressed="false">CREATIVE</button>
      </div>
      <nav className="menu">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} aria-current={l.href === current ? 'page' : undefined}>{l.label}</a>
        ))}
      </nav>
    </header>
  );
}

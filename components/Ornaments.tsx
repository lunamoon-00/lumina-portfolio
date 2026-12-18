// 飾りの部品（ちょうちょ・リボンの区切り線・線画のリボン・ゆれるリボン）。
// <symbol> として一度だけ置き、使う場所では <use href="#〇〇"> で呼び出す。

export function OrnamentDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <symbol id="bfly" viewBox="0 0 40 32">
        <g style={{ fill: 'var(--bf)' }} fillOpacity=".85" stroke="#fff" strokeWidth=".9" strokeLinejoin="round">
          <path d="M20 15C14 3 2 1 3 9c1 6 9 8 17 6z" /><path d="M20 15C26 3 38 1 37 9c-1 6-9 8-17 6z" />
          <path d="M20 16c-8 2-14 8-10 12 4 3 8-4 10-12z" /><path d="M20 16c8 2 14 8 10 12-4 3-8-4-10-12z" />
        </g>
        <path d="M20 9v15M20 9c-1-3-3-5-5-6M20 9c1-3 3-5 5-6" stroke="#fff" strokeWidth="1" fill="none" strokeLinecap="round" />
      </symbol>
      <symbol id="orn" viewBox="0 0 360 40">
        <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
          <path id="ornHalf" d="M6 22H58c18 0 26-12 40-10 12 2 12 16 1 16-8 0-8-9 0-9M100 22c20 4 36 0 58 0" />
          <use href="#ornHalf" transform="translate(360 0) scale(-1 1)" />
        </g>
        <path fill="currentColor" d="M180 21c-6-9-16-9-15-2 1 7 9 5 15 2zm0 0c6-9 16-9 15-2-1 7-9 5-15 2zm-1 1-5 11 4-1 2-7zm2 0 5 11-4-1-2-7z" />
        <circle cx="180" cy="21" r="2.6" fill="currentColor" />
        <circle cx="30" cy="22" r="2" fill="currentColor" /><circle cx="330" cy="22" r="2" fill="currentColor" />
      </symbol>
      <symbol id="ribbon" viewBox="0 0 300 200">
        <g fill="none" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round">
          <path d="M150 70C120 30 70 30 78 62c6 24 48 20 72 8z" fill="rgba(255,255,255,.08)" />
          <path d="M150 70c30-40 80-40 72-8-6 24-48 20-72 8z" fill="rgba(255,255,255,.08)" />
          <path d="M146 66c-16-12-38-16-52-8M154 66c16-12 38-16 52-8" />
          <ellipse cx="150" cy="72" rx="9" ry="8" fill="rgba(255,255,255,.12)" />
          <path d="M145 79c-14 30 6 50-24 80-20 20-50 16-80 36M156 80c-12 32 8 54-22 84-20 20-48 18-74 34" />
          <path d="M155 79c22 26 14 54 42 72 24 16 54 10 84 36M163 76c26 24 18 50 44 66 22 14 52 8 86 30" />
        </g>
      </symbol>
      <symbol id="strand" viewBox="0 0 120 600">
        <g fill="none" stroke="#fff" strokeWidth="1.2">
          <path d="M40 0c60 80-40 160 20 240 50 70-50 150 0 230 30 50-10 90 10 130" />
          <path d="M56 0c60 82-38 162 22 242 50 70-48 148 2 228 30 50-8 90 12 130" />
        </g>
      </symbol>
    </svg>
  );
}

/** 見出しの下の、リボンの飾り線と一言の英文 */
export function Dec({ poem }: { poem: string }) {
  return (
    <div className="dec">
      <svg className="orn" viewBox="0 0 360 40" aria-hidden="true"><use href="#orn" /></svg>
      <p className="poem">{poem}</p>
    </div>
  );
}

/** 左の小さな見出し（英字・日本語・ページ番号） */
export function Tag({ en, ja, no }: { en: string; ja: string; no: string }) {
  return <p className="tag">{en}<small>{ja}</small><em>{no}</em></p>;
}

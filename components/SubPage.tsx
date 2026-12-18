// ABOUT・HOW I BUILD などのサブページの外枠。
// トップページと同じ誌面の作り（左に小さな見出し、右に本文）で、表紙の代わりに扉ページを置く
import type { ReactNode } from 'react';
import { Nav } from './Nav';
import { OrnamentDefs, Dec, Tag } from './Ornaments';
import { Contact, Footer, Overlays } from './Magazine';
import { Effects } from './Effects';

export function SubPage({ current, children }: { current: '/how-i-build' | '/about'; children: ReactNode }) {
  return (
    <>
      <OrnamentDefs />
      <Overlays />
      <Nav current={current} />
      <main className="subpage">
        {children}
        <Contact no="—" />
      </main>
      <Footer />
      <Effects />
    </>
  );
}

/** 扉ページ（大きな英字の見出し・一言・日本語の見出し・リード文） */
export function PageHead({ folio, title, poem, head, lead }: { folio: string; title: ReactNode; poem: string; head: ReactNode; lead: ReactNode }) {
  return (
    <header className="sec sub-head">
      <p className="folio">{folio}</p>
      <h1 className="disp">{title}</h1>
      <Dec poem={poem} />
      <div className="note">
        <p className="mhead">{head}</p>
        <p className="body">{lead}</p>
      </div>
    </header>
  );
}

/** サブページの1つの段（左に小さな見出し、右に中身） */
export function Block({ en, ja, no, title, children }: { en: string; ja: string; no: string; title?: ReactNode; children: ReactNode }) {
  return (
    <section className="sec">
      <div className="row rise">
        <Tag en={en} ja={ja} no={no} />
        <div>
          {title && <h2 className="mhead sub-title">{title}</h2>}
          {children}
        </div>
      </div>
    </section>
  );
}

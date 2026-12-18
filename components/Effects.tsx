'use client';
// 画面の動き（すべてのページで使う）。見た目は globals.css、動きはここ。
// ・号（モード）の切り替え：ページが1枚めくれて次の号へ
// ・スクロールで写真や文字が現れる・数字のカウントアップ
// ・作品の番号付け・作品の詳しい説明・「VIEW」カーソル（トップページだけ）
// ・表紙を過ぎたら、上のメニューに紙の色をしく（トップページだけ）
import { useEffect } from 'react';
import { works } from '@/lib/content';
import { MODE_KEY, type IssueMode } from '@/lib/mode';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const $ = <T extends Element = HTMLElement>(sel: string) => document.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string) => [...document.querySelectorAll<T>(sel)];

/** 作品の詳しい説明の中身をつくる（content.ts の文章は自分で書いたものなので、<strong> をそのまま使う） */
function caseHtml(i: number) {
  const w = works[i];
  const hero = w.img ? `<img src="${w.img}" alt="">` : `<div class="art"><b>${w.art ?? ''}</b></div>`;
  const blocks = w.blocks.map(([en, ja, b]) =>
    `<div class="blk"><h4>${en}<span>${ja}</span></h4>${Array.isArray(b) ? `<ul>${b.map((x) => `<li>${x}</li>`).join('')}</ul>` : `<p>${b}</p>`}</div>`).join('');
  const links = w.links ? `<div class="links">${w.links.map(([h, en, ja]) =>
    `<a href="${h}" target="_blank" rel="noopener"><span><small>${en}</small><b>${ja}</b></span><i>↗</i></a>`).join('')}</div>` : '';
  return `<div class="hero">${hero}</div>
    <div class="inner"><p class="k">${w.meta}</p><h3>${w.title}</h3>
    <p class="stat">${w.stat[0]}<small>${w.stat[1]}</small></p><p class="lead body">${w.lead}</p>
    ${blocks}
    <div class="tags">${w.tags.map((t) => `<span>${t}</span>`).join('')}</div>
    ${links}${w.note ? `<p class="fine">${w.note}</p>` : ''}</div>`;
}

export function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const off: (() => void)[] = [];
    const on = (t: EventTarget, type: string, fn: EventListener, opt?: AddEventListenerOptions) => {
      t.addEventListener(type, fn, opt); off.push(() => t.removeEventListener(type, fn, opt));
    };

    /* ---- 数字のカウントアップ ---- */
    const countUp = (el: HTMLElement) => {
      const to = Number(el.dataset.count), pre = el.dataset.pre ?? '', suf = el.dataset.suf ?? '';
      const t0 = performance.now(), dur = reduce ? 1 : 1700;
      const step = (now: number) => {
        const k = Math.min(1, (now - t0) / dur);
        el.textContent = pre + Math.round(to * (1 - Math.pow(1 - k, 4))).toLocaleString('en-US') + suf;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    /* ---- スクロールで現れる ---- */
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      e.target.querySelectorAll('.clip').forEach((c) => c.classList.add('in'));
      e.target.querySelectorAll<HTMLElement>('[data-count]').forEach((b) => { if (b.offsetParent) countUp(b); });
    }), { threshold: 0.12 });
    const observeAll = () => $$('.rise:not(.in), .clip:not(.in)').forEach((el) => io.observe(el));
    off.push(() => io.disconnect());

    /* ---- 作品：見えているものだけで番号をふり、1つめを大きく・右の列を少し下げる ---- */
    const looks = $('#looks');
    const renumber = () => {
      if (!looks) return;
      const shown = $$('#looks .look').filter((c) => getComputedStyle(c).display !== 'none');
      shown.forEach((c, k) => {
        const n = c.querySelector('.n'); if (n) n.textContent = String(k + 1).padStart(2, '0');
        c.classList.toggle('first', k === 0);
        c.classList.toggle('down', k > 0 && k % 2 === 0);
      });
    };

    /* ---- 号の切り替え ---- */
    const apply = (m: IssueMode) => {
      root.dataset.mode = m;
      $$('[data-set]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.set === m)));
      try { sessionStorage.setItem(MODE_KEY, m); } catch { /* 保存できなくても表示は切り替える */ }
      renumber(); observeAll();
      $$('.rise.in [data-count]').forEach((b) => { if (b.offsetParent) countUp(b); });
    };
    const turn = $('#turn'), turnTitle = $('#turnTitle');
    let busy = false;
    const setMode = async (m: IssueMode) => {
      if (busy || root.dataset.mode === m) return;
      if (reduce || !turn) { apply(m); return; }
      busy = true;
      if (turnTitle) turnTitle.textContent = m === 'creative' ? 'Creative' : 'Engineering';
      turn.classList.remove('out'); turn.classList.add('on');
      await wait(900); apply(m);
      await wait(400); turn.classList.add('out');
      await wait(850);
      turn.style.transition = 'none'; turn.classList.remove('on', 'out'); void turn.offsetWidth; turn.style.transition = '';
      busy = false;
    };
    $$('[data-set]').forEach((b) => on(b, 'click', () => setMode(b.dataset.set as IssueMode)));
    apply(root.dataset.mode === 'creative' ? 'creative' : 'engineering');

    /* ---- 作品の詳しい説明 ---- */
    const caseEl = $('#case'), caseBody = $('#caseBody');
    if (looks && caseEl && caseBody) {
      const open = (i: number) => {
        caseBody.innerHTML = caseHtml(i);
        caseEl.classList.add('open'); document.body.style.overflow = 'hidden';
        const sheet = caseEl.querySelector('.sheet'); if (sheet) sheet.scrollTop = 0;
        $<HTMLButtonElement>('#caseClose')?.focus();
      };
      const close = () => { caseEl.classList.remove('open'); document.body.style.overflow = ''; };
      on(looks, 'click', (e) => { const c = (e.target as Element).closest<HTMLElement>('.look'); if (c) open(Number(c.dataset.i)); });
      on(looks, 'keydown', (e) => {
        const ke = e as KeyboardEvent, c = (ke.target as Element).closest<HTMLElement>('.look');
        if (c && (ke.key === 'Enter' || ke.key === ' ')) { ke.preventDefault(); open(Number(c.dataset.i)); }
      });
      const btn = $('#caseClose'); if (btn) on(btn, 'click', close);
      on(caseEl, 'click', (e) => { if (e.target === caseEl) close(); });
      on(window, 'keydown', (e) => { if ((e as KeyboardEvent).key === 'Escape') close(); });

      /* 作品の写真の上では、丸い「VIEW」カーソル */
      const cur = $('#cursor');
      if (cur) {
        on(window, 'pointermove', (e) => { const p = e as PointerEvent; cur.style.left = p.clientX + 'px'; cur.style.top = p.clientY + 'px'; });
        on(looks, 'pointerover', (e) => cur.classList.toggle('on', !!(e.target as Element).closest('.ph')));
        on(looks, 'pointerleave', () => cur.classList.remove('on'));
      }
    }

    /* ---- 表紙を過ぎたら、上のメニューに紙の色をしく ---- */
    const head = $('header.top[data-hero]'), stage = $('.stage');
    if (head && stage) {
      const solid = () => head.classList.toggle('solid', scrollY > stage.offsetHeight - 80);
      on(window, 'scroll', solid, { passive: true }); solid();
    }

    return () => off.forEach((f) => f());
  }, []);
  return null;
}

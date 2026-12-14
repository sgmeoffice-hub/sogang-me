import type { ReactNode } from 'react';
import type { PopupView } from '@/lib/popup';

/** 팝업 본문 자동 꾸밈 — 관리자가 글만 써도 읽기 좋게.
 *  빈 줄 = 문단 나눔, 줄바꿈 = 줄바꿈, '- '·'• '·'· '·'1.' 로 시작하는 줄 = 목록, '※' 로 시작하는 줄 = 회색 참고 문구, **굵게**, 주소(http…)는 링크.
 *  HTML은 받지 않는다(문자 그대로 보임) — 관리자 실수나 붙여 넣은 서식이 사이트 모양을 깨지 않게. */
const BULLET = /^\s*([-•·*▪○◦])\s+/;
const NUMBER = /^\s*(\d{1,2})[.)]\s+/;

function inline(s: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*\n]+\*\*|https?:\/\/[^\s<>()]+[^\s<>().,!?])/g;
  let last = 0; let m: RegExpExecArray | null; let i = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const t = m[0];
    if (t.startsWith('**')) out.push(<strong key={`${key}-${i++}`} className="font-semibold text-sg-ink">{t.slice(2, -2)}</strong>);
    else out.push(<a key={`${key}-${i++}`} href={t} target="_blank" rel="noopener noreferrer" className="text-sg-cardinal underline underline-offset-2 break-all">{t}</a>);
    last = m.index + t.length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

export function PopupBody({ text }: { text: string }) {
  const blocks = text.replace(/\r\n?/g, '\n').trim().split(/\n[ \t]*\n+/);
  const out: ReactNode[] = [];
  blocks.forEach((block, bi) => {
    const lines = block.split('\n').map((l) => l.replace(/\s+$/, '')).filter((l) => l.trim());
    // 한 덩어리 안에서 '일반 줄'·'목록 줄'·'참고 줄'이 섞여 있을 수 있어 연속된 같은 종류끼리 묶는다
    let run: { kind: 'p' | 'ul' | 'ol' | 'note'; items: string[] } | null = null;
    const flush = () => {
      if (!run) return; const k = `b${bi}-${out.length}`; const r = run; run = null;
      if (r.kind === 'p') out.push(<p key={k}>{r.items.map((l, i) => <span key={i}>{i > 0 && <br />}{inline(l, `${k}-${i}`)}</span>)}</p>);
      else if (r.kind === 'note') out.push(<p key={k} className="text-[13px] text-sg-steel">{r.items.map((l, i) => <span key={i}>{i > 0 && <br />}{inline(l, `${k}-${i}`)}</span>)}</p>);
      else if (r.kind === 'ul') out.push(<ul key={k} className="space-y-1.5">{r.items.map((l, i) => <li key={i} className="relative pl-4"><span aria-hidden className="absolute left-0 top-[0.7em] w-1.5 h-1.5 rounded-full bg-sg-cardinal" />{inline(l.replace(BULLET, ''), `${k}-${i}`)}</li>)}</ul>);
      else out.push(<ol key={k} className="space-y-1.5">{r.items.map((l, i) => { const n = l.match(NUMBER)?.[1]; return <li key={i} className="relative pl-6"><span aria-hidden className="absolute left-0 top-0 font-semibold text-sg-cardinal tabular-nums">{n}.</span>{inline(l.replace(NUMBER, ''), `${k}-${i}`)}</li>; })}</ol>);
    };
    for (const l of lines) {
      const kind = BULLET.test(l) ? 'ul' : NUMBER.test(l) ? 'ol' : l.trim().startsWith('※') ? 'note' : 'p';
      if (!run || run.kind !== kind) { flush(); run = { kind, items: [] }; }
      run!.items.push(l.trim().startsWith('※') || kind === 'p' ? l.trim() : l);
    }
    flush();
  });
  return <div className="space-y-3 text-[15px] leading-[1.75] text-sg-gray11 break-keep">{out}</div>;
}

/** 팝업 카드(겉모양). 홈 팝업(PopupLayer)과 관리자 미리보기가 같은 모양을 쓴다. */
export function PopupCard({ p, locale, counter, onHide, onClose, titleId }: {
  p: PopupView; locale: 'ko' | 'en'; counter?: string; onHide?: () => void; onClose?: () => void; titleId?: string;
}) {
  const ko = locale === 'ko';
  const img = p.image ? <img src={p.image} alt={p.title || (ko ? '공지 이미지' : 'Notice image')} className="block w-full h-auto" /> : null;
  return (
    <div className="relative w-full max-w-[460px] max-h-[calc(100dvh-32px)] flex flex-col bg-white border-t-4 border-t-sg-cardinal shadow-[0_24px_60px_-12px_rgba(26,26,26,.45)]">
      {onClose && (
        <button type="button" onClick={onClose} aria-label={ko ? '닫기' : 'Close'} className="absolute right-2 top-2 z-10 w-9 h-9 grid place-items-center text-sg-steel hover:text-sg-ink" style={p.title ? undefined : { backgroundColor: 'rgba(255,255,255,.85)' }}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      )}
      {!p.title && counter && <span className="absolute left-2 top-2 z-10 px-2 py-1 text-[12px] text-white tabular-nums" style={{ backgroundColor: 'rgba(26,26,26,.6)' }}>{counter}</span>}
      {p.title && (
        <div className="px-6 pt-5 pb-3 pr-12 shrink-0">
          <p className="eyebrow !text-[12px]">{ko ? '공지' : 'Notice'}{counter ? <span className="ml-2 text-sg-steel font-normal tracking-normal">{counter}</span> : null}</p>
          <h2 id={titleId} className="mt-1 text-[19px] sm:text-[20px] font-bold leading-snug text-sg-ink break-keep">{p.title}</h2>
        </div>
      )}
      <div className="min-h-0 overflow-y-auto overscroll-contain">
        {img && (p.link && !p.body ? <a href={p.link} className="block">{img}</a> : img)}
        {p.body && <div className={`px-6 ${img ? 'pt-4' : 'pt-1'} pb-5`}><PopupBody text={p.body} /></div>}
      </div>
      {p.link && (
        <div className={`px-6 pb-5 shrink-0 ${!p.body ? 'pt-4' : ''}`}>
          <a href={p.link} className="btn-primary w-full justify-center !py-2.5 !text-[14.5px]">{p.linkLabel} <span aria-hidden>→</span></a>
        </div>
      )}
      {(onHide || onClose) && (
        <div className="flex items-stretch border-t border-sg-line bg-sg-mist text-[13px] shrink-0">
          {onHide && <button type="button" onClick={onHide} className="flex-1 px-4 py-3 text-left text-sg-steel hover:text-sg-ink">{ko ? '다시 보지 않기' : "Don't show again"}</button>}
          {onClose && <button type="button" onClick={onClose} className="px-5 py-3 font-semibold text-sg-ink border-l border-sg-line hover:bg-white">{ko ? '닫기' : 'Close'}</button>}
        </div>
      )}
    </div>
  );
}

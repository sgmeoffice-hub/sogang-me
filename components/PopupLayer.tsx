'use client';
import { useEffect, useRef, useState } from 'react';
import { PopupCard } from './PopupCard';
import { popupLive, type PopupView } from '@/lib/popup';

/** 홈 팝업 공지. 홈은 1시간 캐시되는 정적 페이지라 게시 기간은 여기(방문자 브라우저)서 판단하고, 서버는 끝나지 않은 팝업만 넘긴다.
 *  '다시 보지 않기' = 이 브라우저에 팝업 id와 수정 시각을 기억 → 관리자가 내용을 고치면 다시 뜬다. '닫기' = 이번 방문에서만.
 *  여러 개면 하나씩 차례로(닫으면 다음). 서버 렌더에는 아무것도 그리지 않는다(기억 여부는 브라우저만 안다). */
const KEY = (id: string) => `sgme-popup-hide:${id}`;

export default function PopupLayer({ popups, locale }: { popups: PopupView[]; locale: 'ko' | 'en' }) {
  const [queue, setQueue] = useState<PopupView[]>([]);
  const [total, setTotal] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const now = Date.now();
    const show = popups.filter((p) => {
      if (!popupLive({ enabled: true, start: p.start, end: p.end }, now)) return false;
      try { return localStorage.getItem(KEY(p.id)) !== p.version; } catch { return true; }
    });
    setQueue(show); setTotal(show.length);
  }, [popups]);

  const cur = queue[0];
  useEffect(() => {
    if (!cur) return;
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setQueue((q) => q.slice(1)); };
    window.addEventListener('keydown', onKey);
    boxRef.current?.focus();
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [cur]);

  if (!cur) return null;
  const close = () => setQueue((q) => q.slice(1));
  const hide = () => { try { localStorage.setItem(KEY(cur.id), cur.version); } catch { /* 저장 불가(사생활 보호 모드 등) — 이번만 닫힘 */ } close(); };
  const counter = total > 1 ? `${total - queue.length + 1} / ${total}` : undefined;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(26,26,26,.55)' }}
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div ref={boxRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby={cur.title ? 'sg-popup-title' : undefined} aria-label={cur.title ? undefined : (locale === 'ko' ? '공지' : 'Notice')}
        className="w-full max-w-[460px] flex justify-center" style={{ outline: 'none' }}>
        <PopupCard key={cur.id} p={cur} locale={locale} counter={counter} onHide={hide} onClose={close} titleId="sg-popup-title" />
      </div>
    </div>
  );
}

/** 홈 팝업 공지 (2026-12-12 학과 행정실 요청: 공지를 눈에 띄게 — 관리자 '팝업' 메뉴에서 만든다).
 *  저장 위치: site_settings key='popups' 한 행(value.items 배열) — 표를 새로 만들지 않아 스키마 변경(SQL 적용)이 필요 없다.
 *  이 키는 RLS상 관리자만 읽을 수 있으므로 홈은 서버에서 service-role로 읽는다(lib/data.ts getPopups). 서버·브라우저 양쪽에서 쓰는 순수 함수만 둔다. */
export const POPUP_KEY = 'popups';

export type Popup = {
  id: string;
  enabled: boolean;
  start: string | null;   // 'YYYY-MM-DD' — 한국 시간 그날 0시부터
  end: string | null;     // 'YYYY-MM-DD' — 한국 시간 그날 23:59:59까지
  title_ko: string | null; title_en: string | null;
  body_ko: string | null; body_en: string | null;   // 글: 빈 줄=문단, '- '·'1.' 줄=목록, '※' 줄=참고, **굵게** (PopupBody가 자동으로 꾸밈)
  image_url: string | null;
  link: string | null;                              // '자세히 보기' 버튼(예: 공지 게시글 주소)
  link_label_ko: string | null; link_label_en: string | null;
  sort_order: number;
  updated_at: string;                               // '다시 보지 않기'는 이 값까지 기억 — 내용을 고치면 다시 뜬다
};

/** 한국 시간 기준 오늘 'YYYY-MM-DD' */
export const kstToday = (now = Date.now()) => new Date(now + 9 * 3600e3).toISOString().slice(0, 10);
const startMs = (d: string) => Date.parse(`${d}T00:00:00+09:00`);
const endMs = (d: string) => Date.parse(`${d}T23:59:59.999+09:00`);

/** 켜져 있고 지금이 기간 안인가 */
export function popupLive(p: Pick<Popup, 'enabled' | 'start' | 'end'>, now = Date.now()) {
  if (!p.enabled) return false;
  if (p.start && now < startMs(p.start)) return false;
  if (p.end && now > endMs(p.end)) return false;
  return true;
}

/** 관리자 목록 표시용 상태 */
export function popupStatus(p: Popup, now = Date.now()): '꺼짐' | '예정' | '종료' | '게시 중' {
  if (!p.enabled) return '꺼짐';
  if (p.start && now < startMs(p.start)) return '예정';
  if (p.end && now > endMs(p.end)) return '종료';
  return '게시 중';
}

export type PopupView = { id: string; version: string; title: string; body: string; image: string | null; link: string | null; linkLabel: string; start: string | null; end: string | null };

/** 언어별로 보여 줄 내용. 영문 페이지는 영문 제목·내용이 있을 때만 띄운다(국문만 있는 공지가 영문 사이트에 한글로 뜨지 않게) — 그림만 있는 팝업은 두 언어 모두. */
export function popupView(p: Popup, locale: 'ko' | 'en'): PopupView | null {
  const en = locale === 'en';
  const title = ((en ? p.title_en : p.title_ko) || '').trim();
  const body = ((en ? p.body_en : p.body_ko) || '').trim();
  const hasKoText = !!((p.title_ko || '').trim() || (p.body_ko || '').trim());
  if (en && !title && !body && hasKoText) return null;
  if (!title && !body && !p.image_url) return null;
  const label = ((en ? p.link_label_en : p.link_label_ko) || '').trim() || (en ? 'Read more' : '자세히 보기');
  return { id: p.id, version: p.updated_at, title, body, image: p.image_url, link: p.link, linkLabel: label, start: p.start, end: p.end };
}

/** 링크는 사이트 안 주소('/ko/board/notice/123')나 http(s) 주소만 — javascript: 같은 것은 버린다 */
export function safeLink(s: string | null | undefined): string | null {
  const v = (s || '').trim();
  if (!v) return null;
  if (v.startsWith('/') && !v.startsWith('//')) return v;
  if (/^https?:\/\/[^\s]+$/i.test(v)) return v;
  if (/^me\.sogang\.ac\.kr\//i.test(v)) return `https://${v}`;
  return null;
}

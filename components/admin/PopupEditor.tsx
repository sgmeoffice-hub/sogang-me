'use client';
import { useState } from 'react';
import Uploader from './Uploader';
import TranslateButton from './TranslateButton';
import SubmitButton from './SubmitButton';
import { PopupCard } from '@/components/PopupCard';
import { popupView, safeLink, type Popup } from '@/lib/popup';

/** 관리자 '팝업' 편집 폼 + 실시간 미리보기(홈에 뜨는 것과 같은 PopupCard). 저장은 서버 액션 savePopup. */
/** '예시 문구 넣기' — 서식 규칙을 보여 주는 견본(내용은 관리자가 고쳐 쓴다) */
const SAMPLE = `알릴 내용을 첫 문단에 짧게 씁니다. 빈 줄을 넣으면 문단이 나뉩니다.

- 목록은 줄 앞에 - 를 붙입니다
- 두 번째 항목

1. 순서가 있으면 숫자와 점
2. 두 번째 단계

**강조할 문장은 별표 두 개로 감쌉니다**

※ 참고 문구는 ※ 로 시작하면 회색 작은 글씨가 됩니다.`;

const Label = ({ children, hint }: { children: React.ReactNode; hint?: string }) => (
  <span className="block text-[12.5px] font-semibold text-sg-ink">{children}{hint && <span className="ml-1.5 font-normal text-sg-steel">{hint}</span>}</span>
);

export default function PopupEditor({ p, today, defaultEnd, action }: { p?: Popup; today: string; defaultEnd: string; action: (fd: FormData) => void }) {
  const [v, setV] = useState({
    enabled: p ? p.enabled : true, start: p ? p.start || '' : today, end: p ? p.end || '' : defaultEnd, sort_order: String(p?.sort_order ?? 100),
    title_ko: p?.title_ko || '', title_en: p?.title_en || '', body_ko: p?.body_ko || '', body_en: p?.body_en || '',
    image_url: p?.image_url || '', link: p?.link || '', link_label_ko: p?.link_label_ko || '', link_label_en: p?.link_label_en || '',
  });
  const [lang, setLang] = useState<'ko' | 'en'>('ko');
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setV((s) => ({ ...s, [k]: e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value }));
  const linkBad = !!v.link.trim() && !safeLink(v.link);
  const view = popupView({ id: p?.id || 'new', enabled: true, start: null, end: null, title_ko: v.title_ko, title_en: v.title_en, body_ko: v.body_ko, body_en: v.body_en,
    image_url: v.image_url || null, link: safeLink(v.link), link_label_ko: v.link_label_ko, link_label_en: v.link_label_en, sort_order: 0, updated_at: '' }, lang);
  const uid = p?.id || 'new';

  return (
    <form action={action} className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px] bg-white border border-sg-line p-4 sm:p-5 text-[13.5px]">
      {p && <input type="hidden" name="id" value={p.id} />}
      <div className="space-y-5 min-w-0">
        {/* 게시 설정 */}
        <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
          <label className="flex items-center gap-2 font-semibold"><input type="checkbox" name="enabled" checked={v.enabled} onChange={set('enabled')} className="w-4 h-4" /> 게시(켜기)</label>
          <label><Label>시작일</Label><input type="date" name="start" value={v.start} onChange={set('start')} className="input !w-auto mt-1" /></label>
          <label><Label>종료일</Label><input type="date" name="end" value={v.end} min={v.start || undefined} onChange={set('end')} className="input !w-auto mt-1" /></label>
          <label><Label hint="작을수록 먼저">순서</Label><input type="number" name="sort_order" value={v.sort_order} onChange={set('sort_order')} className="input !w-20 mt-1" /></label>
        </div>
        <p className="-mt-3 text-[12px] text-sg-steel break-keep">한국 시간으로 시작일 0시부터 종료일 밤 12시까지 홈 화면 첫 방문 때 뜹니다. 날짜를 비우면 제한 없음.</p>

        {/* 국문 */}
        <div className="space-y-2">
          <label className="block"><Label>제목</Label><input name="title_ko" value={v.title_ko} onChange={set('title_ko')} placeholder="예: 기말고사 부정행위 관련 안내" className="input mt-1" /></label>
          <label className="block"><Label hint="글만 써도 아래 규칙대로 자동으로 꾸며집니다">내용</Label>
            <textarea name="body_ko" value={v.body_ko} onChange={set('body_ko')} rows={9} className="input mt-1 font-[inherit] leading-relaxed" placeholder={'첫 문단을 쓰고 빈 줄로 문단을 나눕니다.\n\n- 목록은 줄 앞에 - 를 붙입니다\n1. 순서가 있으면 숫자와 점\n\n※ 참고 문구는 ※ 로 시작'} />
          </label>
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-sg-steel">
            <span className="break-keep">빈 줄 = 문단 · <b className="text-sg-ink">- </b>줄 = 점 목록 · <b className="text-sg-ink">1. </b>줄 = 번호 목록 · <b className="text-sg-ink">※</b> 줄 = 회색 참고 · <b className="text-sg-ink">**글자**</b> = 굵게 · 주소(https://…)는 자동 링크</span>
            {!v.body_ko && <button type="button" onClick={() => setV((s) => ({ ...s, body_ko: SAMPLE }))} className="underline text-sg-cardinal">예시 문구 넣기</button>}
          </div>
        </div>

        {/* 그림 */}
        <div>
          <Label hint="선택 · 포스터나 안내문 이미지. 글과 함께 쓰면 글 위에 표시">그림</Label>
          <input type="hidden" name="image_url" value={v.image_url} />
          <div className="mt-1 flex flex-col sm:flex-row sm:items-center gap-3">
            {v.image_url && <img src={v.image_url} alt="" className="w-28 h-28 object-cover border border-sg-line bg-sg-mist" />}
            <div className="flex items-center gap-3">
              <Uploader folder="popups" accept="image/*" label={v.image_url ? '그림 바꾸기' : '그림 올리기'} onDone={(fs) => setV((s) => ({ ...s, image_url: fs[0].url }))} />
              {v.image_url && <button type="button" onClick={() => setV((s) => ({ ...s, image_url: '' }))} className="text-[12px] text-sg-red">제거</button>}
            </div>
          </div>
        </div>

        {/* 버튼 링크 */}
        <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_160px]">
          <label className="block"><Label hint="선택 · 공지 게시글 주소를 넣으면 버튼이 생깁니다">버튼 링크</Label>
            <input name="link" value={v.link} onChange={set('link')} placeholder="https://me.sogang.ac.kr/ko/board/notice/…" className="input mt-1" />
            {linkBad && <span className="mt-1 block text-[12px] text-sg-red break-keep">https:// 로 시작하는 주소나 /ko/… 형식만 쓸 수 있습니다. 이대로 저장하면 버튼이 빠집니다.</span>}
          </label>
          <label className="block"><Label>버튼 글자</Label><input name="link_label_ko" value={v.link_label_ko} onChange={set('link_label_ko')} placeholder="자세히 보기" className="input mt-1" /></label>
        </div>

        {/* 영문 */}
        <details className="border border-sg-line bg-sg-mist p-3" open={!!(v.title_en || v.body_en)}>
          <summary className="cursor-pointer font-semibold">영문 (English) <span className="font-normal text-[12px] text-sg-steel">— 비워 두면 영문 사이트에는 뜨지 않습니다(그림만 있는 팝업은 양쪽 모두)</span></summary>
          <div className="mt-3 space-y-2">
            <TranslateButton pairs={[['title_ko', 'title_en'], ['body_ko', 'body_en'], ['link_label_ko', 'link_label_en']]} />
            <input name="title_en" value={v.title_en} onChange={set('title_en')} placeholder="Title" className="input" />
            <textarea name="body_en" value={v.body_en} onChange={set('body_en')} rows={6} placeholder="Body (same formatting rules)" className="input font-[inherit] leading-relaxed" />
            <input name="link_label_en" value={v.link_label_en} onChange={set('link_label_en')} placeholder="Button label (default: Read more)" className="input" />
          </div>
        </details>

        <div className="flex flex-wrap items-center gap-3">
          <SubmitButton className="btn-primary !py-2.5" pendingText="저장 중…">{p ? '저장' : '팝업 만들기'}</SubmitButton>
          <span className="text-[12px] text-sg-steel break-keep">저장하면 홈 화면에 바로 반영됩니다. 글·그림·링크를 고치면 ‘다시 보지 않기’를 누른 방문자에게도 다시 뜹니다.</span>
        </div>
      </div>

      {/* 미리보기 */}
      <div className="min-w-0">
        <div className="xl:sticky xl:top-6">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-semibold">미리보기</span>
            <div className="flex text-[12px] border border-sg-line">
              {(['ko', 'en'] as const).map((k) => <button key={k} type="button" onClick={() => setLang(k)} className={`px-3 py-1 ${lang === k ? 'bg-sg-ink text-white' : 'bg-white text-sg-steel'}`}>{k === 'ko' ? '국문' : '영문'}</button>)}
            </div>
          </div>
          <div className="mt-2 p-4 sm:p-6 grid place-items-center min-h-[240px]" style={{ backgroundColor: 'rgba(26,26,26,.55)' }} aria-label={`팝업 미리보기 ${uid}`}>
            {view ? <PopupCard p={view} locale={lang} onHide={() => {}} onClose={() => {}} />
              : <p className="text-white text-[13px] text-center break-keep px-4">{lang === 'en' ? '영문 제목·내용이 없어 영문 사이트에는 뜨지 않습니다.' : '제목·내용·그림 중 하나를 넣으면 여기에 보입니다.'}</p>}
          </div>
        </div>
      </div>
    </form>
  );
}

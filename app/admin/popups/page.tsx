import { requireAdmin } from '@/lib/admin';
import { savePopup, deletePopup } from '@/app/admin/actions';
import PopupEditor from '@/components/admin/PopupEditor';
import SubmitButton from '@/components/admin/SubmitButton';
import { POPUP_KEY, kstToday, popupStatus, type Popup } from '@/lib/popup';

/** 홈 팝업 공지 관리 (2026-12-14 행정실 요청). 저장 형식·표시 규칙은 lib/popup.ts, 홈 표시는 components/PopupLayer.tsx */
const chip: Record<string, string> = { '게시 중': 'bg-sg-cardinal text-white', '예정': 'bg-sg-ink text-white', '종료': 'bg-sg-line text-sg-steel', '꺼짐': 'bg-sg-line text-sg-steel' };

export default async function PopupsAdmin(props: { searchParams: Promise<{ saved?: string; err?: string; edit?: string }> }) {
  const auth = await requireAdmin(); if (!auth) return null;
  const { saved, err, edit } = await props.searchParams;
  const { data } = await auth.sb.from('site_settings').select('value').eq('key', POPUP_KEY).maybeSingle();
  const items: Popup[] = (Array.isArray(data?.value?.items) ? data.value.items : []).slice().sort((a: Popup, b: Popup) => (a.sort_order ?? 100) - (b.sort_order ?? 100));
  const today = kstToday();
  const defaultEnd = kstToday(Date.now() + 7 * 86400e3);
  const live = items.filter((p) => popupStatus(p) === '게시 중').length;

  return (
    <div>
      <h1 className="text-2xl font-bold">팝업 공지</h1>
      <p className="mt-1 text-[13px] text-sg-steel break-keep">
        홈 화면에 들어오면 가운데에 뜨는 공지 창입니다. 기간을 정해 두면 그 기간에만 뜨고, 방문자가 ‘다시 보지 않기’를 누르면 그 브라우저에서는 다시 뜨지 않습니다.
        여러 개가 동시에 게시되면 순서대로 하나씩 뜹니다.
      </p>
      <div className="mt-3 border-l-4 border-sg-cardinal bg-white px-4 py-3 text-[12.5px] leading-relaxed text-sg-gray11 break-keep">
        <b className="text-sg-ink">권장 사용법</b> — 전체 내용은 평소처럼 <b>게시판 &gt; 공지사항</b>에 올리고, 팝업에는 핵심 2~5줄만 쓴 뒤 <b>버튼 링크</b>에 그 게시글 주소를 넣으세요.
        팝업이 짧을수록 휴대폰에서도 잘 읽힙니다. 포스터가 따로 있으면 <b>그림</b>만 올려도 됩니다.
      </div>

      {saved && <p className="mt-4 bg-white border border-sg-line px-4 py-2 text-[13px]">✓ 저장했습니다. 홈 화면에 바로 반영됩니다. (지금 게시 중 {live}개)</p>}
      {err === 'empty' && <p className="mt-4 bg-white border border-sg-red px-4 py-2 text-[13px] text-sg-red">제목·내용·그림 중 하나는 있어야 저장됩니다.</p>}

      <div className="mt-6 space-y-4">
        {items.map((p) => {
          const st = popupStatus(p);
          return (
            <details key={p.id} open={edit === p.id} className="bg-white border border-sg-line">
              <summary className="cursor-pointer px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-[14px]">
                <span className={`self-start sm:self-auto shrink-0 px-2 py-0.5 text-[11.5px] font-semibold ${chip[st]}`}>{st}</span>
                <span className="font-semibold break-keep">{p.title_ko || p.title_en || (p.image_url ? '(그림 팝업)' : '(제목 없음)')}</span>
                <span className="sm:ml-auto text-[12.5px] text-sg-steel tabular-nums">{p.start || '제한 없음'} ~ {p.end || '제한 없음'} · 순서 {p.sort_order ?? 100}</span>
              </summary>
              <div className="border-t border-sg-line">
                <PopupEditor p={p} today={today} defaultEnd={defaultEnd} action={savePopup} />
                <form action={deletePopup} className="px-4 pb-3 bg-white text-right">
                  <input type="hidden" name="id" value={p.id} />
                  <SubmitButton className="text-[12px] text-sg-red underline" pendingText="삭제 중…" confirm="이 팝업을 삭제할까요? 그림 파일도 함께 지워지며 되돌릴 수 없습니다. (잠시 내리려면 ‘게시(켜기)’만 끄고 저장하세요)">삭제</SubmitButton>
                </form>
              </div>
            </details>
          );
        })}
        {!items.length && <p className="text-[13px] text-sg-steel">아직 만든 팝업이 없습니다.</p>}
      </div>

      <h2 className="mt-10 font-bold">새 팝업</h2>
      <div className="mt-2"><PopupEditor key={items.length} today={today} defaultEnd={defaultEnd} action={savePopup} /></div>
    </div>
  );
}

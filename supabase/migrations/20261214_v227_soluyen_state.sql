-- Tiến độ Sổ luyện TOEIC (artifact claude.ai) của người sáng lập (14/12/2026). Trang đọc / ghi qua kết nối Supabase của người xem (execute_sql),
-- không qua khoá công khai: bật RLS, không có luật nào cho anon / authenticated. Mã trang: docs/hoc-toeic/giao-dien/gan-dong-bo.cjs + dong-bo.js.
create table if not exists public.soluyen_state (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.soluyen_state enable row level security;
revoke all on public.soluyen_state from anon, authenticated;

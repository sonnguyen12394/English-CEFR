-- Lịch sử các bản sao lưu Sổ luyện TOEIC, đánh số do máy chủ (người sáng lập 14/12/2026). Giữ 10 bản gần nhất.
-- Trang ghi / đọc qua kết nối Supabase của người xem (execute_sql); khoá công khai không chạm được. Mã trang: docs/hoc-toeic/giao-dien/dong-bo.js.
create table if not exists public.soluyen_ban (
  id text not null,
  so int not null,
  data jsonb not null,
  noi text not null default '',
  nhan text not null default '',
  tao timestamptz not null default now(),
  primary key (id, so)
);
alter table public.soluyen_ban enable row level security;
revoke all on public.soluyen_ban from anon, authenticated;
insert into public.soluyen_ban(id, so, data, noi, nhan, tao)
select id, 1, data, 'trước khi đánh số', '', updated_at from public.soluyen_state
on conflict do nothing;

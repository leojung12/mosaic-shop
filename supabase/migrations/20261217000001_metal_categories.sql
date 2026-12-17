-- MOLT 메탈 라인업 카테고리 추가 (2026-12-17 결정).
-- 옛 오브제 상품이 남아 있어 예전 값도 당분간 허용한다. 옛 상품을 정리한 뒤 예전 값을 빼면 된다.
alter table public.products drop constraint if exists products_category_check;
alter table public.products add constraint products_category_check
  check (category in ('ring', 'ear', 'keyring', 'vase', 'candle', 'tableware', 'desk', 'object'));
alter table public.products alter column category set default 'ring';

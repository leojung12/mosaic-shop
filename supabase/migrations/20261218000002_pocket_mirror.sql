-- MOLT 메탈 상품 12번째: 접이식 손거울 키링 (원형). 치수·소재는 공급처 표기 기준. 2026-12-18
insert into public.products (slug,name,color,price,tint,tint_is_dark,cutout,cutout_w,cutout_h,images,curator_note,size_w,size_d,size_h,weight_g,material,lead_min,lead_max,notice,sort_order,is_visible,sold_out,badge,field,category) values
('pocket-mirror','POCKET MIRROR','SILVER',15000,'#D9DBDC',false,'/products/pocket-mirror/cutout-hd.webp',1016,715,array['/products/pocket-mirror/1-hd.webp'],'뚜껑을 열면 양쪽이 모두 거울인 둥근 손거울 키링. 열쇠와 함께 달아 두고 꺼내 씁니다.',4,0,8,0,'스테인리스',1,2,
 jsonb_build_object('품명 및 모델명','POCKET MIRROR SILVER','재질','스테인리스','크기','전체 길이 약 80 mm, 거울 약 40 × 35 mm','구성품','손거울 키링 1','제조국','중국','제조자/수입자','공급처 확인 중','품질보증기준','관련 법 및 소비자분쟁해결기준에 따름','A/S 책임자와 전화번호','TBD'),
 112,true,false,null,'#E4E5E6','keyring')
on conflict (slug) do nothing;

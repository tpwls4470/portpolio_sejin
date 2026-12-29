const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],modal=$('dialog'),covers={}
const projects=[['god','GODIVA Mochi','모찌 초콜릿의 질감과 단면을 크게 담은 제품 랜딩 시안입니다. 카카오색 배경 위에 흰 글씨로 맛과 식감을 짚었습니다.'],['five','Five Guys','버거를 직접 조립해 보는 반응형 페이지입니다. 버거를 고른 뒤 토핑과 소스를 바꾸며 화면 변화를 확인할 수 있습니다.'],['bib','bibigo','왕교자 제품 랜딩 시안입니다. “오늘 저녁, 뭘 먹지?”라는 질문과 빈 접시로 시작해 저녁 메뉴를 고민하는 상황을 보여줍니다.']]
projects.push(['dy','Dyson','청소기 헤드가 비추는 먼지를 첫 화면에 담고, 흡입력과 청소 성능을 제품 사진으로 설명합니다.'],['meta','Meta AI Glass','안경을 쓴 사람의 시점으로 촬영과 오디오 등 네 가지 기능이 쓰이는 순간을 보여줍니다.'])
const sites=['GODIVA','FIVE-GUYS-','BIBIGO','dyson','meta-ai-glass'].map(n=>'https://tpwls4470.github.io/'+n+'/')
const legacy=[['b5','한정선 · 찰떡궁합'],['b4','니베아 맨 · 립케어'],['b7','팀홀튼 · 크리스마스'],['b2','남성 스킨케어 · 할인 배너'],['b10','아디다스 · 데일리룩'],['b0','라운드랩 · 자작나무'],['b8','필립스 · 전기면도기'],['b1','코카콜라 · 겨울'],['b6','나랑드사이다 · 윈터 페스타'],['b3','저스트보니 · 겨울 세일'],['b9','저스트보니 · 기모 청팬츠']]
const pieces=[[0,'보난자 커피'],[1,'젤라또'],[4,'세럼'],[5,'세탁'],[6,'클렌징폼'],[3,'아이디얼'],[19,'하루견과'],[2,'코카콜라'],[7,'립밤'],[9,'자작나무'],[11,'아디다스'],[13,'저스트보니 02'],[15,'저스트보니 01'],[17,'남성 화장품']].map(([i,t])=>['prints/b'+i+'.jpg',t]).concat(legacy.filter(([k])=>['b5','b7','b8','b6','b1'].includes(k)))
const detailNames=['교촌 · 치킨','나랑드사이다 · 제로 칼로리','TENDER · 닭가슴살','로지텍 · LIFT 버티컬 마우스','메타 글래스 · AI 안경','스탠리 · 텀블러','카스 · 첫 모금']
function hydrate(){all('img[data-k]').forEach(el=>{if(!el.hasAttribute('src')&&covers[el.dataset.k])el.src=covers[el.dataset.k]})}
let full,request=0
// Reuse the published archive when file:// cannot fetch local JSON.
const mediaRoot=location.protocol==='file:'?'https://tpwls4470.github.io/sejin_portpolio/':''
async function resources(){
 const r=await fetch('https://tpwls4470.github.io/sejin_portpolio/media.html');if(!r.ok)throw Error()
 const raw=await r.text(),a='const files=',b=',example=URL.createObjectURL(new Blob([',c='],{type:"text/html"}',mid=raw.indexOf(b)
 const files=JSON.parse(raw.slice(raw.indexOf(a)+a.length,mid))
 const page=JSON.parse(raw.slice(mid+b.length,raw.indexOf(c,mid)))
 files.demo=URL.createObjectURL(new Blob([page],{type:'text/html'}))
 return files
}
async function openArt(k,t,page=0){
 const id=++request
 modal.classList.toggle('detailView',/^d[0-6]$/.test(k));$('#title').textContent=t;$('#media').textContent='작품을 불러오고 있습니다…';$('#pager').replaceChildren()
 if(!modal.open)modal.showModal();modal.scrollTop=0
 try{
 if(/^d[0-6]$/.test(k)||['b2','b6'].includes(k)){
 const im=new Image();im.alt=t;im.className=k.startsWith('d')?'long':'';im.src=k.startsWith('d')?'prints/detail'+k[1]+'.svg':artPath(k);if(k.startsWith('d'))$('#pager').innerHTML=link(im.src,'SVG 원본');await im.decode();if(id===request)$('#media').replaceChildren(im);return
 }
 const files=await(full??=resources());if(id!==request)return
 const el=document.createElement(k==='reel'?'video':k==='five'?'iframe':'img')
 el.title=t;el.alt=t
 if(k==='reel'){el.controls=true;el.autoplay=!calm;el.playsInline=true}
 if(['god','soda','bib'].includes(k))el.className='long'
 el.src=files[k==='five'?'demo':k];$('#media').replaceChildren(el)

 }catch{full=null;$('#media').innerHTML='<button onclick="modal.close()">연결을 확인한 후 다시 열어주세요</button>'}
}

modal.onclose=()=>{modal.classList.remove("detailView");request++;$('#media').replaceChildren()}
document.addEventListener('keydown',e=>{if(modal.open&&$('#pager').children.length>1&&['ArrowLeft','ArrowRight'].includes(e.key))$('#pager').children[+(e.key==='ArrowRight')].click()})
const studies=[
['서울와인','웹 리디자인 · 납품 완료',"선물할 와인을 용도와 예산으로 쉽게 찾도록","3인 팀 프로젝트 · 팀장 · UX/UI 기획 · 프런트엔드","3주","고객 웹 리디자인 납품 완료 · 관리자 체험판",'https://tpwls4470.github.io/wine/','사이트 보기',
"기존 홈의 낮은 가독성, 큰 팝업, 정리되지 않은 상품 누끼와 복잡한 메뉴를 발견했습니다. PDF 분석에서 9개 상위 메뉴와 188개 중복 분류 상품을 확인해 구매 목적 중심으로 정보 구조를 재설계할 필요가 있다고 판단했습니다.",
"목적별·가격대별 탐색을 마련하고 와인·프리미엄 와인·양주·베스트 와인 섹션을 나눴습니다. 히어로 배너와 상품 누끼를 정돈해 상품을 보기 쉽게 개선했습니다.",
"홈 → 목적·예산 선택 → 상품 비교 → 상세 → 장바구니",
"종류와 국가를 독립적으로 유지하는 복합 필터와 상품 상세의 와인 속성 비교를 설계했습니다. 관리자 체험판에서는 상품 검색과 배너 미리보기 흐름을 제공합니다.",
"기존 메뉴 9개를 구매 목적 중심 5개로 재구성하는 제안서를 작성했습니다. 시안을 고객사에 전달해 확정한 뒤 반응형 웹을 구현하고 납품했습니다. 제안서의 전체 B2B 업무 흐름은 제안 범위이며 관리자 체험판과 실제 운영 연동은 별개입니다.",
"팀장으로서 문제 분석부터 고객사 시안 확인, 구현, 납품까지 이어갔습니다. 정보 구조와 디자인을 실제 고객 요청에 맞추는 경험을 쌓았습니다.",
[['종류·가격을 한꺼번에 비교','용도부터 선택하고 예산으로 좁히기','종류 / 국가 / 가격 / 상품 목록','기업 선물 / 예산 선택 / 추천 상품'],['국가 선택 후 종류를 다시 확인','앞서 고른 종류를 유지하며 탐색','와인 / 프랑스 / 종류 재확인','와인 + 프랑스 / 가격순 / 상세']]],
['예술인경력정보시스템','웹 리디자인 · 팀 프로젝트',"예술인이 필요한 업무를 한눈에 찾도록","3인 팀 프로젝트 · 팀장 · UX/UI 재설계 및 반응형 구현","2주","2개 시안 제안 · 기관 기존 사업 진행 중으로 미채택",'https://tpwls4470.github.io/teamproject/','팀 시안 보기',
"직접 지원금을 신청하면서 한 화면에 많은 정보가 밀집해 신청과 경력 등록 경로를 찾기 어렵다고 느꼈습니다. 이 경험을 팀에 제안해 리디자인을 시작했습니다.",
"스크롤이 있는 홈으로 섹션을 분리하고 신청·내역 조회·확인서 출력의 우선순위를 높였습니다. 예술인 사진과 “당신의 작업은 경력으로 남습니다”라는 문구를 히어로에 배치했습니다.",
"업무 선택 → 신청 유형 → 신청 정보 → 증빙 자료 → 확인",
"분야별 기준·영상 안내, FAQ 검색과 분류를 제공하고 실제 업무는 공식 서비스와 구분했습니다.",
"예술적 이미지를 활용한 시안과 공공기관에 어울리는 깔끔한 시안 두 가지를 준비했습니다. 팀장으로서 직접 전화로 전달 의사를 밝혔으나 기관은 이미 디자인 사업 진행 중이라고 답했습니다.",
"납품으로 이어지지는 않았지만 실제 불편을 팀 기획으로 전환하고 기관에 직접 제안하는 경험을 얻었습니다. 공공 서비스의 목적과 정보 우선순위를 먼저 고려하는 법을 배웠습니다.",
[['안내에서 필요한 업무 찾기','목적에 맞는 업무로 바로 진입','제도 안내 / 분야별 기준 / 신청 경로','신청 / 내역 조회 / 확인서 출력'],['작은 화면에서 긴 안내 탐색','접이식 메뉴와 분류별 답변','상단 링크 / 긴 안내문 / 질문 목록','메뉴 / FAQ 검색 / 답변 펼치기']]],
['성수팝','모바일 웹앱 · 프로토타입','성수 팝업, 기다림 없이 손안에서 만나다','1인 프로젝트 · 서비스 기획 · UX/UI · 웹 프로토타입','2주','웹 프로토타입 공개 · 실제 판매·쿠폰 연동 전','https://seongsu-pop.vercel.app/','성수팝 체험',
'성수를 찾는 외국인과 국내 방문객은 뷰티·패션 팝업에 관심이 많지만 예약과 긴 웨이팅 때문에 관람, 체험, 구매 기회를 놓치기도 합니다. 팝업 한정 상품과 브랜드 이야기를 온라인에서도 접할 수 있도록 기획했습니다.',
'브랜드 사진 큐브를 돌려 제품을 발견하고, 브랜드별 이벤트 안내와 미니 체험으로 이어집니다. 큐브 주변을 날아다니는 성수팝 캐릭터를 클릭해 할인쿠폰을 받는 리워드는 체류와 재방문을 위한 기획 요소입니다.',
'인트로 → 로그인 화면 → 홈 큐브 → 브랜드 이벤트·체험 → 상품 상세 → 장바구니·구매',
'한·영 언어 전환과 체험 스탬프, 상품 탐색 및 장바구니 흐름을 구현했습니다. 실제 로그인·결제·배송과 실사용 할인쿠폰 연동은 아직 남아 있습니다.',
'팝업 운영 기간은 1주부터 수개월까지 다양하므로 2주 단위 큐레이션을 운영 기준으로 제안했습니다. 현장과 동일한 경험을 재현하기보다는 브랜드 고유의 이벤트를 간결한 디지털 체험으로 전달합니다.',
'성수 골목 사진에 딥 그린과 라임 포인트, 글래스 레이어를 얹어 현장감과 가독성을 함께 살렸습니다. 큐브 회전과 탭을 분리해 탐색을 편하게 만들었습니다.'],
['서브체크','모바일 웹앱 · 개인 테스트','구독료와 AI 잔여량을 한눈에','1인 프로젝트 · 서비스 기획 · UX/UI · 웹앱 구현','1주','일부 서비스 수집·동기화 테스트 확인 · 확장 중','https://github.com/tpwls4470/subcheck','구현 기록',
'AI와 OTT 등 월·연간 구독이 늘면서 해지 시점을 놓쳐 원치 않는 갱신이 발생합니다. AI마다 다른 크레딧과 시간·주간 한도를 별도로 확인해야 하는 불편도 있었습니다.',
'홈에서 구독 서비스, 플랜, 금액, 결제·해지 시점과 잔여량을 확인합니다. 서비스 등록과 새로고침을 제공하고 상세에서는 사용량, 확인 시점과 한도 초기화 정보를 보여주고 월별 사용 패턴을 확인하는 흐름으로 설계했습니다.',
'홈 대시보드 → 서비스 등록 → 연결·새로고침 → 상세 사용량·구독 관리',
'공식 API와 사용자가 동의한 Chrome 확장을 통해 일부 서비스를 수집합니다. ChatGPT Codex·Work 공유 한도와 Kling 크레딧 조회 및 계정 동기화 테스트를 확인했습니다. 모든 AI 서비스에 대한 통합 연동은 진행 중입니다.',
'서비스마다 수집 방식과 한도가 달라 값과 확인 시점을 함께 표시하고 미확인 값은 비워 둡니다. 확장 설치 부담을 낮추고 다른 서비스 연결 및 장기 안정성을 검증하는 것이 남은 과제입니다.',
'기본 스카이 블루·화이트 카드와 딥 블루 핵심 지표를 사용했습니다. 게이지, 비용 카드와 여백으로 복잡한 숫자를 분리하고, 라벤더·피치 테마 선택으로 개인화할 수 있도록 설계했습니다.'],
['심해 해루질','3D 게임 · PC 웹',"바닷속을 탐험하고 해양 생물을 직접 채집하는 1인칭 3D 웹 게임입니다.","1인 프로젝트 · 게임 기획 · AI 기반 3D 구현 · 조작 UX","3일","PC 웹 공개",'https://oceangame-seven.vercel.app/','게임 시작',
"해루질 영상을 좋아하지만 직접 바다에서 채집하기 어려워 간접 체험을 기획했습니다. 바닷속 빛과 생물의 자연스러운 모습·움직임, 수중 소리 구현이 어려웠습니다.",
"물소리를 들으며 심해를 탐험하고 집게·채집망·작살로 생물을 채집합니다. 도구별 조작과 생물의 움직임을 구분했습니다.",
"탐험 → 생물 발견 → 도구 선택 → 채집 → 장비 강화",
"Three.js로 수중 장면과 생물 움직임을 구현했습니다. 물고기는 시야 밖에서 재배치하도록 조정했습니다.",
"수중 게임과 생물 레퍼런스를 반복 조사해 조명·헤엄·공격 움직임·포획 동작과 소리의 AI 지시를 구체화했습니다.",
"집게 수납 시간은 약 1.94초에서 0.97초로 개선했습니다. 화면뿐 아니라 소리와 조작의 일관성이 실제 체험감을 좌우한다는 것을 배웠습니다."],
['스트레스룸','SMASH ROOM · 3D 웹 게임',"집·사무실 등에서 물건을 잡고 던지며 파손을 체험하는 3D 웹 게임입니다.","1인 프로젝트 · 게임 기획 · AI 기반 3D 구현 · 공간·사운드 연출","3일","웹 게임 공개",'','',
"오프라인 스트레스 해소 공간을 보고 안전한 가상 공간에서 물건을 부수는 재미를 구현하고자 했습니다. 잡기·던지기·충돌하는 물체의 상호작용이 어려웠습니다.",
"집, 사무실, 폐허, 창고에서 물건을 잡고 던지거나 내려칩니다. 도미노 문양과 다양한 가상 도구로 플레이 선택지를 더했습니다.",
"장소 선택 → 물건 잡기 → 투척·타격 → 충돌·파손",
"물체 충돌과 내구도를 바탕으로 파편과 재질별 효과음을 연결하고 공간별 발소리를 다르게 구현했습니다.",
"실제 물체의 움직임과 게임 예시를 조사해 AI 프롬프트를 반복 수정했습니다. 잡기·투척·충돌의 물리 상호작용과 다양한 도구를 점진적으로 개선했습니다.",
"가상 공간의 손맛은 물체 간 상호작용과 소리의 타이밍에서 만들어진다는 점을 확인했습니다."],
['타이어 파이트','1 대 1 대전 · 웹 게임',"한 타이어에 한 발을 넣고 펀치와 회피로 겨루는 1대1 복싱 게임입니다.","1인 프로젝트 · 대전 규칙 · AI 기반 3D 선수 구현 · 조작 설계","3일","웹 게임 공개",'preview/fight.html','게임 시작',
"블랙컴뱃의 타이어 난타전을 보고 액션 강사 경험을 살려 가상 경기로 기획했습니다. 인간형 3D 모델의 관절 움직임, 타격 접촉과 회피 판정이 어려웠습니다.",
"한 발을 타이어에 넣고 빠지면 실격되는 규칙으로 가까운 거리에서 공방을 이어갑니다. 관중과 경기장 연출로 몰입감을 높였습니다.",
"선수 등장 → 발 고정 → 근접 공방 → 타격·회피 → 승패",
"선수가 상대를 바라보고 주먹과 신체의 접촉을 타격으로 판정하도록 구현했습니다. 조작은 키보드로 하며 레벨에 따라 기술을 단계적으로 사용할 수 있도록 설계했습니다.",
"관절을 분리한 모델링을 통해 자세와 움직임을 조정하고 타점·접촉·회피 판정을 반복 검증했습니다.",
"실제 경기장처럼 연출하고 타격과 회피의 단계적 해금으로 복잡한 조작을 쉽게 익히도록 했습니다."]]
const artPath=k=>'folio/'+k+'.webp'
const series=[['쿠팡 숨은 꿀템',[12,18,14,10,2]],['진짜 초콜릿 고르기',[26,8,6,20]],['일본 여행 전 꿀팁',[16]],['겨울 안국 데이트 코스',[22]],['크리스마스 데이트 코스',[24]],['겨울 국내 여행지',[28]],['모두의 AI 사용법',[30]],['터치스크린 맥북 활용법',[34]]]
function showNews(n,i=0){
 request++
 const [title,list]=series[n],im=new Image()
 $('#title').textContent=title
 im.className='newsFull';im.alt=title+' '+(i+1)+'장';im.onclick=()=>im.classList.toggle('actual');im.src=artPath('news'+list[i])
 $('#media').replaceChildren(im);$('#pager').replaceChildren()
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 if(list.length<2)return
 const move=d=>showNews(n,(i+d+list.length)%list.length)
 $('#pager').innerHTML='<button>이전</button>　'+(i+1)+' / '+list.length+'　<button>다음</button>'
 all('#pager button').forEach((b,j)=>b.onclick=()=>move(j?1:-1))
 let x;im.ontouchstart=e=>x=e.touches[0].clientX;im.ontouchend=e=>{let dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>45)move(Math.sign(dx))}
}
const original=['https://seoulwines.com/','https://www.kawfartist.kr/hkor/userMain/hkorMain.do?sso=ok']
function fit(el){const f=el.querySelector('iframe');if(f)f.style.transform='scale('+parseFloat(getComputedStyle(f.parentNode).width)/Number(f.width)+')'}
const observer=new ResizeObserver(rows=>rows.forEach(r=>fit(r.target)))
studies[3][6]='https://subcheck-mobile-tpwls4470.satinyshark14.chatgpt.site/'
studies[3][7]='모바일 웹앱 열기'
studies[5][6]='https://stressroom.vercel.app/'
studies[5][7]='게임 시작'

const motionPref=matchMedia('(prefers-reduced-motion: reduce)')
let calm=motionPref.matches,lenis,engine
const brief=[
 ['성수 팝업, 기다림 없이 손안에서','예약·웨이팅과 방문 제약','브랜드 큐브 · 간접 체험 · 상품 탐색','웹 프로토타입 공개','모바일 웹앱','WebP'],
 ['구독료와 AI 잔여량을 한눈에','해지 시점 · AI 한도 확인의 번거로움','구독과 사용량 통합 대시보드','일부 수집 연동 테스트 확인','웹앱','사용량 관리'],
 ['용도와 예산으로 찾는 와인 쇼핑몰','복잡한 메뉴·과도한 팝업·상품 이미지','메뉴·배너·탐색 구조 재설계','고객 웹 납품 완료','웹 리디자인','납품 완료'],
 ['예술인이 필요한 업무를 한눈에','한 화면에 밀집한 정보','스크롤 섹션·업무별 바로가기','2개 시안 제안 · 기존 사업 진행 중으로 미채택','공공 서비스','팀 프로젝트']
]
const cases=[2,3,0,1].map(i=>studies[i])
const wine='https://tpwls4470.github.io/wine/assets/purpose-2.png',artist='https://tpwls4470.github.io/teamproject/assets/artists-singer.webp'
const link=(href,title)=>'<a target="_blank" rel="noopener noreferrer" href="'+href+'">'+title+' ↗</a>'
const device=(url,name,w=390,h=820)=>'<div class="device" style="aspect-ratio:'+w+'/'+h+'"><iframe loading="lazy" width="'+w+'" height="'+h+'" src="'+url+'" title="'+name+'" tabindex="-1" referrerpolicy="no-referrer"></iframe></div>'
const mini=['preview/seongsu.html?v=13#welcome','preview/subcheck.html']
const notes=d=>`<details><summary>설계 과정과 회고</summary><div>${['문제 발견','화면과 경험','사용 흐름','핵심 로직','해결 과정','회고'].map((key,i)=>'<h4>'+key+'</h4><p>'+d[i+8]+'</p>').join('')}</div></details>`
const plans=[
 ['팝업 간접 체험과 상품 탐색','해외 관광객 · 국내 팝업 방문객','1인 프로젝트 · 기획 · UX/UI · 웹 구현','큐브 · 체험 · 다국어 설계','2주','HTML · CSS · JS · WebP · ChatGPT · Gemini','인트로|로그인|큐브 홈|브랜드 체험|상품 상세|장바구니·구매'],
 ['구독료 · 잔여량 통합 확인','AI·OTT 등 다중 구독자','1인 프로젝트 · 기획 · UX/UI · 웹앱','조회 연동 · 최신성 검증','1주','JavaScript · Chrome Extension · Web Push · ChatGPT · Gemini · Claude','홈 대시보드|서비스 등록|연결·새로고침|상세 사용량|구독 관리'],
 ['용도별 와인 추천','선물 구매자 · 행사 담당자','3인 프로젝트 · 팀장 · 기획 · UI/UX · 프런트엔드','정보 구조 · 시안 제안 · 구현·납품','3주','HTML · CSS · JavaScript · ChatGPT · Gemini · Claude','용도|가격대|상품 비교|장바구니'],
 ['신청과 발급 경로 분리','첫 신청자 · 등록 예술인','3인 프로젝트 · 팀장 · UX/UI 재설계','정보 구조 · 반응형 구현 · 기관 제안','2주','HTML · CSS · JS · GitHub · ChatGPT · Gemini · Claude','업무 선택|신청·조회|출력']
]
// Illustrated research notes. The live phone preview remains beside the diagrams.
const inkIcons={
 people:'M8 15a4 4 0 1 0 0-8a4 4 0 0 0 0 8M2 25v-2q0-6 6-6t6 6v2M23 15a4 4 0 1 0 0-8a4 4 0 0 0 0 8M17 25v-2q0-6 6-6t6 6v2',
 globe:'M16 3a13 13 0 1 0 0 26a13 13 0 1 0 0-26M3 16h26M16 3q-13 13 0 26q13-13 0-26',
 clock:'M16 3a13 13 0 1 0 .1 0M16 8v9l6 3',
 cube:'M16 2L29 9v15l-13 7L3 24V9zM3 9l13 8 13-8M16 17v14M9 5l13 8M9 13v14M22 13v15',
 shop:'M4 13h24l2-7H2zM5 13v15h22V13M12 28V18h8v10M10 6l-1 7m13-7 1 7',
 gift:'M3 13h26v7H3zM6 20v10h20V20M16 13v17M16 13Q5 12 7 5q2-5 9 8M16 13q11-1 9-8q-2-5-9 8',
 refresh:'M27 12A12 12 0 0 0 5 8l-2 5M3 6v7h7M5 20A12 12 0 0 0 27 24l2-5M29 26v-7h-7',
 spark:'M16 1l3 11 11 4-11 4-3 11-3-11L2 16l11-4zM25 3v6M22 6h6',
 ticket:'M3 9h26v5q-7 2 0 5v5H3v-5q7-2 0-5zM19 9v15M14 14l-5 5M9 14h.3m4.7 5h.3',
 phone:'M10 2h12q4 0 4 4v20q0 4-4 4H10q-4 0-4-4V6q0-4 4-4M12 6h8M14 26h4',
 login:'M18 3h11v26H18M2 16h17M13 9l7 7-7 7',
 cart:'M2 4h4l4 17h16l4-13H7M12 25a2.5 2.5 0 1 0 .1 0M25 25a2.5 2.5 0 1 0 .1 0',
 card:'M3 6h26v21H3zM3 12h26M8 21h8M23 18h2',
 gauge:'M3 25a13 13 0 1 1 26 0M4 25h24M16 21l7-10M16 21a2 2 0 1 0 .1 0M8 13l3 3M16 6v4',
 plus:'M16 3a13 13 0 1 0 .1 0M16 9v14M9 16h14',
 plug:'M11 3v8M21 3v8M8 11h16v6q0 7-8 7t-8-7zM16 24v6',
 chart:'M3 3v26h26M8 24v-7h5v7M17 24V11h5v13M26 24V5',
 heart:'M16 28L4 16Q-3 6 8 4q5-1 8 6 3-7 8-6 11 2 4 12z',
 film:'M2 6h28v22H2zM8 2v7M24 2v7M13 13l8 5-8 5z',
 face:'M16 3a13 13 0 1 0 0 26a13 13 0 1 0 0-26M10 12v1M22 12v1M10 20q6 7 12 0M6 18h2M24 18h2',
 calendar:'M3 6h26v23H3zM3 12h26M9 2v8M23 2v8M8 18h4m5 0h5M8 24h4m5 0h5',
 menu:'M4 5h24v22H4zM4 11h24M9 16h14M9 22h9',
 image:'M3 4h26v24H3zM5 24l8-10 6 7 4-5 5 8M23 9a3 3 0 1 0 .1 0',
 wine:'M11 2h10v4h-3v8q5 2 5 7v9H9v-9q0-5 5-7V6h-3zM10 20h12M10 26h12',
 note:'M5 2h16l6 6v22H5zM21 2v7h6M9 14h14M9 19h14M9 24h10',
 check:'M16 3a13 13 0 1 0 .1 0M8 16l5 5 11-12',
 fish:'M4 16q12-15 23 0Q16 31 4 16l-3-7v14zM21 14h1',
 wave:'M2 10q5-7 10 0t10 0t10 0M2 18q5-7 10 0t10 0t10 0M2 26q5-7 10 0t10 0t10 0',
 sound:'M3 12h6l8-7v22l-8-7H3zM22 10q7 6 0 12M26 5q12 11 0 22',
 box:'M4 8l12-6 12 6v17l-12 6-12-6zM4 8l12 6 12-6M16 14v17',
 person:'M16 3a5 5 0 1 0 .1 0M16 13v9M5 18l11-5 11 5M16 22l-7 8M16 22l7 8',
 glove:'M6 17V9q0-3 3-2l3 6V5q1-4 4 0v7l3-7q2-2 4 1l-1 8q6-6 7 0l-6 10v5H11v-6z',
 levels:'M3 28h7v-8h7v-8h7V4h5M26 1l3 3-3 4',
 arrow:'M3 16q13-2 26 0M21 8l8 8-8 8'
}
function inkIcon(key){return '<svg class="inkIcon" viewBox="0 0 32 32" aria-hidden="true"><path d="'+inkIcons[key]+'"/><path class="inkEcho" transform="translate(.6 -.4)" d="'+inkIcons[key]+'"/></svg>'}
const appNotes=[
 {target:[['globe','해외 관광객','한국 뷰티·패션에 관심'],['people','국내 팝업 방문객','시간·거리 제약']],pain:[['clock','예약·긴 웨이팅'],['shop','한정 상품·체험 기회 놓침']],intent:'현장에 못 가도 팝업을 발견·체험하고 상품 구매 흐름까지 이어지도록.',
  fixes:[['calendar','행사 정보 조사·갱신 부담','refresh','2주 단위 큐레이션','운영 계획',false],['shop','현장 체험을 그대로 재현하기 어려움','cube','브랜드별 이벤트·미니 체험','체험형 콘텐츠 구현'],['spark','앱에 머물고 다시 방문할 이유 부족','ticket','캐릭터 찾기·쿠폰 리워드','리워드 기획',false]],
  steps:[['phone','인트로'],['login','로그인 화면'],['cube','브랜드 큐브'],['shop','이벤트·체험'],['gift','상품 상세'],['cart','장바구니·구매']],
  concept:['성수 골목 배경','딥 그린·라임','반투명 글래스'],colors:['#193b2e','#d0f177','#eef2df'],fixNote:'한·영 언어 전환으로 외국인 접근성을 높였습니다.',state:'한·영 전환 · 큐브·체험·장바구니 구현 / 실제 로그인·결제·쿠폰 연동 전'},
 {target:[['card','월·연간 구독자','OTT·쇼핑·AI 서비스'],['gauge','AI 다중 구독자','크레딧·시간·주간 한도']],pain:[['clock','해지 시점 놓침'],['gauge','잔여량을 서비스별 확인']],intent:'이번 달 구독료와 남은 AI 사용량을 앱 하나에서 확인하도록.',
  fixes:[['card','원치 않는 구독 갱신','calendar','결제일·구독료 관리','푸시 알림 테스트 확인'],['gauge','서비스별 다른 AI 사용량','chart','잔여량·확인 시점 통합','일부 서비스 조회 확인'],['plug','API·Chrome 확장 연결 부담','refresh','동의 기반 연결·새로고침','다른 서비스 연동 진행 중',false]],
  steps:[['phone','홈 대시보드'],['plus','서비스 등록'],['plug','연결·새로고침'],['gauge','사용량 상세'],['chart','구독료·결제일'],['calendar','구독 관리']],
  concept:['스카이 블루·화이트','딥 블루','잔량 게이지·비용 카드'],colors:['#326aaf','#b8dbff','#f6faff'],fixNote:'확인되지 않은 사용량은 추정하지 않고 표시를 보류합니다.',state:'ChatGPT Codex·Work 공유 한도, Kling 크레딧 등 일부 조회·동기화 테스트 / 전체 연동 진행 중'},
 {target:[['gift','개인 구매 고객','선물·모임·데일리'],['people','기업·행사 담당자','예산과 수량에 맞는 상품']],pain:[['menu','복잡한 메뉴·낮은 가독성'],['image','큰 팝업·불완전한 상품 누끼']],intent:'와인의 품종을 몰라도 목적과 가격으로 원하는 상품을 쉽게 찾도록.',
  fixes:[['menu','복잡한 메뉴·정보 밀집','menu','목적 중심 메뉴·홈 섹션','정보 구조 개편'],['image','큰 팝업·상품 누끼 불량','image','팝업 크기·배너·누끼 정돈','시각적 가독성 개선'],['wine','상품 선택 기준 부족','gift','목적·가격별 탐색','와인·프리미엄·양주·베스트 분리']],
  steps:[['shop','홈·히어로'],['gift','구매 목적'],['card','가격대'],['wine','상품 비교'],['note','상세 정보'],['cart','장바구니']],
  concept:['버건디·아이보리','정돈된 상품 누끼','목적별 카테고리'],colors:['#752b42','#dfcbb8','#f7f3ed'],
  fixNote:'제안서 분석: 기존 9개 상위 메뉴 → 구매 목적 중심 5개 메뉴 제안.',
  proposal:['와인','위스키','코냑','샴페인','기타 주류','선물세트','할인','올리브오일','대량 구매'],
  proposed:['와인','양주','선물·행사','프리미엄','B2B·대량구매'],
  delivery:[['note','문제 분석'],['image','시안 전달'],['check','고객사 확정'],['check','웹 납품']],
  state:'고객사 시안 확정 → 반응형 웹 납품 완료 · 관리자 체험판은 별도'},
 {target:[['person','첫 신청 예술인','지원금·활동 증명'],['note','등록 예술인','경력 조회·증명서 발급']],pain:[['menu','홈 화면에 모든 정보 밀집'],['clock','등록·신청 경로 찾기 어려움']],intent:'직접 지원금을 신청하며 겪은 불편을 팀에 제안해 필요한 업무부터 보이도록 재설계.',
  fixes:[['menu','스크롤 없는 정보 밀집 홈','menu','스크롤·업무별 섹션','정보 우선순위 분리'],['note','신청·조회·출력 경로 혼재','check','핵심 업무 바로가기','목적에 맞게 진입'],['image','서비스 목적 전달 부족','image','예술인 사진·히어로 문구','당신의 작업은 경력으로 남습니다']],
  steps:[['phone','홈·히어로'],['note','업무 선택'],['check','신청 유형'],['person','신청 정보'],['image','증빙 자료'],['check','확인']],
  concept:['예술적 시안','공공기관형 시안','명확한 정보 위계'],colors:['#405c80','#e6c66d','#f7f5f0'],
  delivery:[['people','팀에 제안'],['image','시안 2종'],['phone','기관 연락'],['note','결과 확인']],
  fixNote:'팀장이 기관에 직접 연락했으며, 이미 디자인 사업이 진행 중이라는 답변을 받았습니다.',
  state:'기관 제안 미채택 · 실제 사용자 관점의 기획과 직접 제안을 경험'}

]
function diagramCard(item){return '<div class="diagramCard">'+inkIcon(item[0])+'<b>'+item[1]+'</b>'+(item[2]?'<small>'+item[2]+'</small>':'')+'</div>'}
function diagramFlow(steps,cls=''){return '<div class="diagramFlow '+cls+'">'+steps.map((s,k)=>'<div class="flowStep"><small>'+String(k+1).padStart(2,'0')+'</small>'+inkIcon(s[0])+'<b>'+s[1]+'</b></div>').join('')+'</div>'}
function fixDiagram(fixes){
 return '<div class="fixHead"><span>문제 발견</span><span></span><span>설계·개선</span></div><div class="fixList">'+fixes.map(([a,b,c,e,f,done=true])=>'<div class="fixRow '+(done?'resolved':'pending')+'"><div>'+inkIcon(a)+'<b>'+b+'</b></div>'+inkIcon('arrow')+'<div>'+inkIcon(c)+'<b>'+e+'</b>'+(f?'<small>'+f+'</small>':'')+'</div></div>').join('')+'</div>'
}
function processLine(steps){return '<div class="processLine">'+steps.map(([icon,label])=>'<span>'+inkIcon(icon)+'<b>'+label+'</b></span>').join('')+'</div>'}
function menuProposal(n){
 return '<div class="menuProposal"><div><small>기존 메뉴</small><strong>9개</strong><div>'+n.proposal.map(v=>'<span>'+v+'</span>').join('')+'</div></div>'+inkIcon('arrow')+'<div><small>PDF 개편 제안</small><strong>5개</strong><div>'+n.proposed.map(v=>'<span>'+v+'</span>').join('')+'</div></div></div>'
}
function appOutline(d,i){
 const n=appNotes[i],p=plans[i]
 const goal='<section class="pageNote"><h3>누구를 위한 서비스인가?</h3><div class="targetGrid">'+n.target.map(diagramCard).join('')+'</div><div class="painGrid">'+n.pain.map(diagramCard).join('')+'</div><div class="intentNote">'+inkIcon('arrow')+'<p>'+n.intent+'</p></div><dl class="appMeta"><dt>역할</dt><dd>'+p[2]+'</dd><dt>기여</dt><dd>'+p[3]+'</dd><dt>기간</dt><dd>'+p[4]+'</dd><dt>도구</dt><dd>'+p[5]+'</dd></dl></section>'
 const fixes='<section class="pageNote">'+fixDiagram(n.fixes)+(n.proposal?menuProposal(n):'<p class="stateNote">'+n.fixNote+'</p>')+'</section>'
 const style='<section class="pageNote"><h3>사용 흐름</h3>'+diagramFlow(n.steps)+'<div class="lookNote"><div class="swatches">'+n.colors.map(c=>'<i style="--swatch:'+c+'"></i>').join('')+'</div><div><h3>비주얼 콘셉트</h3><p>'+n.concept.join(' · ')+'</p></div></div>'+(n.delivery?'<div class="projectProcess"><h3>'+(i===2?'제안부터 납품까지':'리디자인 제안 과정')+'</h3>'+processLine(n.delivery)+'</div>':'')+'<p class="stateNote">'+n.state+'</p></section>'
 return '<div class="spread appSpread"><div class="chooser" role="tablist" aria-label="'+d[0]+' 설계 노트">'+['기획·대상','문제와 해결','구조·콘셉트'].map((t,k)=>'<button type="button" role="tab" aria-selected="'+(k===0)+'" aria-pressed="'+(k===0)+'">'+String(k+1).padStart(2,'0')+' '+t+'</button>').join('')+'</div><div class="sheets appSheets">'+[goal,fixes,style].map((x,k)=>'<div'+(k?' inert':'')+' style="z-index:'+(3-k)+'">'+x+'</div>').join('')+'</div><div class="appTurn" aria-label="설계 노트 페이지 이동"><button type="button" class="appPrev" aria-label="이전 설계 노트" disabled>←</button><output>01 / 03</output><button type="button" class="appNext" aria-label="다음 설계 노트">→</button></div></div>'
}
function outline(d,i){return appOutline(d,i)}
const drawings=[
'M60 113L201 39 346 106 210 188 60 113 67 283 208 369 210 188 M346 106L341 287 208 369M105 91L253 163 252 341M151 66L302 135 300 310M113 144L252 61M162 164L301 82M69 166L208 249 345 164M68 224L210 309 342 223M110 142L115 312M161 164L163 340M38 305Q117 406 315 359l-31 23M315 359l-37 -5',
'M121 35L284 34Q310 33 311 60L308 341Q308 368 282 367L122 370Q91 371 91 342L93 61Q94 33 121 35M172 50h55M174 351h57M201 100A79 79 0 1 0 281 179L201 180Z M216 84Q282 85 296 164L216 165Z M128 288h138M127 302h94M128 315h111M150 205l30 -30 19 19 48 -67',
'M134 36L185 33 187 54 180 59 190 144Q235 162 236 214L245 351Q236 372 112 374Q94 372 94 357L87 215Q85 175 132 148L140 60 133 57Z M137 60L182 58M91 228L236 218M96 318L241 309M165 243Q107 276 163 295Q211 279 165 243M270 169Q248 283 321 284Q391 278 362 169Z M266 218Q315 209 370 218M319 282L324 354M284 362Q325 349 365 358 M115 194L112 214',
'M51 81L308 48 352 327 96 366Z M86 47L343 69 318 363 61 342Z M121 106L248 118M119 129L285 142M119 190l13 15 33 -42M180 190l97 9M111 246l14 14 36 -40M175 247l94 8M115 304Q146 258 142 302T183 300M288 307A32 32 0 1 1 287 306M237 279l14 14 22 -26']
function coverArt(i){
 return '<svg aria-hidden="true" class="studyArt" viewBox="0 0 400 410"><path d="M52 383Q195 364 353 375M90 391Q227 373 311 387"/>'+[0,1,2].map(k=>'<path pathLength="1" transform="translate('+k+' '+(-k)+')" d="'+drawings[i]+'"/>').join('')+'</svg>'
}
$('#cases').innerHTML=cases.map((d,i)=>`<div data-chapter class="project"><section class="cover c${i}" id="cover${i}"><div>${coverArt(i)}<aside><small>${i<2?'APP PROJECT':'WEB REDESIGN'}　0${i+1}</small><h2>${d[0]}</h2><p>${['SEONGSU POP','SUBCHECK','SEOUL WINES','ARTIST CAREER'][i]}</p><a href="#case${i}">설계 노트 ↓</a></aside></div></section><section id="case${i}" class="study"><div class="wrap dual">
<div class="brief"><p class="label">0${[4,5,7,8][i]}　/　${d[1]}</p><h2>${d[0]}</h2><p class="line">${brief[i][0]}</p>
${outline(d,i)}<p class="credits">${d[5]}</p>
<div class="actions">${link(d[6],d[7])} ${i===2?link('https://seoul-wine-admin-preview.vercel.app/admin/','관리자'):i===1?link('https://github.com/tpwls4470/subcheck','GitHub'):''}
${i>=2?link(original[i-2],'기존 사이트'):''}</div>${notes(d)}</div>
<div class="visual ${i<2?'apps':'web'}"><div class="drawing"></div>
${i<2?device(mini[i],d[0]+' 실제 모바일 화면'):`<div class="switch"><div><button>Before</button><button>After</button></div><div><button>PC</button><button>모바일</button></div></div><div class="frame"></div><p class="delta"></p>`}
</div></div></section></div>`).join('')
all('.project')[1].after($('#story'))
const frames=all('.device')
const send=node=>node.contentWindow?.postMessage({kind:'portfolio',play:node.dataset.play==='true'&&!calm},location.protocol==='file:'?'*':location.origin)
const popDemoTimers=new WeakMap()
function stopPopDemo(f){const timers=popDemoTimers.get(f)||[];timers.forEach(clearTimeout);popDemoTimers.delete(f)}
function startPopDemo(f,delay=0){
 stopPopDemo(f)
 const timers=[];popDemoTimers.set(f,timers)
 const route=p=>{if(f.dataset.play!=='true'||calm||document.hidden||f.dataset.manual==='true')return false;try{const go=f.contentWindow?.go;if(typeof go!=='function')return false;go(p);send(f);return true}catch{return false}}
 timers.push(setTimeout(()=>{
  if(!route('welcome'))return
  timers.push(setTimeout(()=>{if(route('login'))timers.push(setTimeout(()=>route('home'),1900))},2500))
 },delay))
}
const homeWatch=new IntersectionObserver(entries=>entries.forEach(({target,intersectionRatio})=>{
 const isIntersecting=intersectionRatio>=.24;target.dataset.play=String(isIntersecting);send(target)
 if(isIntersecting){delete target.dataset.manual;if(!calm)startPopDemo(target,4700)}
 else stopPopDemo(target)
}),{threshold:.24})
document.addEventListener('playbackchange',()=>{for(const f of all('.device iframe'))if(f.src.includes('seongsu')){if(calm)stopPopDemo(f);else if(f.dataset.play==='true'&&f.dataset.manual!=='true')startPopDemo(f)}})

frames.forEach(div=>{
 observer.observe(div)
 const f=div.firstElementChild
 if(f.getAttribute('src').includes('seongsu')){homeWatch.observe(f);f.onload=()=>{f.contentDocument?.defaultView?.go?.('welcome');f.contentDocument?.addEventListener('pointerdown',()=>{f.dataset.manual='true';stopPopDemo(f)},{capture:true});send(f);if(f.dataset.play==='true'&&!calm)startPopDemo(f,4700)}}
})
all('.web').forEach((box,i)=>{
 const b=[...box.querySelectorAll('button')],d=cases[i+2],wrap=box.querySelector('.frame')
 let after=true,mobile=false
 function select(){
 b.forEach((el,k)=>el.setAttribute('aria-pressed',[!after,after,!mobile,mobile][k]))
 const src=after?d[6]:original[i]
 if(wrap.firstChild)observer.unobserve(wrap.firstChild)
 wrap.innerHTML=device(src,d[0]+(after?' 개선안':' 기존 홈페이지'),mobile?390:1440,mobile?830:900)
 wrap.classList.toggle('phone',mobile)
 observer.observe(wrap.firstChild);fit(wrap.firstChild)
 box.querySelector('.delta').textContent=d[14][+mobile][+after]
 if(!calm)wrap.animate([{clipPath:'inset(0 90% 0 0)'},{clipPath:'inset(0)'}],{duration:480})
 }
 b.forEach((el,k)=>el.onclick=()=>{if(k<2)after=k===1;else mobile=k===3;select()});select()
})
const socialIcons=["<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"4\" fill=\"#e22\"/><path d=\"M10 8L16 12L10 16Z\" fill=\"white\"/></svg>", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"17.4\" cy=\"6.6\" r=\".4\"/></g></svg>", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M13 2h4c0 3 2 5 5 5v4q-3 0-5-2v7a7 7 0 1 1-8-7v4a3 3 0 1 0 4 3Z\"/></svg>"]
const social=[['YouTube','https://www.youtube.com/@천방지축이슬이','3,205,831회','2개월 만에 구독자 5,000명 달성'],['Instagram','https://www.instagram.com/eeseul_ll/','약 115만 회','팔로워 1,027명'],['TikTok','https://www.tiktok.com/@eeseul2','약 29.6만 회','팔로워 615명 · 좋아요 5,782개']]
$('#metrics').innerHTML='<h3>채널별 누적 조회수</h3>'+social.map(([name,url,n,f],i)=>{
 const ratio=[3205831,1150000,296000][i]/3205831
 const scribble=Array.from({length:160},(_,x)=>'M'+x*4+' '+(19+Math.sin(x*2)*1.5)+'l6 -'+(15+Math.cos(x)*2)).join('')
 return '<div class="channel"><span class="channelIcon" aria-hidden="true">'+socialIcons[i]+'</span>'+'<div class="barBox"><div><b>'+name+'</b><strong>'+n+'</strong></div><div class="track"><i style="width:'+ratio*100+'%"><svg viewBox="0 0 645 23" preserveAspectRatio="none" aria-hidden="true"><path d="'+scribble+'" /></svg></i></div></div><span>'+f+'</span></div>'
}).join('')+'<p>누적 조회수는 2026.12.21 공개 프로필 기준 · 유튜브 구독자 5,000명 및 단일 영상 최고 62만 회는 12.28 운영 기록 기준 · 인스타그램 조회수는 12.19 운영 기록, 틱톡은 공개 영상 69편의 조회수 표시값을 합산한 추정치입니다.</p>'
const barWatch=new IntersectionObserver(rows=>rows.forEach(({target,isIntersecting})=>{
 target.classList.toggle('filled',isIntersecting)
}),{threshold:.4})
all('.channel').forEach(row=>barWatch.observe(row))
const tabs=['배너','랜딩페이지','상세페이지','카드뉴스','게임']
const bin=$('#items')
const pic=src=>'<img loading="lazy" src="'+src+'" alt="">'
const launch=(title,src)=>{request++;$('#title').textContent=title;$('#pager').replaceChildren();$('#media').innerHTML=src;modal.scrollTop=0;modal.showModal()}
const games=['art/deep.jpg','preview/s.jpg','preview/t.jpg']
const gameClips=['preview/ocean-play-56.webm','preview/smash-play-56.webm','preview/t.webm?v=56']
function gameVideo(i,auto=false){
 const name=['심해 해루질','스트레스룸','타이어 파이트'][i]
 return '<video aria-label="'+name+' 실제 플레이 영상" muted playsinline loop controls preload="metadata" '+(auto?'autoplay ':'')+'poster="'+games[i]+'" src="'+gameClips[i]+'"></video>'
}
const groups=[
 studies.slice(4).map((d,i)=>[d[0],pic(games[i]),()=>{
 const vid=gameVideo(i,!calm)
 launch(d[0],vid+'<div class="info"><p>'+d[2]+'</p>'+link(d[6],'게임 시작')+notes(d)+'</div>')
 }]),
 [1,3,4,0,2].map(i=>{
 const [key,name,copy]=projects[i],url=sites[i],src=key==='dy'?'art/dyson.webp':key==='meta'?'art/meta.webp':''
 return [name,src?pic(src):'<img alt="" data-k="'+key+'">',()=>{
 launch(name,'<div class="info"><p>'+copy+'</p>'+link(url,'사이트 보기')+(src?'':'<button id="original">'+(key==='five'?'인터랙션 체험':'전체 시안 보기')+' ↗</button>')+'</div>'+(src?pic(src):'<img data-k="'+key+'" alt="">'));hydrate()
 if(!src)$('#original').onclick=()=>openArt(key,name)
 }]
 }),
 detailNames.map((n,i)=>[n,pic('art/p'+i+'.webp'),()=>openArt('d'+i,n)]),
 pieces.map(([key,n])=>key.startsWith('prints/')?[n,pic(key),()=>launch(n,pic(key))]:[n,['b2','b6'].includes(key)?pic(artPath(key)):'<img alt="" data-k="'+key+'">',()=>openArt(key,n)]),
 series.map(([n,ids],i)=>[n,pic(artPath('news'+ids[0])),()=>showNews(i)])
]

const stories=[
'<small>01　기획의도 · 타깃 · 캐릭터</small><h3>순수한 말, 가족이 웃는 순간</h3><div class="storyTargets">'+[['heart','50–60대 이상 여성','손주를 떠올리는 귀여움'],['people','육아 경험이 있는 부모','우리 집 이야기 같은 공감']].map(diagramCard).join('')+'</div><div class="storyTraits"><span>통통한 볼살</span><span>또렷하고 짜랑한 목소리</span><span>아빠와의 티격태격</span></div><p class="storyCaption">아이의 순수한 말과 가족 사이의 작은 갈등에서 유머와 애정을 끌어내는 AI 캐릭터 콘텐츠를 기획했습니다.</p>',
'<small>02　문제 발견 · 콘텐츠 개선</small><h3>공감이 조회수로 이어지는 과정</h3><div class="storyProblems"><span>AI 제작 비용</span><span>초반 낮은 조회수</span><span>바이럴 공식 불확실</span></div><div class="storyFilm"><div>'+inkIcon('film')+'<b>첫 3초 훅</b><small>상황 바로 전달</small></div><i>→</i><div>'+inkIcon('heart')+'<b>가족 공감</b><small>육아·일상 에피소드</small></div><i>→</i><div>'+inkIcon('spark')+'<b>마지막 반전</b><small>웃음과 여운</small></div></div><div class="storyLoop">'+inkIcon('refresh')+'<span>매일 제작 → 반응·요일·시간 분석 → 다음 영상 개선</span></div><p class="storyCaption">트렌드를 그대로 따라가기보다 손주를 그리워하는 마음, 부모의 육아 기억을 이야기로 만들었습니다.</p>',
'<small>03　매일의 실험이 만든 성과</small><h3>매일의 실험, 채널의 성장</h3><div class="storyNumbers"><div><b>2개월</b><small>매일 1편 제작</small></div><div><b>5,000</b><small>유튜브 구독자 달성</small></div><div><b>62만</b><small>단일 영상 최고 조회수</small></div></div><p class="storyCaption">시청자의 반응이 드러나는 소재와 게시 요일·시간을 파악하며 다음 콘텐츠에 반영했습니다. 콘텐츠 기획, AI 영상 생성, 편집, 계정 운영과 마케팅을 직접 진행했습니다.</p><button onclick="openArt(\'reel\',\'과자 편\')">과자 편 재생 ▷</button>']
const header=$('header'),progress=$('#progress'),nav=all('nav a'),clamp=x=>Math.max(0,Math.min(1,x))
paperGrain()
const pen=pencilCursor()
freehandPencil()
const move=(id,instant=false)=>{
 const target=typeof id==='number'?null:$(id)
 let dest=target?target.getBoundingClientRect().top+scrollY-header.offsetHeight:id
 if(id==='#contact')dest=$('#finish').getBoundingClientRect().top+scrollY+Math.max(-header.offsetHeight,$('#finish').offsetHeight-innerHeight-60)
 if(target?.matches('.study')&&!calm){
  const cover=target.previousElementSibling
  dest=cover.getBoundingClientRect().bottom+scrollY-cover.firstChild.offsetHeight-header.offsetHeight+1
 }
 if(lenis)lenis.scrollTo(dest,{immediate:instant,force:true,duration:.82})
 else scrollTo(0,dest)
}
const sketches=[
 ['바로 구매','큐브로 브랜드 체험','M78 144l72 -39 72 39 -74 41z M78 144v69l70 40 74 -40v-69M148 185v68'],
 ['마지막으로 본 잔액','확인 시점 + 남은 사용량','M68 102h166v159H68z M90 127h95M90 146h64M90 188h120v15H90z M90 196h83M90 232h37M185 231a16 16 0 1 0 32 0a16 16 0 1 0 -32 0M201 220v11l8 5'],
 ['국가 선택 후 종류 초기화','용도와 예산 선택 · 필터 유지','M64 135h180M64 167h180M64 199h180M110 123v26M183 154v26M93 187v26'],
 ['안내 메뉴에서 업무 찾기','신청 → 조회 → 출력','M42 133h60v72H42z M121 133h60v72h-60z M200 133h60v72h-60z']
]
const replays=all('.visual').map((el,i)=>{
 const [before,after,d]=sketches[i],mask=el.querySelector('.drawing');if(i>=2){mask.remove();return ()=>{}}
 const frame=i<2?'M41 63Q41 32 72 32L229 33Q260 33 260 61L259 310Q259 336 229 336L68 335Q41 335 42 309L41 62M128 48h44M65 79l170 2M74 287l154 1M127 319h46':'M5 83l288 2 1 183 -290 -2z M6 111h287M22 98h7m10 0h7m10 0h7M151 270v25m-49 0h97M30 238h230'
 mask.setAttribute('aria-hidden','true')
 mask.innerHTML='<svg viewBox="0 0 300 360"><path pathLength="1" d="'+frame+'"/><path pathLength="1" stroke="'+blue+'" d="'+d+'"/></svg><div class="revision"><i class="smudge"></i><span>'+before+'</span><b>'+after+'</b><i class="rubber"></i></div>'
 const repeat=document.createElement('button');repeat.className='repeat';repeat.textContent='↻ 설계 과정 다시 보기';el.append(repeat)
 let animations=[]
 function run(play){
  animations.forEach(a=>a.cancel());animations=[]
  mask.hidden=!play;mask.style.display=play?'grid':'none'
  if(!play)return
  if(i===0){animations=popFilm(mask);return}
  const tween=(target,frames,duration,delay=0)=>animations.push(target.animate(frames,{duration,delay,easing:'ease-in-out',fill:'both'}))
  mask.querySelectorAll('path').forEach((p,j)=>{p.style.strokeDasharray='1';tween(p,[{strokeDashoffset:1},{strokeDashoffset:0}],620,j*440)})
  tween(mask.querySelector('span'),[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',offset:.32},{clipPath:'inset(0 0% 0 0)',offset:.6},{clipPath:'inset(0 0 0 100%)'}],1450,520)
  tween(mask.querySelector('.rubber'),[{opacity:0,left:'-10%'},{opacity:1,left:'16%',transform:'rotate(12deg) translateY(8px)'},{opacity:1,left:'40%',transform:'rotate(24deg) translateY(-9px)'},{opacity:1,left:'68%',transform:'rotate(13deg) translateY(6px)'},{opacity:0,left:'95%'}],680,1320)
  tween(mask.querySelector('.smudge'),[{opacity:0},{opacity:1},{opacity:.43}],740,1480)
  tween(mask.querySelector('b'),[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)'}],440,1930)
  tween(mask,[{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 0 100%)'}],820,3180)
  animations.at(-1).onfinish=()=>mask.style.display='none'
 }
 repeat.onclick=()=>run(true)

 el.addEventListener('click',e=>{if(e.target.closest('.drawing'))run(false)})
 return run
})
const stats=all('.stats b')
stats.forEach(b=>{
 b.dataset.total=b.textContent
 b.parentElement.classList.add('marker');b.parentElement.insertAdjacentHTML('beforeend','<svg class="achievementCheck" viewBox="0 0 90 90" aria-hidden="true"><path pathLength="1" d="M10 46Q20 53 32 71Q54 43 80 16"/><path class="checkGrain" pathLength="1" d="M11 44Q23 57 32 69Q55 42 79 14"/></svg>')
})
const headers=new IntersectionObserver(entries=>entries.forEach(e=>{
 e.target.classList.toggle('seen',e.isIntersecting)








}),{rootMargin:'0px 0px -12% 0px'})
all('.wrap>h2,.brief>h2').forEach(el=>{
 el.insertAdjacentHTML('beforeend','<svg class="flourish" viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 11Q153 -1 297 5Q218 5 153 12"/></svg>')
 headers.observe(el.parentElement)
})
const gallery=[groups[3]]
const archive=$('#archive'),pin=$('.pin'),journal=$('.journal'),book=$('.book')
$('#tabs').innerHTML=tabs.slice(0,1).map((t,i)=>'<button id="tab'+i+'" role="tab" aria-controls="items">'+t+' <sup>'+gallery[i].length+'</sup></button>').join('')
const choices=all('#tabs button'),rail=paperRail($('#fold'),gallery[0])
const two=n=>String(n).padStart(2,'0')
let category=0,num=0,absolute=0,triggers=[],oldRail
function setSlide(n,instant=false){
 const rows=gallery[category],L=rows.length
 num=(n%L+L)%L;absolute=n;all('.jump button').forEach((b,i)=>b.toggleAttribute('aria-current',i===num))
 rail.go(n,instant||calm)
 $('#position').textContent=two(num+1)+' / '+two(L)
 $('#caption').textContent=rows[num][0]+' ↗'
 $('.leaf.center').setAttribute('aria-label',rows[num][0]+' 크게 보기')
 // Optional notes only for real discarded iterations.
 const memo=rows[num][3];$('#reject').hidden=!memo;$('#reject').textContent=memo||''
}
function choose(i){
 category=i
 oldRail=Math.round((triggers[0]?.progress||0)*(gallery[i].length-1))
 choices.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1})
 bin.setAttribute('aria-labelledby','tab'+i)
 rail.set(gallery[i]);setSlide(0,true)
}
choose(0)
// Load the small contact sheets even when a deep link skips the archive.
for(const i of [1,2])fetch(mediaRoot+'covers'+i+'.json').then(r=>r.json()).then(data=>{Object.assign(covers,data);refreshArt()}).catch(()=>{})
function swipe(el,cb){
 let x,y,suppress=false
 el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY;suppress=false},{passive:true})
 el.addEventListener('touchend',e=>{const dx=x-e.changedTouches[0].clientX
 if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(y-e.changedTouches[0].clientY)){suppress=true;cb(Math.sign(dx))}},{passive:true})
 el.addEventListener('click',e=>{if(suppress){e.preventDefault();e.stopPropagation();suppress=false}},true)
}
all('.prev,.next').forEach(b=>b.onclick=()=>setSlide(absolute+(b.matches('.prev')?-1:1)))
$('.leaf.center').onclick=$('#caption').onclick=()=>gallery[category][num][2]()
bin.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();setSlide(absolute+(e.key==='ArrowLeft'?-1:1))}}
let drag=null,blockClick=false,dragFrame=0,bannerRest=0
bin.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return
 drag={x:e.clientX,y:e.clientY,id:e.pointerId,offset:0}
 blockClick=false
})
bin.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return
 const dx=drag.x-e.clientX,dy=drag.y-e.clientY
 if(!blockClick){
  if(Math.max(Math.abs(dx),Math.abs(dy))<7)return
  if(Math.abs(dy)>Math.abs(dx)){drag=null;return}
  bin.setPointerCapture(e.pointerId);blockClick=true
 }
 drag.offset=Math.max(-1,Math.min(1,dx/(bin.clientWidth*.48)))
 if(!calm&&!dragFrame)dragFrame=requestAnimationFrame(()=>{
  dragFrame=0;if(drag)rail.drag(absolute+drag.offset)
 })
})
function releaseBanner(e){
 if(!drag||drag.id!==e.pointerId)return
 const delta=drag.offset
 drag=null;bannerRest=performance.now()+5000
 if(blockClick)setSlide(absolute+(e.type==='pointerup'&&Math.abs(delta)>.18?Math.sign(delta):0))
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])bin.addEventListener(event,releaseBanner)
bin.addEventListener('pointerleave',()=>{if(!blockClick)drag=null})
bin.addEventListener('click',e=>{if(blockClick&&e.detail){e.preventDefault();e.stopImmediatePropagation();blockClick=false}},true)
modal.addEventListener('close',()=>lenis?.start())
new MutationObserver(()=>{if(modal.open)lenis?.stop()}).observe(modal,{attributes:true,attributeFilter:['open']})
modal.onclick=e=>{if(e.target===modal&&!modal.matches(':hover'))modal.close()}
book.innerHTML=stories.map((s,i)=>'<article><figure><img loading="lazy" src="art/iseul-thumb-'+(i+1)+'.webp" alt="'+['결혼사진을 가리키는 이슬이 — 이게 누구야?','아빠와 장난치는 이슬이 — 눈 감아 봐!','엄마에게 봉투를 건네는 이슬이 — 얼마면 돼?'][i]+'"></figure><div>'+s+'</div></article>').join('')
let page=0
const pages=all('.book article'),turn=all('.turn button')
function flip(p){
 const old=page
 page=Math.max(0,Math.min(2,p))
 if(old!==page&&!calm){
  const face=pages[Math.min(old,page)];pages.forEach(el=>{if(el!==face){cancelAnimationFrame(el.bend);el.bend=0}});turnPaper(face,old>page)








 }
 pages.forEach((el,i)=>{
  if(calm){cancelAnimationFrame(el.bend);el.bend=0}if(!el.bend)bendSheet(el,i<page?1:0);el.style.zIndex=3-i
  el.inert=i!==page
 })
 $('.turn span').textContent='0'+(page+1)+' / 03'
 turn[0].disabled=page===0;turn[1].disabled=page===2
}
turn[0].onclick=()=>flip(page-1);turn[1].onclick=()=>flip(page+1)
swipe(book,d=>flip(page+d));flip(0)
new IntersectionObserver(([e])=>{
 if(!e.isIntersecting&&e.boundingClientRect.top>0){oldPage=0;flip(0)}
}).observe($('#story'))
function popFilm(mask){
 mask.innerHTML='<div class="film"><div class="handset">SEONGSU POP.</div><div class="cube">'+Array.from({length:6},(_,i)=>'<div style="--side:'+(i<4?'rotateY('+90*i+'deg)':'rotateX('+(i===4?90:-90)+'deg)')+'"><img src="folio/pop-'+i+'.webp" alt=""><b>SEONGSU<br>POP.</b></div>').join('')+'</div></div>'
 let anim=[]
 function play(el,frames,duration,delay){anim.push(el.animate(frames,{duration,delay,fill:'both',easing:el.classList.contains('cube')?'linear':'cubic-bezier(.38,.08,.2,1)'}))}
 const cube=mask.querySelector('.cube'),phone=mask.querySelector('.handset')
 ;[...cube.children].forEach((f,i)=>{
 const a=i*Math.PI/3
 play(f,[{transform:'translate3d('+Math.cos(a)*1.05*100+'%,'+Math.sin(a)*112+'%,0) scale(.75)'},{transform:'translate3d('+Math.cos(a)*100+'%,'+Math.sin(a)*104+'%,0) scale(.82)',offset:.45},{transform:'var(--side) translateZ(calc(var(--s)/2))'}],1980,i*60)
 f.lastChild.remove()
 })
 play(cube,[{transform:'none'},{transform:'none',offset:1173/4457.4},{transform:'rotateX(-19deg) rotateY(-38deg)',offset:2295/4457.4},{transform:'rotateX(-20deg) rotateY(316deg)',easing:'cubic-bezier(.45,0,.8,.45)',offset:4029/4457.4},{transform:'rotateY(360deg) scale(.015)'}],4457.4,0)
 phone.remove()
 const app=mask.parentElement.querySelector('iframe')
 anim.at(-1).onfinish=()=>{
 mask.style.display='none'
 if(app.contentDocument?.defaultView?.go)app.contentWindow.go('welcome');else app.src=mini[0]
 delete app.dataset.manual;send(app);startPopDemo(app)
 }
 return anim
}
const icons=['<rect x="1" y="5" width="22" height="15" rx="5" fill="currentColor"/><path fill="white" d="M10 9v7l6-3.5z"/>','<g fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="5"/><circle cx="18" cy="6" r=".7"/></g>','<path fill="currentColor" d="M13 2h4c0 3 2 5 6 5v4c-3 0-5-1-6-2v7a7 7 0 1 1-8-7v4a3 3 0 1 0 4 3z"/>']

const galleryTitles=['랜딩페이지','상세페이지','카드뉴스','게임']
const refreshArt=()=>{hydrate();rail.refresh()}

;[1,2,4,0].forEach((k,i)=>{
 const section=document.createElement('section'),rows=groups[k]
 section.className='collection type'+k;section.dataset.chapter='';section.id=['landing','detail','news','games'][i]
 section.innerHTML='<div class="wrap"><p class="label">'+two(i+11)+'　/　'+['Landing pages','Product pages','Card news','Games'][i]+'</p><h2>'+galleryTitles[i]+'</h2><div class="strip">'+rows.map(([name,img],j)=>'<button><span>'+img+'</span><small>'+two(j+1)+'　'+name+' ↗</small>'+(k===0?'<p>'+studies[4+j][2]+'</p>':'')+'</button>').join('')+'</div></div>'
 $('#extra').append(section)
 if(section.id==='detail') $('#extra').append($('#bomnal'))
 headers.observe(section.firstChild)
 section.querySelectorAll('button').forEach((btn,j)=>btn.onclick=rows[j][2])
})
all('.spread').forEach(panel=>{
 const tabs=[...panel.querySelectorAll('.chooser button')],pair=[...panel.querySelector('.sheets').children]
 let current=0
 function toggle(n){
  n=Math.max(0,Math.min(pair.length-1,n));const old=current;current=n
  tabs.forEach((b,i)=>{b.setAttribute('aria-pressed',n===i);if(b.hasAttribute('aria-selected'))b.setAttribute('aria-selected',n===i);pair[i].inert=n!==i})
  const face=pair[Math.min(old,n)]
  pair.forEach((el,i)=>{
   el.style.zIndex=pair.length-i
   if(calm||el!==face){cancelAnimationFrame(el.bend);el.bend=0;bendSheet(el,i<n?1:0)}
  })
  if(!calm&&old!==n)turnPaper(face,old>n)
  else if(!face.bend)bendSheet(face,Math.min(old,n)<n?1:0)
  panel.classList.toggle('second',n>0)
  if(panel.classList.contains('appSpread')){
   panel.querySelector('.appTurn output').textContent=String(n+1).padStart(2,'0')+' / 03'
   panel.querySelector('.appPrev').disabled=n===0;panel.querySelector('.appNext').disabled=n===pair.length-1
  }
 }
 tabs.forEach((b,i)=>b.onclick=()=>toggle(i))
 if(panel.classList.contains('appSpread')){
  panel.querySelector('.appPrev').onclick=()=>toggle(current-1)
  panel.querySelector('.appNext').onclick=()=>toggle(current+1)
 }
 swipe(panel,d=>toggle(current+d))
 document.addEventListener('playbackchange',()=>{if(calm)toggle(current)})
})
const profileLinks=social.map(([name,url],i)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer" class="socialPill" aria-label="천방지축 이슬이 '+name+' 계정 새 창에서 열기">'+socialIcons[i]+'<span>'+name+'</span></a>').join('')
$('.net')?.remove()
const storySocial=document.createElement('div')
storySocial.className='storySocial';storySocial.setAttribute('aria-label','천방지축 이슬이 채널 바로가기')
storySocial.innerHTML=profileLinks
$('#story .book article:first-child>div').prepend(storySocial)
const gamesSection=$('#games')
$('#cases').append(gamesSection)
gamesSection.innerHTML=groups[0].map(([name],i)=>'<article class="gameScene">'+scene(i)+'<div class="wrap seen"><p class="label">09　/　GAME　0'+(i+1)+'</p><h2>'+name+'</h2><p>'+studies[4+i][2]+'</p><button>게임 소개 ↗</button> '+link(studies[4+i][6],'게임 시작')+'</div></article>').join('')
function refreshGames(){}


















all('.gameScene').forEach((el,i)=>{
 el.dataset.idx=i;el.querySelector('button').onclick=groups[0][i][2];
})



const dots=document.createElement('div')
dots.className='jump'
dots.innerHTML=gallery[0].map(([name],i)=>'<button title="'+name+'" aria-label="'+name+'">'+two(i+1)+'</button>').join('')
$('.controls').after(dots)
;[...dots.children].forEach((b,i)=>b.onclick=()=>setSlide(i))
dots.firstChild.setAttribute('aria-current','true')

const effects=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>target.classList.toggle('active',isIntersecting)),{rootMargin:'0px 0px -8% 0px'})
all('.cover,.mark,.strip button').forEach(el=>effects.observe(el))
function transitions(){
 const H=innerHeight,bar=header.offsetHeight
 all('.cover').forEach(el=>{
  const y=el.getBoundingClientRect().top
  const travel=el.offsetHeight-el.firstChild.offsetHeight
  const raw=bar-y>=travel-1?1:clamp((bar-y)/Math.max(1,travel)),p=raw*raw*(3-2*raw)
  const stage=el.nextElementSibling.querySelector('.visual')
  const sr=stage.getBoundingClientRect()
  const visible=Math.min(H,sr.bottom)-Math.max(bar,sr.top)
  const index=Number(el.id.slice(-1))
  if(!calm && p>.64 && visible>Math.min(140,sr.height*.26)){
   if(!stage.dataset.played){stage.dataset.played='1';replays[index](true)}
  }else if((calm||p<.3||visible<=0)&&stage.dataset.played){
   delete stage.dataset.played;replays[index](false)
  }
  el.classList.toggle('turning',!calm&&raw>.015)
  el.firstChild.style.visibility=p>=1&&!calm?'hidden':'visible'
  bendSheet(el.firstChild,calm?0:p)


 })
 all('.strip').forEach(el=>{
  const box=el.closest('section'),y=box.getBoundingClientRect().top
  if(y>H||y< -box.offsetHeight)return
  const horizontal=box.matches('.type1')&&!calm&&innerWidth>740&&H>=520&&window.ScrollTrigger
  el.style.transform=horizontal?'translate3d('+(-Math.max(0,el.scrollWidth-el.clientWidth)*clamp((bar-y)/(box.offsetHeight-H+bar)))+'px,0,0)':''
 })
}
addEventListener('resize',requestSync)

all('.strip button').forEach(btn=>btn.onfocus=()=>{
 if(!btn.matches(':focus-visible'))return
 const el=btn.parentElement,box=el.closest('section')
 if(el.style.transform&&el.scrollWidth>el.clientWidth){
  const p=clamp((btn.offsetLeft+btn.offsetWidth/2-el.clientWidth/2)/(el.scrollWidth-el.clientWidth))
  move(box.offsetTop-header.offsetHeight+p*(box.offsetHeight-innerHeight+header.offsetHeight),true)
 }
})
const chapters=all('[data-chapter]')
let chapter=0,anim,oldPage
function sync(){
 anim=0
 const y=scrollY,h=innerHeight,ratio=clamp(y/Math.max(1,document.documentElement.scrollHeight-h))
 progress.style.transform='scaleX('+ratio+')'
 const part=chapters.reduce((a,el,i)=>el.getBoundingClientRect().top<=h*.45?i:a,0)
  transitions();gameScroll();pen(ratio,part!==chapter&&y>0);chapter=part
 const current=(ratio>.985||chapters[chapter].id==='finish')?'contact':(chapters[chapter].id==='top'?'':chapters[chapter].id==='results'?'results':chapters[chapter].id==='profile'?'profile':'cases')
 nav.forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+current))
}
function requestSync(){if(!anim)anim=requestAnimationFrame(sync)}
if(window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);gsap.ticker.add(t=>lenis?.raf(t*1000))}
function setup(){
 refreshGames();lenis?.destroy();lenis=null;triggers.forEach(t=>t.kill());triggers=[]
 document.body.classList.toggle('motion',!calm)
 $('#motion').setAttribute('aria-pressed',calm)
 if(calm){
  replays.forEach(run=>run(false))
  stats.forEach(b=>{cancelAnimationFrame(b.tick);clearTimeout(b.checkTimer);b.textContent=b.dataset.total;b.parentElement.classList.add('checked','marked')})
 }else{
  if(window.Lenis&&window.gsap){lenis=new Lenis({lerp:.115,autoRaf:false});if(window.ScrollTrigger)lenis.on('scroll',ScrollTrigger.update)}
  document.body.classList.toggle('gs',!!window.ScrollTrigger);if(window.ScrollTrigger&&innerHeight>=520){
   oldRail=oldPage=0
   if(innerHeight>=660)triggers.push(ScrollTrigger.create({trigger:$('#story'),start:'top top+='+header.offsetHeight,end:()=>'+='+Math.max(1,$('.pages-pin').offsetHeight-journal.offsetHeight),onUpdate:t=>{
    const step=t.progress<.35?0:t.progress<.72?1:2;if(step!==oldPage){oldPage=step;flip(step)}
   }}))
  }
 }
 all('.device iframe').forEach(f=>{if(f.src.includes('seongsu'))send(f)})
 sync()
}
function changeMode(next){
 const anchor=chapters[chapter],offset=Math.max(0,scrollY-anchor.offsetTop)
 calm=next
 if(calm){
  all('video').forEach(v=>{v.autoplay=false;v.pause()})
  rail.go(absolute,true)
  flip(page)
  all('.sheets>div').forEach(face=>{cancelAnimationFrame(face.bend);face.bend=0})
 }
 setup();document.dispatchEvent(new Event('playbackchange'));lenis?.resize()
 if(chapter>0)move(anchor.offsetTop+Math.min(offset,Math.max(0,anchor.offsetHeight-innerHeight)),true)
}
$('#motion').onclick=()=>changeMode(!calm)
motionPref.onchange=e=>changeMode(e.matches)
all('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey)return
 e.preventDefault();if(location.hash!==a.hash)history.pushState(null,'',a.hash)
 move(a.hash,a.hash==='#cases'||Math.abs($(a.hash).getBoundingClientRect().top)>innerHeight*3)
}))
function restore(){if(/^#(top|cases|results|case[0-3]|cover[0-3]|landing|detail|bomnal|news|games|story|profile|archive|contact)$/.test(location.hash))move(location.hash,true)}
addEventListener('popstate',restore)
addEventListener('scroll',requestSync,{passive:true})
setup()
letterpress($('#letters'))
document.fonts.ready.then(()=>{closingPigment();window.ScrollTrigger?.refresh();restore()})
new ResizeObserver(closingPigment).observe($(".closing"))

// A moving crease keeps the printed face intact until the narrow curled edge reaches it.
function bendSheet(el,t){
 const w=el.offsetWidth,h=el.offsetHeight
 if(el.foldProgress===t&&el.foldWidth===w&&el.foldHeight===h)return
 el.foldProgress=t;el.foldWidth=w;el.foldHeight=h
 el.style.setProperty('transform','none','important')
 if(t<=0||t>=1){
  el.style.clipPath=t?'inset(0 100% 0 0)':'none'
  el.style.setProperty('--back','none')
  el.style.removeProperty('filter')
  return
 }
 const angle=.07+.12*Math.sin(Math.PI*t),nx=Math.cos(angle),ny=Math.sin(angle)
 const radius=Math.min(w*.11,86)*Math.pow(Math.sin(Math.PI*t),.55)
 const edge=(w*nx+h*ny+12)*(1-t)-12*t
 const corners=[[0,0],[w,0],[w,h],[0,h]]
 function half(points,bound,keepLeft){
  const out=[]
  points.forEach((p,i)=>{
   const q=points[(i+1)%points.length],u=p[0]*nx+p[1]*ny-bound,v=q[0]*nx+q[1]*ny-bound
   if(keepLeft?u<=0:u>=0)out.push(p)
   if(u*v<0)out.push(p.map((z,k)=>z+(q[k]-z)*u/(u-v)))
  })
  return out
 }
 const polygon=pts=>pts.length>=3?'polygon('+pts.map(([x,y])=>x+'px '+y+'px').join(',')+')':'inset(0 100% 0 0)'
 const face=half(corners,edge,true)
 el.style.clipPath=polygon(face)
 // Only the physical bent strip and its contact shadow obscure the drawing.
 el.style.setProperty('--back','block')
 el.style.setProperty('--shape',polygon(half(face,edge-radius,false)))
 el.style.setProperty('--shadow-shape',polygon(half(face,edge-radius-19,false)))
 el.style.setProperty('--angle',90+angle*180/Math.PI+'deg')
 el.style.setProperty('--crease',edge+'px')
 el.style.setProperty('--radius',radius+'px')
}
function turnPaper(face,back){
 cancelAnimationFrame(face.bend)
 const start=performance.now(),from=face.foldProgress??(back?1:0),end=back?0:1
 function tick(now){
 const f=clamp((now-start)/Math.max(260,1080*Math.abs(end-from)))
 const smooth=f*f*(3-2*f)
 bendSheet(face,from+(end-from)*smooth)
 if(f<1)face.bend=requestAnimationFrame(tick)
 else face.bend=0
 }
 face.bend=requestAnimationFrame(tick)
}
;(()=>{
const countView=new IntersectionObserver(entries=>entries.forEach(e=>{
 const b=e.target,n=+b.dataset.total
 if(calm){cancelAnimationFrame(b.tick);clearTimeout(b.checkTimer);b.textContent=b.dataset.total;b.parentElement.classList.add('checked','marked');b.started=false;return}
 if(!e.isIntersecting){
  cancelAnimationFrame(b.tick);clearTimeout(b.checkTimer);b.started=false
  b.parentElement.classList.remove('checked','marked')
  b.textContent=n%1?'0.0':'0'
  return
 }
 if(e.intersectionRatio<.55||b.started)return
 b.started=true
 cancelAnimationFrame(b.tick);clearTimeout(b.checkTimer)
 b.parentElement.classList.remove('checked','marked')
 const start=performance.now()
 function frame(now){
 const p=calm?1:Math.max(0,Math.min(1,(now-start)/1250))
 b.textContent=(n*(1-(1-p)**2)).toFixed(n%1?1:0)
 if(p<1)b.tick=requestAnimationFrame(frame)
 else {
  b.parentElement.classList.add('marked')
  b.checkTimer=setTimeout(()=>{if(b.started&&!calm)b.parentElement.classList.add('checked')},720)
 }
 }
 frame(start)
}),{threshold:[0,.55]})
document.addEventListener('playbackchange',()=>{
 stats.forEach(b=>{b.started=false;cancelAnimationFrame(b.tick);clearTimeout(b.checkTimer);countView.unobserve(b);countView.observe(b)})
})
stats.forEach(b=>{b.style.setProperty('min-width',b.getBoundingClientRect().width+'px','important');countView.observe(b)})
const paint=[
['#267961','M60 113L201 39 346 106 210 188Z M60 113L210 188 208 369 67 283Z','M210 188L346 106 341 287 208 369Z'],
['#167978','M201 100A79 79 0 1 0 281 179L201 180Z','M216 84Q282 85 296 164L216 165Z'],
['#963956',drawings[2].split(' M')[0],'M266 218Q315 209 370 218Q316 354 266 218'],
['#455bad','M51 81L308 48 352 327 96 366Z','M288 307A32 32 0 1 1 287 306']]
all('.studyArt').forEach((svg,i)=>{
 let [tone,a,b]=paint[i]
 svg.closest('.cover').style.setProperty('--tone',tone)
 svg.insertAdjacentHTML('afterbegin','<defs><pattern id="shade'+i+'" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(31)"><rect width="6" height="6" fill="'+tone+'" opacity=".32"/><line x1="2" y1="0" x2="2.7" y2="6" stroke="'+tone+'" stroke-width="3"/></pattern></defs><g stroke="none"><path style="fill:url(#shade'+i+');opacity:.72" d="'+a+'"/><path style="fill:#fa996f;opacity:.68" d="'+b+'"/></g>')
})
const toggle=document.createElement('button')
function refreshToggle(){
 toggle.disabled=calm
 toggle.textContent=calm?'자동 넘김 꺼짐':stopped?'자동 넘김 시작':'자동 넘김 멈춤'
}
$('#caption').after(toggle);toggle.className='autoBtn'
let stopped=false
toggle.onclick=()=>{stopped=!stopped;refreshToggle()}
document.addEventListener('playbackchange',refreshToggle)
refreshToggle()
setInterval(()=>{
 if(calm||drag||performance.now()<bannerRest||stopped||modal.open||document.hidden||$('.leaf.center').matches(':hover')||archive.matches(':focus-visible'))return
 const r=pin.getBoundingClientRect()
 if(r.top<innerHeight*.45&&r.bottom>innerHeight*.55)setSlide(absolute+1)
},5000)
const glow=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('marked',e.isIntersecting)),{threshold:.5})
all('.cover aside p,.book h3,.opening em,.facts dd:last-child,.brief h2').forEach(el=>{el.classList.add('marker');glow.observe(el)})
})()

;(()=>{
const sets=[
 ['스킬','Figma|e45742|F Photoshop|276ba4|Ps Illustrator|bd5719|Ai Premiere_Pro|7150ab|Pr HTML|da5128|5 CSS|276bb5|3 JavaScript|91710a|JS'],
 ['Tools','GSAP|348244|GS Git|c35538|git GitHub|393644|GH VS_Code|237cc4|<>'],
 ['AI','Gemini|5263bf|✦ GPT|217968|◎ Claude|c55a39|✳ 뮤즈AI|934881|M 구글에이전트|3869aa|G Google_Flow|3976ba|F Kling_AI|297975|K Newtake_AI|85519f|N']]
function icon(item){
 const [name,color,txt]=item.split('|')
 const glyph={
 Figma:'<circle cx="30" cy="30" r="7" fill="#25a6d0"/><rect x="16" y="9" width="28" height="14" rx="7" fill="#e55c44"/><circle cx="23" cy="30" r="7" fill="#9862bd"/><circle cx="23" cy="44" r="7" fill="#329878"/>'.replace('30','37'),
 Gemini:'<path d="M30 6Q33 27 54 30Q33 33 30 54Q27 33 6 30Q27 27 30 6"/>',
 Git:'<path d="M30 8L52 29 30 52 8 30Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M21 17L39 35M29 25V40" stroke="currentColor" stroke-width="3"/><circle cx="29" cy="25" r="4"/><circle cx="39" cy="35" r="4"/><circle cx="29" cy="40" r="4"/>',
 GitHub:'<path d="M20 46Q10 42 11 29Q11 13 29 10Q46 10 49 27Q51 42 37 47V40L35 36Q46 33 42 23L41 16 34 19Q30 18 25 19L18 16 19 23Q14 34 26 36L24 40Q19 42 16 37L14 37Q18 45 24 43V48Z"/>',
 VS_Code:'<path d="M9 21L15 17 26 25 41 10 50 14V46L41 50 26 35 15 43 9 39 21 30ZM32 30L41 37V23Z" fill-rule="evenodd"/>',
 Claude:Array.from({length:12},(_,k)=>'<path transform="rotate('+30*k+' 30 30)" d="M28 30L27 12L31 10L32 31Z"/>').join(''),
 GPT:Array.from({length:6},(_,i)=>'<rect transform="rotate('+60*i+' 30 30)" x="21" y="10" width="18" height="27" rx="8" fill="none" stroke="currentColor" stroke-width="3"/>').join(''),
 구글에이전트:'<g fill="none" stroke="currentColor" stroke-width="3"><path d="M30 12V20M14 24Q14 19 20 20L42 21Q47 21 46 27L45 40Q44 45 39 44L17 43Q13 43 14 37Z M24 28V35M36 28V35"/></g><circle cx="30" cy="12" r="3"/>',
 Google_Flow:'<g fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 36Q17 14 34 23Q41 28 50 15M10 44Q19 22 34 31Q44 36 51 24"/><path d="M34 12V20M30 16H38M48 37V45M44 41H52"/></g>',
 Kling_AI:'<g fill="none" stroke="currentColor" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"><path d="M30 18C18 6 6 18 13 30L26 45Q32 51 39 44L48 34C58 23 44 9 34 20L17 37Q10 45 20 49"/><path d="M21 23L36 38Q46 45 50 34"/></g>',
 Newtake_AI:'<g fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 27H49V48H12ZM12 27L9 19L44 10 48 18ZM19 17L26 24M32 14L39 21"/><path d="M26 32L38 38 26 44Z" fill="currentColor"/></g><path d="M49 6L51 11 56 13 51 15 49 20 47 15 42 13 47 11Z"/>'

 }[name]||'<text x="30" y="39" text-anchor="middle" font-size="24" font-weight="900">'+txt+'</text>'
 return '<li style="color:#'+color+'"><svg aria-hidden="true" viewBox="0 0 60 60"><path d="M12 5L49 4Q56 5 56 14L55 48Q55 56 46 55L12 56Q4 55 5 45L4 14Q4 6 12 5Z" stroke="currentColor" stroke-width="2.5" fill-opacity=".14"/>'+glyph+'</svg>'+name.replaceAll('_',' ')+'</li>'
}
$('.toolRows').innerHTML=sets.map(([label,items])=>'<div><h4>'+label+'</h4><ul class="miniTools">'+items.split(' ').map(icon).join('')+'</ul></div>').join('')
const arrow={'↗':-40,'↘':40,'↓':90,'←':180,'→':0,'↑':-90,'↻':-35}
function arrows(){
 all('button,.strip small').forEach(el=>{
 for(const n of [...el.childNodes])if(n.nodeType===3&&/[↗↘↓←→↑↻]/.test(n.data)){
 const span=document.createElement('i')
 span.style.fontStyle='normal';span.innerHTML=n.data.replace(/[↗↘↓←→↑↻]/g,x=>'<svg aria-hidden="true" class="inkArrow" style="transform:rotate('+arrow[x]+'deg)" viewBox="0 0 42 32"><path d="M3 17Q21 14 38 16M24 4L39 16 25 28M5 18L38 15 26 26"/></svg>')
 n.replaceWith(span)
 }
 })
}
arrows();new MutationObserver(arrows).observe($('#news .strip'),{childList:true,subtree:true})
document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute"><defs><filter id="sketched"><feColorMatrix type="saturate" values="1.5"/><feConvolveMatrix order="3" kernelMatrix="0 -1 0 -1 5 -1 0 -1 0" divisor="1" preserveAlpha="true"/><feComponentTransfer>'+['R','G','B'].map(x=>'<feFunc'+x+' type="discrete" tableValues=".16 .28 .47 .63 .76 .87 .94 1"/>').join('')+'</feComponentTransfer></filter></defs></svg>')
all('.gameScene').forEach(el=>effects.observe(el))
})()

function scene(i){
const repeatArt=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('')
const paths=[
'<path fill="#a3d9d4" d="M12 120Q95 10 284 49T589 117L563 383Q374 434 36 371Z"/>'+repeatArt(9,k=>'<path fill="none" opacity=".26" d="M45 '+(92+k*32)+'q74 -26 154 0t176 0t177 0"/>')+
'<path fill="#527890" d="M54 182Q119 117 250 118L213 47Q276 59 311 120Q403 134 467 176L543 95 517 189 551 237 467 206Q367 219 281 229L300 283 211 234Q115 234 54 182Z"/><path fill="#fffbed" d="M56 183Q117 214 155 190Q275 224 467 204L278 231 236 206 210 233Q102 225 56 183"/><circle cx="127" cy="163" r="6"/><path fill="none" d="M179 159q-9 14 0 29m11-30q-9 14 0 29m11-30q-9 14 0 29"/>'+
repeatArt(11,k=>'<path transform="translate('+(k<5?27+k*20:355+k*18)+' 388) scale(1 '+(.55+k%3*.27)+')" fill="#37887c" d="M0 0C-46-84 27-70 4-157C56-88-17-79 24 0Z"/>')+
repeatArt(4,k=>'<g transform="translate('+(151+k*72)+' '+(298+k%2*39)+')"><path fill="#f4aa59" d="M0 0Q26-31 55 0Q25 28 0 0L-14 15V-15Z"/><circle cx="43" r="3"/></g>'),
'<path fill="#dfebec" d="M35 64L563 34 571 341 26 361Z"/><path fill="#97c6df" d="M56 89L305 77V226H59Z"/><path d="M140 85V222M220 82V222M60 143H300" fill="none"/><path fill="#deb68d" d="M46 264L482 234 567 286 107 323Z M107 324V405H128V320M527 290V374H545V289"/><path fill="#354660" d="M238 116L417 102 422 220 246 230Z M320 225V261H344V225"/><path fill="#faf4df" d="M251 128L405 117 408 209 258 218Z"/><path fill="#f38b70" d="M265 138H299V171H265Z M469 83L519 90 514 141 462 131Z"/><path fill="#6984a2" d="M74 216Q52 154 149 168Q205 165 200 240L188 324H78Z M76 318Q242 281 259 322L246 348 86 354Z M142 350V391L85 405H213L162 390V350"/><path fill="#fff" d="M441 204H489V263H445Z M489 213Q530 211 490 247Z"/><path d="M320 150L380 191M380 145L325 190M450 191q-16-16 0-29M474 191q-16-16 0-29" fill="none"/>',
'<path fill="#f5dfd0" d="M22 74L570 34 584 342 46 383Z"/><path fill="none" stroke-width="6" stroke="#aa5041" d="M29 133H571M30 195H570M31 263H578"/><ellipse cx="300" cy="356" rx="100" ry="34" fill="#333848"/><ellipse cx="300" cy="348" rx="74" ry="20" fill="#d4bfaa"/>'+
repeatArt(2,k=>'<g transform="'+(k?'translate(600 0) scale(-1 1)':'')+'"><path fill="#cb8766" d="M146 218L160 164 129 129Q110 93 163 81L183 92 196 74 184 45Q204 1 241 43L250 78 231 94 215 85 207 111 186 215Z M125 253L101 309 66 366 100 367 140 320 162 274 M196 252L238 289 256 351H285L267 274 228 234"/><path fill="#302d38" d="M188 68Q157 8 221 21L251 41 210 48 205 72Z M62 356L101 354 119 383H53Z M247 331L282 330 302 352H251Z"/><path fill="'+(k?'#477ab3':'#d64e43')+'" d="M137 190L193 201 237 245 199 269 174 242 159 287 105 254Z M210 107Q197 71 230 76Q265 90 232 124Z M248 121Q242 87 274 94Q304 106 279 137Z"/><path fill="#dd9977" d="M143 118Q144 88 165 109L183 141 211 99 230 121 184 177Q159 170 143 118 M201 146L251 116 269 137 191 172"/></g>')]
return '<svg class="plate" viewBox="0 0 600 430" aria-hidden="true"><defs><pattern id="hatch'+i+'" width="5" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M1 0L2 7" stroke="#fff" stroke-width="1.5"/></pattern><g id="scene'+i+'" stroke="#29374a" stroke-linejoin="round" stroke-width="3">'+paths[i]+'</g></defs><use href="#scene'+i+'"/><use href="#scene'+i+'" transform="translate(2 -1)" opacity=".21"/><rect width="600" height="420" fill="url(#hatch'+i+')" opacity=".52"/></svg>'
}
;(()=>{
 const extras=[
 '<path fill="#f2bc65" d="M10 40Q-7 -10 37 -8Q81 -3 46 41L27 69Z"/><circle cx="30" cy="16" r="9" fill="white"/><path fill="#c3e8d6" d="M298 288l94 -24 10 57 -95 23Z"/><text x="312" y="317" transform="rotate(-14 312 317)">POP UP</text><text x="278" y="34">Seongsu</text>',
 '<path fill="#f6cf87" d="M18 195l116 -15 11 96 -110 12Z"/><text x="42" y="237">D – 3</text><path fill="#b9d9ee" d="M286 46H388V126H286Z"/><path d="M286 68H387M310 36V57M362 36V57M312 93l14 13 30 -28"/><text x="312" y="300">Renewal</text>',
 '<path fill="#89a669" d="M266 78Q274 15 330 29Q297 87 266 78M260 78Q198 65 212 26Q257 41 260 78"/>'+[0,1,2,3,4,5].map((k)=>'<circle cx="'+[229,257,285,242,271,257][k]+'" cy="'+[93,91,93,116,117,139][k]+'" r="15" fill="#b46f87"/>').join('')+'<text x="12" y="178">Vintage</text>',
 '<path fill="#edbd78" d="M265 305l110 -196 24 13 -114 196 -34 24Z"/><path fill="#b6d0e4" d="M9 30L158 7 165 80 19 97Z"/><text x="30" y="66" transform="rotate(-9 30 66)">Artist ID</text><path d="M51 189Q-25 182 24 134L68 122"/>']
 all('.studyArt').forEach((s,i)=>s.insertAdjacentHTML('beforeend','<g class="extras" style="stroke-width:2">'+extras[i]+'</g>'))
})()

;(()=>{
const revisions=[
 {title:'바닷속을 직접 탐험하고 채집하는 재미',intent:'해루질 유튜브에서 시작한 아이디어. 직접 바다에 들어가기 어려워도 심해를 탐험하고 바다의 소리와 채집을 경험하도록.',fixes:[['wave','수중 빛·질감 표현','image','수중 레퍼런스·3D 연출',''],['fish','생물 외형·헤엄·공격','fish','생물 동작·포획 개선',''],['sound','수중 체험감 부족','sound','물소리·도구별 효과음','']],loop:'탐험 → 발견 → 집게·채집망·작살 → 채집'},
 {title:'가상 공간에서 느끼는 파괴의 손맛',intent:'오프라인 스트레스 해소 룸에서 착안. 집·사무실·폐허·창고에서 물건을 부수거나 도미노를 즐기도록.',fixes:[['box','잡기·던지기·내려치기','glove','물리 조작 반복 개선',''],['box','물체 간 충돌 표현','spark','파편·재질별 타격음',''],['refresh','단조로운 반복 플레이','cube','도미노·다양한 도구','']],loop:'장소 선택 → 잡기 → 투척·타격 → 파손'},
 {title:'한 발을 고정한 채 펼치는 근접 공방',intent:'블랙컴뱃의 타이어 난타전과 액션 강사 경험을 바탕으로, 가까운 거리에서 쉼 없이 겨루는 게임을 기획.',fixes:[['person','인간형 3D 동작 구현','person','관절 분리·자연스러운 포즈',''],['glove','타격 접촉·회피 판정','check','타점과 접촉 판정 개선',''],['levels','복잡한 키보드 조작','levels','레벨별 기술 해금','']],loop:'발 고정 → 펀치·회피 → 타격 판정 → 승패'}]
function gameNote(i){
 const n=revisions[i]
 return '<div class="gameMemo"><p class="label">'+groups[0][i][0]+'　/　작업 노트</p><h3>'+n.title+'</h3><p class="gameIntent">'+n.intent+'</p><div class="gameMeta"><span>1인 프로젝트</span><span>3일</span><span>Gemini · ChatGPT</span></div>'+fixDiagram(n.fixes)+'<div class="gameLoop">'+inkIcon('arrow')+'<span>'+n.loop+'</span></div>'+link(studies[4+i][6],'게임 시작')+'</div>'
}
all('.gameScene').forEach((el,i)=>{
 const sheet=document.createElement('div')
 sheet.className='gChapter'
 el.before(sheet)
 sheet.innerHTML='<div class="gPin"><div class="gTrack"><section class="gNote">'+gameNote(i)+'<figure></figure></section></div></div>' 
 sheet.querySelector('.gTrack').prepend(el)
 // Separate scenery, subject and foreground without disturbing their local transforms.
 const root=el.querySelector('defs g[id]'),parts=[...root.children]
 const [mid,near]=[[10,14],[3,7],[2,4]][i]
 sheet.layers=[parts.slice(0,mid),parts.slice(mid,near),parts.slice(near)].map(nodes=>{
  const group=document.createElementNS(root.namespaceURI,'g')
  root.append(group);group.append(...nodes);return group
 })
 const slot=sheet.querySelector('figure')
 slot.innerHTML=gameVideo(i)+'<button class="videoRetry" hidden>▶ 미리보기 재생</button>'
 const video=slot.querySelector('video'),retry=slot.querySelector('button')
 video.muted=true;video.defaultMuted=true;video.playsInline=true
 let wanted=false,attempt=0
 function playback(){
  const r=slot.getBoundingClientRect(),b=sheet.getBoundingClientRect()
  const x=Math.max(0,Math.min(innerWidth,r.right,b.right)-Math.max(0,r.left,b.left))
  const y=Math.max(0,Math.min(innerHeight,r.bottom,b.bottom)-Math.max(header.offsetHeight,r.top,b.top))
  const visible=x*y/Math.max(1,r.width*r.height)>.19
  const run=visible&&!calm&&!document.hidden&&!modal.open
  if(run===wanted)return
  wanted=run;const ticket=++attempt
  if(run){video.muted=true;retry.hidden=true;video.play().catch(()=>{if(ticket===attempt&&wanted)retry.hidden=false})}
  else{video.pause();retry.hidden=!visible||!calm}
 }
 retry.onclick=()=>{video.muted=true;video.play().then(()=>retry.hidden=true).catch(()=>retry.hidden=false)}
 video.addEventListener('playing',()=>{retry.hidden=true})
 video.addEventListener('error',()=>{retry.hidden=false;retry.textContent='↻ 영상 다시 불러오기';retry.onclick=()=>{video.load();video.play().then(()=>{retry.hidden=true;retry.textContent='▶ 미리보기 재생'}).catch(()=>{})}})
 sheet.controlPreview=playback
 new IntersectionObserver(playback,{threshold:[0,.1,.2,.4,.8]}).observe(slot)
 document.addEventListener('playbackchange',()=>{wanted=!calm?false:true;playback()})
 document.addEventListener('visibilitychange',playback)
 new MutationObserver(playback).observe(modal,{attributes:true,attributeFilter:['open']})
 requestAnimationFrame(playback)

})
const landingLogos=["<svg aria-hidden=\"true\" viewBox=\"0 0 220 84\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n            <rect x=\"2\" y=\"2\" width=\"216\" height=\"80\" rx=\"8\" fill=\"#D51224\"/>\n            <rect x=\"6\" y=\"6\" width=\"208\" height=\"72\" rx=\"6\" fill=\"#FFFFFF\"/>\n            <text x=\"110\" y=\"46\" text-anchor=\"middle\" fill=\"#D51224\" font-family=\"Oswald, Impact, sans-serif\" font-weight=\"700\" font-size=\"38\" letter-spacing=\"1.5\">FIVE GUYS</text>\n            <rect x=\"18\" y=\"53\" width=\"184\" height=\"20\" rx=\"4\" fill=\"#D51224\"/>\n            <text x=\"110\" y=\"67\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-family=\"Oswald, sans-serif\" font-weight=\"700\" font-size=\"12.5\" letter-spacing=\"2.2\">BURGERS and FRIES</text>\n          </svg>","<svg class=\"brandDyson\" viewBox=\"0 0 99 37.7\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"dyson\"><path fill=\"currentColor\" d=\"M14,18.7c0,2.5-2,4.5-4.5,4.5c-2.5,0-4.5-2-4.5-4.5c0-2.5,2-4.5,4.5-4.5l4.5,0L14,18.7z M19,0.2H14v9.1c-1.7,0-3.4,0-4.5,0c-5.2,0-9.4,4.2-9.4,9.4c0,5.2,4.2,9.4,9.4,9.4c5.2,0,9.4-4.2,9.4-9.4c0-2.6,0-9.4,0-9.4L19,0.2z\" /><path fill=\"currentColor\" d=\"M68.7,23.2c2.5,0,4.5-2,4.5-4.5c0-2.5-2-4.5-4.5-4.5c-2.5,0-4.5,2-4.5,4.5C64.3,21.2,66.3,23.2,68.7,23.2 M59.4,18.7c0-5.2,4.2-9.4,9.4-9.4c5.2,0,9.4,4.2,9.4,9.4c0,5.2-4.2,9.4-9.4,9.4C63.6,28.1,59.4,23.9,59.4,18.7\" /><path fill=\"currentColor\" d=\"M93.9,18.7c0-2.4-2-4.4-4.4-4.4c-2.4,0-4.4,2-4.4,4.4c0,1.2,0,9,0,9c-2.5,0-4.9,0-4.9,0s0-6.4,0-9c0-5.2,4.2-9.4,9.4-9.4c5.2,0,9.4,4.2,9.4,9.4c0,2.6,0,9,0,9s-2.4,0-4.9,0C93.9,27.7,93.9,19.9,93.9,18.7\" /><path fill=\"currentColor\" d=\"M47.9,15.5c-0.7-0.5-0.5-1.3,0.7-1.6c1.5-0.4,4.1-0.1,6.3,0.9l2.3-3.2c-1-0.8-3.2-1.9-6.4-2.1c0,0-5.4-0.7-7.6,3.4c0,0-1.9,3.8,1.9,6.2c2.3,1.4,6.3,2,7.6,2.6c1,0.6,0.7,1.7-0.8,2c-2.6,0.6-6-0.9-7.1-1.7l-2.4,3.3c1.6,1.2,3.6,2.3,6.8,2.8c0,0,5.1,0.9,7.9-2.6c0.5-0.6,2.8-4.9-1.8-7.4C52.9,16.8,49.1,16.2,47.9,15.5\" /><path fill=\"currentColor\" d=\"M24.9,31.3c0.2,0.1,2.5,1.7,4.7,1.7c5.4,0.1,5.7-5.5,5.7-6.8c-1,1.1-3.1,1.8-4.4,1.8c-5.2,0-9.3-4-9.3-9.2c0-2.6,0-9.1,0-9.1s2.4,0,4.9,0c0,0,0,8,0,9.1c0,2.4,2,4.4,4.4,4.4c2.4,0,4.4-2,4.4-4.4c0-1,0-9.1,0-9.1c2.5,0,4.9,0,4.9,0l0,9.1c0,8.1,0.4,16.4-7.5,18.3c-5.9,1.4-10.1-2.3-10.4-2.5L24.9,31.3z\" /></svg>","<span class=\"metaBrand\"><svg  viewBox=\"0 0 24 14\" fill=\"none\" aria-hidden=\"true\">\n            <path d=\"M5.5 11.5C3.01472 11.5 1 9.48528 1 7C1 4.51472 3.01472 2.5 5.5 2.5C8.5 2.5 10.5 7 12 7C13.5 7 15.5 2.5 18.5 2.5C20.9853 2.5 23 4.51472 23 7C23 9.48528 20.9853 11.5 18.5 11.5C15.5 11.5 13.5 7 12 7C10.5 7 8.5 11.5 5.5 11.5Z\" stroke=\"#1687f5\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n          </svg><span>Meta <b>AI</b></span></span>","<img src=\"https://tpwls4470.github.io/GODIVA/logos/godiva_logo_horizontal_gold_transparent.png\" alt=\"\">","<img src=\"https://tpwls4470.github.io/BIBIGO/logos/bibigo-official.svg\" alt=\"\">"];

const landing=$('#landing .strip')
landing.className='liveLanding'
const selectors=[...landing.children]
const preview=document.createElement('div');preview.className='sitePaper'
const toolbar=document.createElement('div');toolbar.className='landingBar'
landing.before(toolbar);toolbar.append(landing)
const siteControls=document.createElement('div');siteControls.className='siteControls'
toolbar.append(siteControls);toolbar.after(preview)
let selectedSite=0,liveUrl='',liveName=''
function openSite(){
 launch(liveName,'<div class="experienceFrame"><iframe title="'+liveName+' 스크롤 체험" src="'+liveUrl+'" data-lenis-prevent></iframe></div>')
 modal.classList.add('siteExperience')
 $('#pager').innerHTML=link(liveUrl,'새 창에서 보기')
 const box=$('.experienceFrame')
 const resize=()=>{
  box.style.setProperty('--experienceScale',box.clientWidth/1920)
 }
 const ro=new ResizeObserver(resize);ro.observe(box);resize()
 modal.addEventListener('close',()=>{ro.disconnect();modal.classList.remove('siteExperience')},{once:true})
}
function selectSite(i){
 selectedSite=i
 liveUrl=sites[[1,3,4,0,2][i]]
 liveName=groups[1][i][0]
 selectors.forEach((b,k)=>b.setAttribute('aria-pressed',i===k))
 const source=groups[1][i][1]
 siteControls.innerHTML='<button class="experienceBtn">스크롤 체험하기 <span aria-hidden="true">↗</span></button>'+link(liveUrl,'새 창에서 보기')
 preview.innerHTML='<div class="wideScreen">'+(calm?'<div class="stillSite">'+source+'</div>':'<iframe inert tabindex="-1" loading="lazy" title="'+liveName+' 랜딩페이지 미리보기" src="'+liveUrl+'"></iframe>')+'<button class="siteHit" aria-label="'+liveName+' 스크롤 체험하기"></button></div>'
 siteControls.querySelector('.experienceBtn').onclick=openSite
 preview.querySelector('.siteHit').onclick=openSite
 hydrate()
 if(!calm)preview.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:520,easing:'ease-out'})
 requestAnimationFrame(fitSite)
}
selectors.forEach((b,i)=>{b.innerHTML=landingLogos[i];b.classList.add('brandSelector');b.setAttribute('aria-label',groups[1][i][0]+' 랜딩페이지 선택');b.title=groups[1][i][0];b.onclick=()=>selectSite(i)})
selectSite(0)
document.addEventListener('playbackchange',()=>{if(modal.classList.contains('siteExperience'))modal.close();selectSite(selectedSite)})
const landingSection=$('#landing')
function fitSite(){
 const screen=preview.querySelector('.wideScreen')
 if(!screen)return
 const topOffset=screen.getBoundingClientRect().top-landingSection.getBoundingClientRect().top
 const room=Math.max(155,innerHeight-$('header').offsetHeight-topOffset-18)
 const size=room.toFixed(1)+'px'
 if(landingSection.style.getPropertyValue('--room')!==size)landingSection.style.setProperty('--room',size)
 preview.style.setProperty('--fit',screen.clientWidth/1920)
}
const siteSizer=new ResizeObserver(fitSite)
siteSizer.observe(preview)
siteSizer.observe(toolbar)
window.addEventListener('resize',fitSite)
requestAnimationFrame(fitSite)
let landingSeen=false
new IntersectionObserver(([e])=>{
 if(e.isIntersecting&&!landingSeen&&!calm){
  selectSite(selectedSite)
  landingSeen=true
 }else if(!e.isIntersecting)landingSeen=false
},{threshold:0}).observe($('#landing'))
all('#news .strip button').forEach((b,i)=>{
 b.style.setProperty('--a',((i*5)%7-3)+'deg')
 b.style.setProperty('--pin',['#b24d3e','#385e8b','#408277','#bf7537'][i%4])
 b.style.setProperty('--swingDelay',(-i*.59)+'s')
 b.insertAdjacentHTML('beforeend','<i class="paperPin" aria-hidden="true"><i class="pinNeedle"></i><i class="pinBody"></i></i>')
})
})()
function gameScroll(){
 const H=innerHeight
 all('.gChapter').forEach(el=>{
 const r=el.getBoundingClientRect()
 if(!calm&&(r.top>H||r.bottom<0)){
  if(r.top>H&&el.strokes){el.strokes.forEach(n=>{n.ink=-1;n.style.visibility='hidden'});el.querySelector('.plate').lastElementChild.style.opacity=0;el.querySelector('.gNote').classList.remove('stuck')}
  el.controlPreview?.();return
 }
 const q=clamp((header.offsetHeight-r.top)/Math.max(1,r.height-H+header.offsetHeight))
 const x=clamp((q-.27)/.45)
 el.style.setProperty('--x',calm?'0%':(-50*x*x*(3-2*x))+'%')
 // Trace each individual contour from the moment the drawing enters.
 const plate=el.querySelector('.plate')
 const depth=calm?0:Math.max(-1,Math.min(1,(H-r.top)/H-1.24+q*.62))
 el.layers?.forEach((layer,i)=>layer.setAttribute('transform','translate('+depth*[-10,5,21][i]+' '+depth*[7,-5,-18][i]+')'))
 el.querySelector('.gNote').classList.toggle('stuck',calm||x>.48)
 const start=plate.getBoundingClientRect().top-r.top
 const progress=calm?1:clamp((H-r.top-start)/Math.max(1,H-start-header.offsetHeight+(r.height-H)*.24))
 if(!el.strokes){
  el.strokes=[...plate.querySelectorAll('defs g[id] :is(path,circle,ellipse)')]
  el.strokes.forEach(node=>{
   node.setAttribute('pathLength','1')
   node.style.strokeDasharray='1 1'
   node.style.strokeLinecap='round'
  })
 }
 el.strokes.forEach((node,i)=>{
  const ink=clamp((progress*1.26-i/el.strokes.length)/.19)
  if(node.ink===ink)return
  node.ink=ink
  node.style.strokeDashoffset=1-ink
  node.style.fillOpacity=clamp((ink-.68)/.32)
  node.style.visibility=ink?'visible':'hidden'
 })
 plate.lastElementChild.style.opacity=.52*progress
 el.controlPreview?.()
 })
}

gameScroll();window.ScrollTrigger?.refresh()
;(()=>{
 const button=$('#copyMail'),note=$('.mailLine output'),canvas=button.querySelector('canvas')
 pencil(canvas.getContext('2d'),5,112,149,16,-.69)
 new IntersectionObserver(([e])=>button.classList.toggle('written',e.isIntersecting),{threshold:.8}).observe(button)
 let clear
 button.onclick=async()=>{
  clearTimeout(clear)
  const email=button.firstChild.textContent
  let copied=false
  try{await navigator.clipboard.writeText(email);copied=true}catch{
   const field=document.createElement('textarea');field.value=email
   field.style.cssText='position:fixed;top:0;opacity:0'
   document.body.append(field);field.select()
   try{copied=document.execCommand('copy')}catch{}
   field.remove();button.focus({preventScroll:true})
  }
  note.textContent=copied?'복사했어요':'주소를 선택해 복사해 주세요'
  if(!copied){const r=document.createRange();r.selectNodeContents(button.firstChild);getSelection().removeAllRanges();getSelection().addRange(r)}
  clear=setTimeout(()=>note.textContent='',2400)
 }
})()




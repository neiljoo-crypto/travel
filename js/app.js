const listings = [
  {id:1,category:'숙소',name:'오션뷰 감성 스테이, 강릉 씨마크',location:'강원 강릉시 · 경포대',price:189000,unit:'1박',rating:'4.9',reviews:328,badge:'오늘 특가',image:'photo-1571896349842-33c89424de2d'},
  {id:2,category:'맛집',name:'제철 재료로 즐기는 다이닝 코스',location:'서울 성동구 · 성수동',price:59000,unit:'1인',rating:'4.8',reviews:214,badge:'예약 인기',image:'photo-1414235077428-338989a2e8c0'},
  {id:3,category:'뷰티',name:'프라이빗 룸에서 받는 아로마 스파',location:'서울 강남구 · 청담동',price:79000,unit:'60분',rating:'4.9',reviews:186,badge:'첫 방문 혜택',image:'photo-1540555700478-4be289fbecef'},
  {id:4,category:'레저',name:'제주 바다를 만나는 스노클링 체험',location:'제주 서귀포시 · 중문',price:45000,unit:'1인',rating:'4.9',reviews:502,badge:'모아 추천',image:'photo-1530053969600-caed2596d242'},
  {id:5,category:'공간',name:'자연광이 가득한 렌탈 스튜디오',location:'서울 마포구 · 연남동',price:35000,unit:'시간당',rating:'4.7',reviews:98,badge:'신규 등록',image:'photo-1600210492486-724fe5c67fb0'},
  {id:6,category:'숙소',name:'도심 속 하루 휴식, 부티크 호텔',location:'서울 중구 · 명동',price:142000,unit:'1박',rating:'4.8',reviews:411,badge:'무료 취소',image:'photo-1566073771259-6a8506099945'},
  {id:7,category:'맛집',name:'분위기 좋은 루프탑 브런치',location:'서울 용산구 · 한남동',price:27000,unit:'1인',rating:'4.8',reviews:156,badge:'예약 가능',image:'photo-1517248135467-4c7edcad34c4'},
  {id:8,category:'레저',name:'초보자도 즐기는 실내 클라이밍',location:'서울 성동구 · 성수동',price:22000,unit:'1회',rating:'4.8',reviews:134,badge:'당일 예약',image:'photo-1522163182402-834f871fd851'}
];

const grid = document.querySelector('#results');
const queryInput = document.querySelector('#search-input');
const dateInput = document.querySelector('#date-input');
const noResults = document.querySelector('#no-results');
let currentCategory = '전체';
let submitted = false;

function formatMoney(amount){return new Intl.NumberFormat('ko-KR').format(amount)}
function render(){
  const query = queryInput.value.trim().toLocaleLowerCase('ko-KR');
  const visible = listings.filter(item => (currentCategory==='전체'||item.category===currentCategory) && (!query||`${item.name} ${item.location} ${item.category}`.toLocaleLowerCase('ko-KR').includes(query)));
  grid.innerHTML = visible.map(item=>`<article class="product-card" tabindex="0" role="button" data-product="${item.id}" aria-label="${item.name}, 상세 예약 안내"><div class="product-picture" style="background-image:url('https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=720&q=78'),linear-gradient(135deg,#dfe8f2,#cbd7e7)"><span class="product-label">${item.badge}</span></div><div class="product-content"><span class="product-category">${item.category}</span><h3 class="product-name">${item.name}</h3><p class="product-location">⌖ ${item.location}</p><div class="product-meta"><span class="product-rating">★ ${item.rating} <span style="color:#98a1ad">(${item.reviews})</span></span><span class="product-price">₩${formatMoney(item.price)} <small>/ ${item.unit}</small></span></div></div></article>`).join('');
  noResults.hidden=visible.length>0; grid.hidden=visible.length===0;
}
function setCategory(category){currentCategory=category;document.querySelectorAll('[data-category]').forEach(el=>el.classList.toggle('active',el.dataset.category===category));document.querySelectorAll('[data-nav]').forEach(el=>el.classList.toggle('active',el.dataset.nav===category));render();if(submitted)document.querySelector('#popular').scrollIntoView({behavior:'smooth',block:'start'})}

document.querySelectorAll('[data-category]').forEach(button=>button.addEventListener('click',()=>setCategory(button.dataset.category)));
document.querySelectorAll('[data-nav]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();setCategory(link.dataset.nav);document.querySelector('#categories').scrollIntoView({behavior:'smooth',block:'center'});document.querySelector('#mobile-nav').hidden=true;document.querySelector('.mobile-menu-button').setAttribute('aria-expanded','false')}));
document.querySelector('#search-form').addEventListener('submit',event=>{event.preventDefault();submitted=true;render();document.querySelector('#popular').scrollIntoView({behavior:'smooth'})});
queryInput.addEventListener('input',()=>{submitted=false;render()});
document.querySelectorAll('[data-keyword]').forEach(button=>button.addEventListener('click',()=>{queryInput.value=button.dataset.keyword;currentCategory='전체';render();document.querySelector('#popular').scrollIntoView({behavior:'smooth'})}));

const dialog=document.querySelector('#notice-dialog');
document.querySelectorAll('[data-notice]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();dialog.showModal()}));
grid.addEventListener('click',event=>{if(event.target.closest('[data-product]'))dialog.showModal()});
grid.addEventListener('keydown',event=>{if((event.key==='Enter'||event.key===' ')&&event.target.matches('[data-product]')){event.preventDefault();dialog.showModal()}});
document.querySelector('.notice-close').addEventListener('click',()=>dialog.close());
document.querySelector('.notice-ok').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
document.querySelector('.mobile-menu-button').addEventListener('click',event=>{const button=event.currentTarget,menu=document.querySelector('#mobile-nav'),open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');menu.hidden=!open});
const backToTop=document.querySelector('#back-to-top');
function updateBackToTop(){backToTop.hidden=window.scrollY<=0}
window.addEventListener('scroll',updateBackToTop,{passive:true});
backToTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));

const date = new Date();date.setMinutes(date.getMinutes()-date.getTimezoneOffset());dateInput.min=date.toISOString().slice(0,10);
updateBackToTop();
render();


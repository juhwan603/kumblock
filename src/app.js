{
const $=s=>document.querySelector(s);
const VE=window.VSEngine;
const LK='vibe-station-blocks-v1';
/* ---------- vocabulary ---------- */
const KEYS=[['left','← 왼쪽'],['right','→ 오른쪽'],['up','↑ 위'],['down','↓ 아래'],['space','스페이스']];
const DIRS=[['left','왼쪽'],['right','오른쪽'],['up','위'],['down','아래']];
const POS=[['center','가운데'],['bottom','아래 가운데'],['top','위 가운데'],['left','왼쪽 가운데'],['right','오른쪽 가운데'],['bottomLeft','왼쪽 아래'],['bottomRight','오른쪽 끝 아래'],['randTop','위쪽 아무 데나'],['randRight','오른쪽 끝 아무 데나'],['randAny','화면 아무 데나'],['randEdge','가장자리 아무 데나'],['lane','네 줄 중 한 줄 위'],['home','처음 자리'],['self','나를 만든 친구 자리'],['pointer','손가락이 누른 곳']];
const AXES=[['x','옆으로만'],['xy','모든 방향으로']];
const LOOKS=[['cat','고양이'],['dog','강아지'],['rabbit','토끼'],['penguin','펭귄'],['dino','공룡'],['robot','로봇'],['slime','슬라임'],['rocket','우주선'],['fish','물고기'],['mole','두더지'],['star','별'],['coin','동전'],['heart','하트'],['apple','사과'],['rock','돌'],['box','상자'],['ball','공'],['bar','막대'],['beam','광선'],['cloud','구름'],['bird','새'],['ghost','유령'],['car','자동차'],['egg','알'],['gate','기둥 문'],['tile','타일']];
const COLORS=[['#ff5a4e','빨간색'],['#ff9f1c','주황색'],['#ffd23f','노란색'],['#2fbf71','초록색'],['#3fa7ff','파란색'],['#ff7eb6','분홍색'],['#8e6cff','보라색'],['#a0673a','갈색'],['#8d8aa6','회색'],['#ffffff','하얀색']];
const SOUNDS=[['coin','띠링'],['jump','뿅'],['hit','쿵'],['win','빠바밤'],['laser','피융'],['boom','펑'],['power','파워업'],['pop','뽁'],['magic','반짝'],['bonk','통']];
const TILES=[['c','코인'],['s','가시'],['f','깃발']];
const FXS=[['sparkle','반짝'],['boom','펑'],['hearts','하트'],['stars','별가루'],['confetti','꽃가루']];
const ANIMS=[['bob','둥실둥실'],['hop','통통'],['spin','빙글빙글'],['pulse','두근두근'],['none','멈춤']];
const WAVES=[['sine','부드럽게'],['triangle','통통'],['square','삐삐'],['sawtooth','지글지글'],['noise','바람']];
const TWAVES=[['triangle','피아노'],['sine','오르골'],['square','게임기']];
const NOTEN=['도','레','미','파','솔','라','시','높은 도'];
const NOTEC=['#ff5a4e','#ff9f1c','#ffd23f','#2fbf71','#3fa7ff','#1e4fb5','#8e6cff','#ff7eb6'];
const BGS=[['space','우주'],['sea','바다 속'],['forest','숲'],['candy','사탕 나라'],['snow','눈 나라'],['city','도시'],['sky','하늘'],['road','도로'],['concert','공연 무대']];
const CATS=[['ev','이벤트','#ffbf1f'],['mv','움직임','#4c97ff'],['ap','등장','#ff6b5a'],['lk','생김새','#9966ff'],['gm','게임','#1fae5f'],['sd','소리','#d65cc0']];
const BL={
 start:{c:'ev',x:'게임이 시작하면',h:'▶ 시작을 누르면 딱 한 번 실행돼요.',st:1},
 tick:{c:'ev',x:'계속 반복해서',h:'게임하는 동안 1초에 60번씩 계속 실행돼요.'},
 keyHold:{c:'ev',x:'{key} 키를 누르고 있으면',d:{key:'right'},h:'키를 누르고 있는 동안 계속 실행돼요. 움직이기에 딱 좋아요.'},
 keyPress:{c:'ev',x:'{key} 키를 누르면',d:{key:'space'},h:'키를 누를 때마다 한 번 실행돼요. 점프나 쏘기에 좋아요.'},
 tap:{c:'ev',x:'화면을 누르면',h:'게임 화면 아무 데나 누르면 실행돼요.',st:1},
 clicked:{c:'ev',x:'나를 누르면',h:'이 캐릭터를 손가락이나 마우스로 누르면 실행돼요.'},
 every:{c:'ev',x:'{sec}초마다',d:{sec:1},h:'정해진 시간마다 계속 실행돼요. 별을 계속 떨어뜨릴 때 써요.',st:1},
 touch:{c:'ev',x:'{target}에 닿으면',d:{target:''},h:'다른 캐릭터와 부딪히는 순간 실행돼요.'},
 edge:{c:'ev',x:'화면 밖으로 나가면',h:'캐릭터가 화면 밖으로 완전히 나가면 실행돼요.'},
 spawned:{c:'ev',x:'새로 나타나면',h:'‘만들기’ 블록으로 이 캐릭터가 새로 생길 때 실행돼요.'},
 scoreIs:{c:'ev',x:'점수가 {n}점이 되면',d:{n:10},h:'점수가 그 숫자가 되는 순간 한 번 실행돼요.',st:1},
 land:{c:'ev',x:'땅이나 발판에 닿으면',h:'떨어지다가 땅이나 밟을 수 있는 친구 위에 내려앉으면 실행돼요.'},
 hitWall:{c:'ev',x:'벽에 부딪히면',h:'맵의 땅이나 벽돌에 옆으로 부딪히면 실행돼요. ‘방향 바꾸기’와 같이 쓰면 왔다 갔다 해요.'},
 touchTile:{c:'ev',x:'{tile}에 닿으면',d:{tile:'c'},h:'맵에 칠한 코인, 가시, 깃발에 닿으면 실행돼요.'},
 stomp:{c:'ev',x:'{target}을 위에서 밟으면',d:{target:''},h:'떨어지면서 그 친구 머리 위에 내려앉으면 실행돼요. 밟을 땐 ‘닿으면’ 블록은 실행되지 않아요.'},
 levelIs:{c:'ev',x:'레벨 {n}이 되면',d:{n:2},h:'그 레벨이 시작될 때 실행돼요.',st:1},
 hpZero:{c:'ev',x:'체력이 0이 되면',h:'‘체력 정하기’로 준 체력이 다 닳으면 실행돼요. 보스를 물리칠 때 써요.'},
 timeUp:{c:'ev',x:'시간이 다 되면',h:'‘시간 □초로 시작’ 블록의 시간이 0이 되면 실행돼요.',st:1},
 move:{c:'mv',x:'{dir}(으)로 {n}만큼 움직이기',d:{dir:'right',n:6},h:'한 번 실행될 때마다 그만큼 움직여요.'},
 speed:{c:'mv',x:'{dir}(으)로 {n} 빠르기로 계속 가기',d:{dir:'down',n:3},h:'한 번만 실행해도 그 방향으로 계속 움직여요.'},
 stop:{c:'mv',x:'멈추기',h:'계속 가던 움직임을 멈춰요.'},
 jump:{c:'mv',x:'{n} 힘으로 점프하기',d:{n:14},h:'땅에 있을 때 위로 뛰어올라요. 중력이 있어야 다시 내려와요.'},
 flap:{c:'mv',x:'{n} 힘으로 날아오르기',d:{n:9},h:'공중에서도 위로 휙 날아올라요. 날개 달린 게임에 딱이에요.'},
 gravity:{c:'mv',x:'중력을 {n}(으)로 정하기',d:{n:6},h:'숫자가 클수록 빨리 떨어져요. 0이면 둥둥 떠 있어요.'},
 goto:{c:'mv',x:'{pos}(으)로 가기',d:{pos:'center'},h:'그 자리로 순간 이동해요.'},
 follow:{c:'mv',x:'손가락 따라 {axis} 움직이기',d:{axis:'x'},h:'화면을 누른 채로 움직이면 따라와요. ‘계속 반복해서’ 아래에 놓아요.'},
 chase:{c:'mv',x:'{target} 쪽으로 {n}만큼 다가가기',d:{target:'',n:2},h:'가장 가까운 그 친구 쪽으로 다가가요. ‘계속 반복해서’ 아래에 놓으면 계속 쫓아가요.'},
 bounce:{c:'mv',x:'벽에 닿으면 튕기기',h:'왼쪽, 오른쪽, 위쪽 벽에 닿으면 튕겨 나와요.'},
 clamp:{c:'mv',x:'화면 밖으로 못 나가게 하기',h:'캐릭터가 화면 끝에서 멈춰요.'},
 turn:{c:'mv',x:'방향 바꾸기',h:'가던 방향을 반대로 바꿔요.'},
 camFollow:{c:'mv',x:'카메라가 나를 따라오게 하기',h:'맵이 화면보다 길 때 화면이 이 친구를 따라 움직여요.'},
 wrap:{c:'mv',x:'화면 끝에서 반대편으로 나오기',h:'왼쪽으로 나가면 오른쪽에서, 오른쪽으로 나가면 왼쪽에서 나와요.'},
 platform:{c:'mv',x:'밟을 수 있게 하기',h:'다른 친구가 이 친구 위에 올라설 수 있어요. 발판을 만들 때 써요.'},
 spawn:{c:'ap',x:'{target} 만들기: {pos}',d:{target:'',pos:'randTop'},h:'캐릭터를 하나 새로 만들어요. 새로 생긴 캐릭터는 ‘새로 나타나면’ 블록을 실행해요.',st:1},
 hideOther:{c:'ap',x:'닿은 친구 사라지게 하기',h:'‘닿으면’이나 ‘밟으면’ 블록 아래에서, 부딪힌 상대를 없애요.'},
 removeTile:{c:'ap',x:'닿은 타일 없애기',h:'‘□에 닿으면’ 블록 아래에서, 닿은 코인이나 가시를 맵에서 없애요.'},
 hide:{c:'ap',x:'사라지기',h:'이 캐릭터가 화면에서 없어져요.'},
 say:{c:'lk',x:'“{text}” {sec}초 말하기',d:{text:'안녕!',sec:2},h:'말풍선을 띄워요.'},
 size:{c:'lk',x:'크기를 {n}(으)로 바꾸기',d:{n:60},h:'숫자가 클수록 커져요.'},
 grow:{c:'lk',x:'크기를 {n}만큼 바꾸기',d:{n:5},h:'지금 크기에서 더 커지거나(+), 작아져요(-).'},
 color:{c:'lk',x:'색을 {color}(으)로 바꾸기',d:{color:'#3fa7ff'},h:'캐릭터 색이 바뀌어요. 직접 그린 그림은 내가 칠한 색 그대로예요.'},
 look:{c:'lk',x:'모습을 {look}(으)로 바꾸기',d:{look:'star'},h:'다른 모습으로 변신해요.'},
 fx:{c:'lk',x:'{fx} 효과 내기',d:{fx:'sparkle'},h:'반짝이, 펑, 하트 같은 효과가 터져요.',st:1},
 anim:{c:'lk',x:'{anim} 움직이기',d:{anim:'bob'},h:'가만히 있어도 둥실둥실, 통통 같은 움직임을 계속 보여 줘요.'},
 bg:{c:'lk',x:'배경을 {bg}(으)로 바꾸기',d:{bg:'space'},h:'게임 중에 배경이 바뀌어요. 다음 단계로 넘어간 느낌을 낼 때 좋아요.',st:1},
 shake:{c:'lk',x:'화면 흔들기',h:'화면이 잠깐 흔들려요. 부딪혔을 때 쓰면 실감 나요.',st:1},
 score:{c:'gm',x:'점수 {n}만큼 바꾸기',d:{n:1},h:'점수가 늘어나요. 빼고 싶으면 -1처럼 써요.',st:1},
 lives:{c:'gm',x:'목숨 {n}만큼 바꾸기',d:{n:-1},h:'목숨이 0이 되면 게임이 끝나요.',st:1},
 faster:{c:'gm',x:'모두 {n}% 빨라지기',d:{n:20},h:'게임 전체가 더 빨라져요. 점점 어려워지게 할 때 써요.',st:1},
 timer:{c:'gm',x:'시간 {n}초로 시작',d:{n:30},h:'화면에 남은 시간이 나오고, 0이 되면 ‘시간이 다 되면’이 실행돼요.',st:1},
 shield:{c:'gm',x:'{sec}초 동안 무적',d:{sec:1.5},h:'잠깐 깜빡이면서 아무것도 안 닿아요. 부딪힌 다음에 쓰면 좋아요.'},
 hpSet:{c:'gm',x:'체력을 {n}(으)로 정하기',d:{n:20},h:'머리 위에 체력 바가 생겨요.'},
 hpAdd:{c:'gm',x:'체력 {n}만큼 바꾸기',d:{n:-1},h:'체력이 줄거나(-) 늘어요(+). 0이 되면 ‘체력이 0이 되면’이 실행돼요.'},
 chance:{c:'gm',x:'{n}% 확률로 아래 블록 실행',d:{n:50},h:'아래 블록들을 가끔만 실행해요. 아이템이 가끔 떨어지게 할 때 써요.',st:1},
 nextLevel:{c:'gm',x:'다음 레벨로',h:'다음 맵(레벨)으로 넘어가요. 마지막 레벨이면 이겨요.',st:1},
 win:{c:'gm',x:'이겼다!',h:'게임에서 이겨요.',st:1},
 lose:{c:'gm',x:'게임 끝',h:'게임이 끝나요.',st:1},
 sound:{c:'sd',x:'{sound} 소리 내기',d:{sound:'coin'},h:'짧은 효과음을 내요. 내가 만든 효과음도 고를 수 있어요.',st:1},
 music:{c:'sd',x:'{tune} 배경 음악 틀기',d:{tune:''},h:'내가 만든 멜로디가 게임 내내 반복해서 흘러나와요.',st:1},
 musicStop:{c:'sd',x:'배경 음악 끄기',h:'흘러나오던 배경 음악을 멈춰요.',st:1},
 note:{c:'sd',x:'{tune}의 다음 음 연주하기',d:{tune:''},h:'실행될 때마다 멜로디의 다음 음을 하나씩 연주해요. 누를 때마다 노래가 이어져요.',st:1}};
const RANGE={move:[1,40],speed:[0,20],jump:[1,30],gravity:[0,10],size:[10,200],score:[-100,100],lives:[-9,9],faster:[1,100],scoreIs:[1,999],flap:[1,30],chase:[0.5,20],grow:[-50,50],timer:[5,300],levelIs:[1,9],hpSet:[1,999],hpAdd:[-999,999],chance:[1,99]};
const FLBL={key:'키',dir:'방향',pos:'위치',axis:'방향',look:'모습',color:'색',sound:'소리',target:'캐릭터',text:'말',n:'숫자',sec:'초',tune:'멜로디',bg:'배경',tile:'타일',fx:'효과',anim:'움직임'};
const fieldsOf=t=>(BL[t].x.match(/\{(\w+)\}/g)||[]).map(s=>s.slice(1,-1));
const GEN=[{id:'adventure',n:'모험 플랫폼',d:'뛰고 밟고 코인 모아 깃발까지! 레벨 2개'},{id:'jump',n:'끝없이 달리기',d:'달리며 장애물을 뛰어넘고 코인을 모아요'},{id:'fly',n:'날아라 새',d:'눌러서 날갯짓! 기둥 사이를 지나가요'},{id:'survive',n:'살아남기',d:'몰려오는 유령을 막으며 1분 버텨요'},{id:'race',n:'레이싱',d:'차를 피하고 코인을 모으며 달려요'},{id:'climb',n:'위로위로 점프',d:'발판을 밟고 하늘 높이 올라가요'},{id:'rhythm',n:'리듬 타일',d:'타일을 누르면 노래가 이어져요'},{id:'hatch',n:'알 키우기',d:'30초 안에 톡톡! 무엇이 태어날까?'},{id:'catch',n:'모으기 게임',d:'별은 받고 돌은 피해요'},{id:'dodge',n:'피하기 게임',d:'떨어지는 돌을 피해요'},{id:'shoot',n:'우주 슈팅',d:'광선으로 운석을 맞혀요'},{id:'whack',n:'두더지 잡기',d:'나타나는 친구를 눌러요'},{id:'maze',n:'미로 탈출',d:'유령을 피해 코인을 모으고 출구로'},{id:'boss',n:'보스 대결',d:'체력 바가 있는 큰 보스를 물리쳐요'},{id:'bounce',n:'튕기기 게임',d:'막대로 공을 튕겨요'},{id:'ai',n:'말로 설명하기',d:'좋아하는 게임을 말하면 AI 도우미가 블록으로 만들어요'}];
const TIPS={adventure:['맵을 고쳐 봐요: 꾸미기 → 맵 → 고치기에서 코인과 가시를 더 칠해요','점프를 높게: ‘16 힘으로 점프하기’를 19로','레벨 3 만들기: 꾸미기 → 맵에서 ‘+ 레벨 추가’'],maze:['미로를 새로 그려요: 꾸미기 → 맵 → 고치기','유령을 빠르게: ‘0.8만큼 다가가기’를 1.2로','시간을 줄여요: 무대의 ‘시간 60초로 시작’을 40으로'],boss:['보스 체력 올리기: 보스의 ‘체력을 40으로 정하기’를 80으로','불꽃을 더 자주: 보스의 ‘1.3초마다’를 0.8로','가끔 하트가 떨어지게: ‘50% 확률로 아래 블록 실행’ 블록을 써 봐요'],jump:['코인을 더 많이: 무대의 ‘2.3초마다’를 1로 바꿔요','점프를 더 높게: 주인공의 ‘15 힘으로 점프하기’를 20으로','부딪히면 화면이 흔들리게: 상자 묶음에 ‘화면 흔들기’를 끼워요'],fly:['기둥 틈을 넓게: 기둥 문 친구의 크기를 180으로','날갯짓을 세게: ‘7 힘으로 날아오르기’를 9로','날갯짓 소리 바꾸기: 소리 블록에서 내 효과음을 만들어 골라요'],survive:['유령을 느리게: 유령의 ‘1.2만큼 다가가기’를 0.8로','시간을 짧게: 무대의 ‘시간 60초로 시작’을 30으로','내가 그린 주인공으로: 주인공 탭에서 ‘직접 그리기’'],race:['상대 차를 빠르게: 상대 차의 빠르기 4.5를 7로','배경 음악 넣기: 멜로디를 만들고 무대에 ‘배경 음악 틀기’','코인 하나에 3점: 코인의 ‘점수 1만큼’을 3으로'],climb:['발판을 넓게: 발판 친구 크기를 130으로','점프를 높게: ‘16 힘으로 점프하기’를 19로','20점이 되면 배경이 바뀌어요. 다른 배경으로 골라 봐요'],rhythm:['내 노래로 바꾸기: 멜로디를 만들고 타일의 ‘다음 음 연주하기’에서 골라요','타일을 빠르게: 타일의 빠르기 3.5를 5로','놓쳤을 때 소리 바꾸기: 통 소리를 다른 소리로'],hatch:['더 빨리 태어나게: ‘점수가 30점이 되면’을 20으로','태어날 친구 바꾸기: ‘모습을 □(으)로 바꾸기’에서 고르기','누를 때 소리 바꾸기: 뽁 소리를 내가 만든 소리로'],catch:['별이 더 자주: 무대의 ‘1초마다’를 0.5로','돌에 닿으면 흔들리게: 돌 묶음에 ‘화면 흔들기’','하트 친구 넣기: ‘+ 친구’로 하트를 넣고, 닿으면 목숨 +1'],dodge:['돌을 크게: 돌 친구 크기를 60으로','시간 제한 넣기: 무대에 ‘시간 30초로 시작’과 ‘시간이 다 되면 → 이겼다!’','위아래로도 움직이게: ↑↓ 키 묶음을 더 만들어요'],shoot:['광선을 빠르게: 광선의 빠르기 9를 14로','운석이 쫓아오게: 운석에 ‘계속 반복해서 → 주인공 쪽으로 다가가기’','쏠 때 소리: 스페이스 키 묶음에 ‘피융 소리 내기’'],whack:['빨리 숨게: ‘1.3초마다 사라지기’를 0.8로','작게 만들기: 크기를 40으로','누를 때 소리를 내 효과음으로 바꿔요'],bounce:['막대를 넓게: 막대 크기를 150으로','공을 빠르게: 시작할 때 빠르기 4를 6으로','벽돌 깨기로: AI 도우미에게 “위쪽에 벽돌을 줄줄이 만들어 줘”'],ai:['블록을 눌러 말로 읽어 봐요','숫자 하나를 바꿔서 어떻게 달라지는지 봐요','AI 도우미에게 “신나는 배경 음악 만들어 줘”라고 부탁해 봐요']};
const HERO=['cat','dog','rabbit','penguin','dino','robot','slime','rocket'];
const MS=[['played','해 보기','▶ 시작을 누르거나 무대를 눌러 게임을 해 봐요.'],['tweak','숫자 바꾸기','블록 안의 숫자 하나를 바꿔 봐요. 예: 움직이는 칸 수를 6에서 10으로!'],['added','블록 넣기','팔레트에서 블록 하나를 눌러 직접 넣어 봐요.'],['accepted','AI 제안 받기','AI 도우미에게 하나 부탁하고, 반짝이는 블록을 확인한 뒤 받아 봐요.'],['hint','힌트로 해내기','‘힌트만 줘’로 물어보고, 반짝이는 블록을 직접 넣어 봐요.'],['saved','자랑하기','‘게임 파일로 저장’을 눌러 가족에게 보여 줘요.']];
const SUGG=['신나는 배경 음악 만들어 줘','점수 20점이면 이기게 해 줘','배경을 바다로 바꿔 줘','조금 더 쉽게 해 줘','하트를 먹으면 목숨이 늘게 해 줘','새 친구를 하나 넣어 줘','점프하면 소리 나게 해 줘'];
const ADJ=['반짝반짝','용감한','폴짝폴짝','씩씩한','두근두근','신나는','꼬마'];
const SUF=['대모험','탈출 작전','별 사냥','구출 작전','달리기','여행'];
const LOOKID=new Set(LOOKS.map(l=>l[0])),POSID=new Set(POS.map(p=>p[0])),BGID=new Set(BGS.map(b=>b[0])),COLID=new Set(COLORS.map(c=>c[0]));
const lab=(list,k)=>(list.find(x=>x[0]===k)||[k,k])[1];
const lookName=(k,prog)=>{if(k&&k.startsWith('art:')){const a=prog&&prog.art&&prog.art.find(x=>'art:'+x.id===k);return a?a.name:'내 그림'}return lab(LOOKS,k)};
const lookList=prog=>LOOKS.concat((prog&&prog.art||[]).map(a=>['art:'+a.id,'내 그림: '+a.name]));

const uid=()=>Math.random().toString(36).slice(2,9);
const pad=n=>String(n).padStart(2,'0');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const str=v=>typeof v==='string'?v:'';
const num=(v,d)=>{const n=Number(v);return Number.isFinite(n)?n:d};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const clone=o=>JSON.parse(JSON.stringify(o));
const starPath=(cx,cy,r)=>{let d='';for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,q=i%2?r*.45:r;d+=(i?'L':'M')+(cx+Math.cos(a)*q).toFixed(1)+','+(cy+Math.sin(a)*q).toFixed(1)}return d+'Z'};
const ICON={
 catch:'<path d="'+starPath(26,15,11)+'" fill="#ffd23f"/><path d="M9 32h34l-5 14H14z" fill="#ff9f1c"/>',
 dodge:'<circle cx="12" cy="12" r="6" fill="#8d8aa6" stroke="none"/><circle cx="33" cy="20" r="6" fill="#8d8aa6" stroke="none"/><circle cx="44" cy="7" r="4" fill="#8d8aa6" stroke="none"/><path d="M12 1v4M33 9v4"/><rect x="18" y="36" width="16" height="12" rx="6" fill="#3fa7ff" stroke="none"/>',
 jump:'<path d="M4 44h44" stroke-width="3"/><rect x="30" y="30" width="11" height="14" rx="2" fill="currentColor"/><circle cx="14" cy="20" r="7" fill="#ff5a4e" stroke="none"/><path d="M14 30Q26 2 40 22" stroke-dasharray="3 4"/>',
 shoot:'<path d="M26 6c7 7 7 19 4 27h-8c-3-8-3-20 4-27z" fill="#3fa7ff"/><path d="M22 33l-5 9h18l-5-9" fill="#ff5a4e" stroke="none"/><circle cx="42" cy="12" r="6" fill="#8d8aa6" stroke="none"/>',
 whack:'<ellipse cx="26" cy="44" rx="20" ry="5" fill="#1d1b2f" stroke="none"/><path d="M12 44c0-22 28-22 28 0" fill="#a0673a"/><circle cx="21" cy="30" r="2" fill="currentColor" stroke="none"/><circle cx="31" cy="30" r="2" fill="currentColor" stroke="none"/><ellipse cx="26" cy="36" rx="4" ry="3" fill="#ff7eb6"/>',
 bounce:'<circle cx="30" cy="14" r="7" fill="#ff5a4e"/><rect x="8" y="38" width="30" height="7" rx="3.5" fill="#3fa7ff"/><path d="M14 6l10 6" stroke-dasharray="3 4"/>',
 adventure:'<rect x="2" y="40" width="48" height="10" fill="#a0673a" stroke="none"/><rect x="2" y="38" width="48" height="4" fill="#4caf50" stroke="none"/><rect x="18" y="20" width="16" height="8" fill="#d0643a"/><path d="M42 38V10" stroke-width="2.5"/><path d="M43 11l7 4-7 4z" fill="#ff5a4e"/><circle cx="10" cy="31" r="6" fill="#ff9f1c"/><circle cx="26" cy="13" r="3.5" fill="#ffd23f"/>',
 maze:'<path d="M5 5h42v42H5zM5 19h24M21 19v12M15 31h22M37 5v14M29 31v16"/><circle cx="12" cy="40" r="3.5" fill="#ff5a4e" stroke="none"/><circle cx="40" cy="26" r="3" fill="#ffd23f" stroke="none"/>',
 boss:'<rect x="8" y="4" width="36" height="6" rx="3" fill="#2fbf71"/><path d="M10 44c0-20 32-20 32 0z" fill="#ff5a4e"/><circle cx="20" cy="32" r="2.5" fill="currentColor" stroke="none"/><circle cx="32" cy="32" r="2.5" fill="currentColor" stroke="none"/><path d="M14 22l4 5 4-6 4 6 4-6 4 6 4-5" fill="#1f8f55"/>',
 fly:'<rect x="34" y="2" width="12" height="16" fill="#2fbf71"/><rect x="34" y="34" width="12" height="16" fill="#2fbf71"/><ellipse cx="16" cy="26" rx="9" ry="7" fill="#ffd23f"/><path d="M24 24l6 2-6 3z" fill="#ff9f1c"/>',
 survive:'<circle cx="26" cy="27" r="7" fill="#ff5a4e"/><path d="M6 18c0-7 12-7 12 0v8l-3-2-3 2-3-2-3 2z" fill="#8e6cff"/><path d="M34 40c0-7 12-7 12 0v8l-3-2-3 2-3-2-3 2z" fill="#8e6cff"/><path d="'+starPath(41,12,5)+'" fill="#ffd23f"/>',
 race:'<rect x="4" y="2" width="44" height="48" rx="4" fill="#4b4f5c" stroke="none"/><path d="M26 5v8M26 21v8M26 37v8" stroke="#fff"/><rect x="9" y="27" width="12" height="19" rx="3" fill="#ff5a4e"/><rect x="31" y="7" width="12" height="19" rx="3" fill="#8d8aa6"/>',
 climb:'<rect x="4" y="42" width="18" height="5" rx="2.5" fill="#2fbf71"/><rect x="28" y="29" width="18" height="5" rx="2.5" fill="#2fbf71"/><rect x="8" y="15" width="18" height="5" rx="2.5" fill="#2fbf71"/><circle cx="37" cy="20" r="5" fill="#ff5a4e"/><path d="M37 12V3M33 7l4-4 4 4"/>',
 rhythm:'<rect x="4" y="4" width="11" height="19" rx="2" fill="#3fa7ff"/><rect x="21" y="20" width="11" height="19" rx="2" fill="#3fa7ff"/><rect x="38" y="9" width="11" height="19" rx="2" fill="#3fa7ff"/><path d="M3 46h46" stroke="#ffd23f" stroke-width="3"/>',
 hatch:'<ellipse cx="26" cy="28" rx="15" ry="19" fill="#fff6e0"/><path d="M12 26l6 4 5-5 5 5 5-5 6 4"/><circle cx="20" cy="38" r="2.5" fill="#ff9f1c" stroke="none"/><circle cx="32" cy="16" r="2" fill="#ff9f1c" stroke="none"/>',
 ai:'<path d="M10 42l4-13 22-22 9 9-22 22z" fill="#ffd23f"/><path d="M10 42l13-4M32 11l9 9"/><path d="'+starPath(44,40,6)+'" fill="#ff5a4e" stroke-width="1.5"/>'};
const icon=id=>`<svg viewBox="0 0 52 52" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ICON[id]}</svg>`;
function mascot(cls){return `<svg viewBox="0 0 80 92" class="${cls||''}" aria-hidden="true"><path d="M40 22V10" stroke="#1d1b2f" stroke-width="3" stroke-linecap="round"/><path d="M40 1.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill="#ff5a4e" stroke="#1d1b2f" stroke-width="2" stroke-linejoin="round"/><rect x="17" y="18" width="14" height="9" rx="3.5" fill="#ffd23f" stroke="#1d1b2f" stroke-width="2.5"/><rect x="49" y="18" width="14" height="9" rx="3.5" fill="#ffd23f" stroke="#1d1b2f" stroke-width="2.5"/><rect x="3" y="44" width="10" height="18" rx="5" fill="#3fa7ff" stroke="#1d1b2f" stroke-width="2.5"/><rect x="67" y="44" width="10" height="18" rx="5" fill="#3fa7ff" stroke="#1d1b2f" stroke-width="2.5"/><rect x="18" y="74" width="16" height="12" rx="4" fill="#3fa7ff" stroke="#1d1b2f" stroke-width="2.5"/><rect x="46" y="74" width="16" height="12" rx="4" fill="#3fa7ff" stroke="#1d1b2f" stroke-width="2.5"/><rect x="10" y="25" width="60" height="53" rx="14" fill="#ffd23f" stroke="#1d1b2f" stroke-width="3"/><path d="M16 66h48" stroke="#1d1b2f" stroke-width="2" opacity=".18"/><ellipse cx="29" cy="46" rx="5" ry="6" fill="#1d1b2f"/><ellipse cx="51" cy="46" rx="5" ry="6" fill="#1d1b2f"/><circle cx="30.6" cy="43.5" r="1.8" fill="#fff"/><circle cx="52.6" cy="43.5" r="1.8" fill="#fff"/><circle cx="20" cy="55" r="4" fill="#ff7eb6" opacity=".8"/><circle cx="60" cy="55" r="4" fill="#ff7eb6" opacity=".8"/><path d="M33 56q7 6 14 0" stroke="#1d1b2f" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`}
const TH={};
function thumb(look,color){const k=look+color+(look.startsWith('art:')?VE.artKey(look.slice(4)):'');if(TH[k]!==undefined)return TH[k];try{const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.translate(48,48);VE.drawLook(x,look,color,70);TH[k]=c.toDataURL()}catch(e){TH[k]=''}return TH[k]}
const BGC={space:'#1b1a4a',sea:'#2f7fe0',forest:'#5b9c4a',candy:'#ffb3d4',snow:'#dff0ff',city:'#7aa3c8',sky:'#8fd3ff',road:'#4b4f5c',concert:'#1a1440'};

/* ---------- templates ---------- */
function tpl(g,hero,color,bg){
 const S=(ev,...acts)=>({id:'s'+uid(),ev,acts:acts.map(a=>Object.assign({id:'a'+uid()},a))});
 const sp=(id,look,col,size,pos,start,scripts)=>({id,name:lookName(look),look,color:col,size,pos,start,scripts});
 const H=sp('hero',hero,color,56,'bottom',true,[]);
 const lr=[S({t:'keyHold',key:'left'},{t:'move',dir:'left',n:7}),S({t:'keyHold',key:'right'},{t:'move',dir:'right',n:7}),S({t:'tick'},{t:'follow',axis:'x'},{t:'clamp'})];
 let stage={bg,ground:false,scripts:[]},sprites=[H],lives=3,tunes=[],maps=[];
 const grid=(w,f)=>{const g=Array.from({length:9},()=>new Array(w).fill('.'));const set=(c,r,ch)=>{if(r>=0&&r<9&&c>=0&&c<w)g[r][c]=ch};f(set,g);return g.map(r=>r.join('')).join('')};
 if(g==='adventure'){H.size=40;
  const lv=(gaps,bricks,coins,spikes,springs,pil)=>grid(48,set=>{for(let c=0;c<48;c++)if(!gaps.some(([a,b])=>c>=a&&c<=b)){set(c,7,'g');set(c,8,'g')}bricks.forEach(([r,a,b])=>{for(let c=a;c<=b;c++)set(c,r,'b')});coins.forEach(([c,r])=>set(c,r,'c'));spikes.forEach(c=>set(c,6,'s'));springs.forEach(c=>set(c,6,'j'));(pil||[]).forEach(([c,r])=>set(c,r,'b'));set(46,6,'f')});
  maps=[{w:48,t:lv([[14,15],[30,31]],[[4,8,10],[4,20,23],[4,36,38]],[[8,3],[9,3],[10,3],[21,3],[22,3],[37,3],[4,6],[5,6],[6,6],[25,6],[26,6],[41,6],[42,6]],[18,34],[27],[[9,6],[13,6],[21,6],[38,6],[44,6]]),places:[{sid:'hero',cx:2,cy:6},{sid:'slime',cx:12,cy:6},{sid:'slime',cx:24,cy:6},{sid:'slime',cx:40,cy:6}]},
        {w:48,t:lv([[10,11],[22,24],[35,36]],[[5,6,8],[5,17,19],[5,28,31],[5,40,42],[3,12,14],[3,33,35]],[[13,2],[34,2],[7,4],[18,4],[29,4],[30,4],[41,4],[3,6],[4,6]],[15,27,44],[20],[[13,6],[17,6],[25,6],[30,6],[39,4],[43,4]]),places:[{sid:'hero',cx:2,cy:6},{sid:'slime',cx:14,cy:6},{sid:'slime',cx:26,cy:6},{sid:'slime',cx:41,cy:4}]}];
  H.scripts=[S({t:'start'},{t:'gravity',n:7},{t:'camFollow'}),S({t:'keyHold',key:'left'},{t:'move',dir:'left',n:5}),S({t:'keyHold',key:'right'},{t:'move',dir:'right',n:5}),S({t:'keyPress',key:'space'},{t:'jump',n:16},{t:'sound',sound:'jump'}),S({t:'keyPress',key:'up'},{t:'jump',n:16},{t:'sound',sound:'jump'}),
   S({t:'touchTile',tile:'c'},{t:'score',n:1},{t:'sound',sound:'coin'},{t:'removeTile'}),S({t:'touchTile',tile:'s'},{t:'lives',n:-1},{t:'sound',sound:'hit'},{t:'goto',pos:'home'},{t:'shield',sec:1.5}),S({t:'touchTile',tile:'f'},{t:'nextLevel'}),
   S({t:'stomp',target:'slime'},{t:'hideOther'},{t:'jump',n:12},{t:'score',n:5},{t:'sound',sound:'pop'}),S({t:'touch',target:'slime'},{t:'lives',n:-1},{t:'sound',sound:'hit'},{t:'shield',sec:1.5}),S({t:'edge'},{t:'lives',n:-1},{t:'goto',pos:'home'},{t:'shield',sec:1})];
  sprites.push(sp('slime','slime','#8e6cff',36,'center',false,[S({t:'spawned'},{t:'gravity',n:6},{t:'speed',dir:'left',n:1.2}),S({t:'hitWall'},{t:'turn'})]));
  tunes=[{id:'advent',name:'모험의 시작',notes:[4,-1,4,5,7,-1,5,4,2,-1,2,3,4,-1,-1,-1],tempo:3,w:'square'}];
  stage.scripts=[S({t:'start'},{t:'music',tune:'advent'}),S({t:'levelIs',n:2},{t:'bg',bg:'city'})]}
 else if(g==='maze'){H.size=28;
  const rows=['bbbbbbbbbbbb','b..c.b.c...b','b.bb.b.bbb.b','b.b..c...b.b','b.b.bbbb.b.b','b...b..c.b.b','bbb.b.bb...b','bc....b..cfb','bbbbbbbbbbbb'];
  maps=[{w:12,t:rows.join(''),places:[{sid:'hero',cx:1,cy:1},{sid:'ghost',cx:10,cy:1},{sid:'ghost',cx:6,cy:5}]}];
  H.scripts=['left','right','up','down'].map(k=>S({t:'keyHold',key:k},{t:'move',dir:k,n:3})).concat([S({t:'tick'},{t:'follow',axis:'xy'}),S({t:'touchTile',tile:'c'},{t:'score',n:1},{t:'sound',sound:'coin'},{t:'removeTile'}),S({t:'touchTile',tile:'f'},{t:'win'}),S({t:'touch',target:'ghost'},{t:'lives',n:-1},{t:'sound',sound:'hit'},{t:'goto',pos:'home'},{t:'shield',sec:1.5})]);
  sprites.push(sp('ghost','ghost','#8e6cff',28,'center',false,[S({t:'spawned'},{t:'anim',anim:'bob'}),S({t:'tick'},{t:'chase',target:'hero',n:.8})]));
  stage.scripts=[S({t:'start'},{t:'timer',n:60}),S({t:'timeUp'},{t:'lose'})]}
 else if(g==='boss'){H.size=50;
  H.scripts=lr.concat([S({t:'keyPress',key:'space'},{t:'spawn',target:'beam',pos:'self'},{t:'sound',sound:'laser'}),S({t:'tap'},{t:'spawn',target:'beam',pos:'self'},{t:'sound',sound:'laser'}),S({t:'touch',target:'fire'},{t:'lives',n:-1},{t:'sound',sound:'hit'},{t:'shield',sec:1.5})]);
  const bs=sp('boss','dino','#ff5a4e',110,'top',true,[S({t:'start'},{t:'hpSet',n:40},{t:'speed',dir:'right',n:2},{t:'bounce'},{t:'anim',anim:'bob'},{t:'say',text:'덤벼라!',sec:2}),S({t:'touch',target:'beam'},{t:'hpAdd',n:-1},{t:'score',n:1},{t:'sound',sound:'pop'}),S({t:'every',sec:1.3},{t:'spawn',target:'fire',pos:'self'}),S({t:'every',sec:10},{t:'faster',n:15}),S({t:'hpZero'},{t:'fx',fx:'boom'},{t:'sound',sound:'boom'},{t:'win'})]);bs.name='보스';sprites.push(bs);
  sprites.push(sp('beam','beam','#ffd23f',26,'center',false,[S({t:'spawned'},{t:'speed',dir:'up',n:10}),S({t:'touch',target:'boss'},{t:'hide'}),S({t:'edge'},{t:'hide'})]));
  const fr=sp('fire','ball','#ff9f1c',24,'center',false,[S({t:'spawned'},{t:'speed',dir:'down',n:3.5}),S({t:'touch',target:'hero'},{t:'hide'})]);fr.name='불꽃';sprites.push(fr)}
 else if(g==='catch'){H.scripts=lr;
  sprites.push(sp('star','star','#ffd23f',34,'randTop',false,[S({t:'spawned'},{t:'speed',dir:'down',n:3}),S({t:'touch',target:'hero'},{t:'score',n:1},{t:'sound',sound:'coin'},{t:'hide'})]));
  sprites.push(sp('rock','rock','#8d8aa6',40,'randTop',false,[S({t:'spawned'},{t:'speed',dir:'down',n:4}),S({t:'touch',target:'hero'},{t:'lives',n:-1},{t:'sound',sound:'hit'},{t:'hide'})]));
  stage.scripts=[S({t:'every',sec:1},{t:'spawn',target:'star',pos:'randTop'}),S({t:'every',sec:1.7},{t:'spawn',target:'rock',pos:'randTop'}),S({t:'scoreIs',n:10},{t:'faster',n:30}),S({t:'scoreIs',n:30},{t:'win'})]}
 else if(g==='dodge'){H.scripts=lr;
  sprites.push(sp('rock','rock','#8d8aa6',44,'randTop',false,[S({t:'spawned'},{t:'speed',dir:'down',n:4}),S({t:'touch',target:'hero'},{t:'lives',n:-1},{t:'sound',sound:'hit'},{t:'hide'})]));
  stage.scripts=[S({t:'every',sec:.6},{t:'spawn',target:'rock',pos:'randTop'}),S({t:'every',sec:1},{t:'score',n:1}),S({t:'scoreIs',n:15},{t:'faster',n:25}),S({t:'scoreIs',n:40},{t:'win'})]}
 else if(g==='jump'){stage.ground=true;H.pos='bottomLeft';
  H.scripts=[S({t:'start'},{t:'gravity',n:7}),S({t:'keyPress',key:'space'},{t:'jump',n:15},{t:'sound',sound:'jump'}),S({t:'keyPress',key:'up'},{t:'jump',n:15}),S({t:'tap'},{t:'jump',n:15})];
  sprites.push(sp('box','box','#a0673a',40,'bottomRight',false,[S({t:'spawned'},{t:'speed',dir:'left',n:5}),S({t:'touch',target:'hero'},{t:'lives',n:-1},{t:'sound',sound:'hit'},{t:'hide'}),S({t:'edge'},{t:'hide'})]));
  sprites.push(sp('coin','coin','#ffd23f',28,'randRight',false,[S({t:'spawned'},{t:'speed',dir:'left',n:5}),S({t:'touch',target:'hero'},{t:'score',n:2},{t:'sound',sound:'coin'},{t:'hide'})]));
  stage.scripts=[S({t:'every',sec:1.6},{t:'spawn',target:'box',pos:'bottomRight'}),S({t:'every',sec:2.3},{t:'spawn',target:'coin',pos:'randRight'}),S({t:'every',sec:1},{t:'score',n:1}),S({t:'scoreIs',n:20},{t:'faster',n:25}),S({t:'scoreIs',n:40},{t:'win'})]}
 else if(g==='shoot'){H.scripts=lr.concat([S({t:'keyPress',key:'space'},{t:'spawn',target:'beam',pos:'self'}),S({t:'tap'},{t:'spawn',target:'beam',pos:'self'})]);
  sprites.push(sp('beam','beam','#ffd23f',26,'center',false,[S({t:'spawned'},{t:'speed',dir:'up',n:9}),S({t:'touch',target:'rock'},{t:'hide'}),S({t:'edge'},{t:'hide'})]));
  sprites.push(sp('rock','rock','#8d8aa6',42,'randTop',false,[S({t:'spawned'},{t:'speed',dir:'down',n:2.5}),S({t:'touch',target:'beam'},{t:'score',n:1},{t:'sound',sound:'coin'},{t:'hide'}),S({t:'touch',target:'hero'},{t:'lives',n:-1},{t:'sound',sound:'hit'},{t:'hide'})]));
  stage.scripts=[S({t:'every',sec:1.1},{t:'spawn',target:'rock',pos:'randTop'}),S({t:'scoreIs',n:10},{t:'faster',n:25}),S({t:'scoreIs',n:25},{t:'win'})]}
 else if(g==='whack'){H.start=false;H.pos='randAny';H.size=60;
  H.scripts=[S({t:'every',sec:1.3},{t:'hide'}),S({t:'clicked'},{t:'score',n:1},{t:'sound',sound:'coin'},{t:'hide'})];
  stage.scripts=[S({t:'every',sec:.8},{t:'spawn',target:'hero',pos:'randAny'}),S({t:'scoreIs',n:10},{t:'faster',n:30}),S({t:'scoreIs',n:25},{t:'win'}),S({t:'start'},{t:'timer',n:30}),S({t:'timeUp'},{t:'lose'})];lives=1}
 else if(g==='fly'){H.pos='left';H.size=48;
  H.scripts=[S({t:'start'},{t:'say',text:'눌러서 날아!',sec:1.5}),S({t:'keyPress',key:'space'},{t:'flap',n:7},{t:'sound',sound:'jump'}),S({t:'keyPress',key:'up'},{t:'flap',n:7}),S({t:'tap'},{t:'flap',n:7},{t:'sound',sound:'jump'}),S({t:'touch',target:'gate'},{t:'shake'},{t:'lose'}),S({t:'edge'},{t:'lose'})];
  sprites.push(sp('gate','gate','#2fbf71',150,'randRight',false,[S({t:'spawned'},{t:'speed',dir:'left',n:3}),S({t:'edge'},{t:'score',n:1},{t:'sound',sound:'coin'},{t:'hide'})]));
  stage.scripts=[S({t:'every',sec:1.8},{t:'spawn',target:'gate',pos:'randRight'}),S({t:'scoreIs',n:10},{t:'faster',n:15},{t:'bg',bg:'city'}),S({t:'scoreIs',n:25},{t:'win'})];lives=1}
 else if(g==='survive'){H.pos='center';H.size=50;
  H.scripts=['left','right','up','down'].map(k=>S({t:'keyHold',key:k},{t:'move',dir:k,n:5})).concat([S({t:'tick'},{t:'follow',axis:'xy'},{t:'clamp'}),S({t:'every',sec:.6},{t:'spawn',target:'bolt',pos:'self'})]);
  sprites.push(sp('bolt','star','#ffd23f',22,'center',false,[S({t:'tick'},{t:'chase',target:'ghost',n:7}),S({t:'every',sec:1.2},{t:'hide'}),S({t:'touch',target:'ghost'},{t:'hide'})]));
  sprites.push(sp('ghost','ghost','#8e6cff',44,'randEdge',false,[S({t:'tick'},{t:'chase',target:'hero',n:1.2}),S({t:'touch',target:'bolt'},{t:'score',n:1},{t:'sound',sound:'pop'},{t:'hide'}),S({t:'touch',target:'hero'},{t:'lives',n:-1},{t:'sound',sound:'hit'},{t:'shake'},{t:'hide'})]));
  stage.scripts=[S({t:'start'},{t:'timer',n:60}),S({t:'every',sec:1},{t:'spawn',target:'ghost',pos:'randEdge'}),S({t:'scoreIs',n:15},{t:'faster',n:20}),S({t:'scoreIs',n:40},{t:'faster',n:20}),S({t:'timeUp'},{t:'win'})]}
 else if(g==='race'){H.look='car';H.name='내 자동차';H.size=60;H.scripts=lr;
  sprites.push(sp('rival','car','#8d8aa6',60,'lane',false,[S({t:'spawned'},{t:'speed',dir:'down',n:4.5}),S({t:'touch',target:'hero'},{t:'lives',n:-1},{t:'sound',sound:'boom'},{t:'shake'},{t:'hide'})]));
  sprites[1].name='상대 차';
  sprites.push(sp('coin','coin','#ffd23f',30,'lane',false,[S({t:'spawned'},{t:'speed',dir:'down',n:4}),S({t:'touch',target:'hero'},{t:'score',n:1},{t:'sound',sound:'coin'},{t:'hide'})]));
  stage.scripts=[S({t:'start'},{t:'timer',n:45}),S({t:'every',sec:1.3},{t:'spawn',target:'rival',pos:'lane'}),S({t:'every',sec:1.1},{t:'spawn',target:'coin',pos:'lane'}),S({t:'scoreIs',n:15},{t:'faster',n:20}),S({t:'timeUp'},{t:'win'})]}
 else if(g==='climb'){H.pos='center';H.size=46;
  H.scripts=[S({t:'start'},{t:'gravity',n:6},{t:'bounce'}),S({t:'land'},{t:'jump',n:16},{t:'sound',sound:'jump'}),S({t:'keyHold',key:'left'},{t:'move',dir:'left',n:6}),S({t:'keyHold',key:'right'},{t:'move',dir:'right',n:6}),S({t:'tick'},{t:'follow',axis:'x'}),S({t:'edge'},{t:'lose'})];
  const pd=sp('pad','bar','#2fbf71',100,'bottom',true,[S({t:'start'},{t:'platform'},{t:'speed',dir:'down',n:1}),S({t:'spawned'},{t:'platform'},{t:'speed',dir:'down',n:1})]);pd.name='발판';sprites.push(pd);
  stage.scripts=[S({t:'start'},{t:'spawn',target:'pad',pos:'randAny'},{t:'spawn',target:'pad',pos:'randAny'},{t:'spawn',target:'pad',pos:'randAny'},{t:'spawn',target:'pad',pos:'randAny'},{t:'spawn',target:'pad',pos:'randAny'}),S({t:'every',sec:.8},{t:'spawn',target:'pad',pos:'randTop'}),S({t:'every',sec:1},{t:'score',n:1}),S({t:'scoreIs',n:20},{t:'faster',n:20},{t:'bg',bg:'space'}),S({t:'scoreIs',n:50},{t:'win'})];lives=1}
 else if(g==='rhythm'){H.pos='bottomLeft';H.size=46;
  H.scripts=[S({t:'start'},{t:'say',text:'리듬을 타자!',sec:2})];
  tunes=[{id:'twinkle',name:'반짝반짝 작은 별',notes:[0,0,4,4,5,5,4,-1,3,3,2,2,1,1,0,-1],tempo:2,w:'triangle'}];
  sprites.push(sp('tile','tile','#3fa7ff',80,'lane',false,[S({t:'spawned'},{t:'speed',dir:'down',n:3.5}),S({t:'clicked'},{t:'note',tune:'twinkle'},{t:'score',n:1},{t:'hide'}),S({t:'edge'},{t:'lives',n:-1},{t:'sound',sound:'bonk'})]));
  stage.scripts=[S({t:'every',sec:.8},{t:'spawn',target:'tile',pos:'lane'}),S({t:'scoreIs',n:14},{t:'faster',n:15}),S({t:'scoreIs',n:42},{t:'win'})]}
 else if(g==='hatch'){H.look='egg';H.name=lookName(hero)+'의 알';H.size=110;H.pos='center';
  const tapA=[{t:'score',n:1},{t:'sound',sound:'pop'},{t:'grow',n:1}];
  H.scripts=[S({t:'clicked'},...tapA),S({t:'keyPress',key:'space'},...tapA),S({t:'scoreIs',n:15},{t:'say',text:'꿈틀꿈틀!',sec:1.5},{t:'shake'}),S({t:'scoreIs',n:30},{t:'look',look:hero},{t:'size',n:110},{t:'sound',sound:'magic'},{t:'say',text:'태어났다!',sec:2})];
  stage.scripts=[S({t:'start'},{t:'timer',n:30}),S({t:'scoreIs',n:50},{t:'win'}),S({t:'timeUp'},{t:'lose'})];lives=1}
 else{const pd=sp('pad','bar','#3fa7ff',110,'bottom',true,lr);H.size=40;H.pos='center';
  H.scripts=[S({t:'start'},{t:'speed',dir:'down',n:4},{t:'speed',dir:'right',n:3},{t:'bounce'}),S({t:'touch',target:'pad'},{t:'speed',dir:'up',n:5},{t:'score',n:1},{t:'sound',sound:'jump'}),S({t:'edge'},{t:'lives',n:-1},{t:'sound',sound:'hit'},{t:'goto',pos:'center'},{t:'speed',dir:'down',n:4})];
  sprites=[pd,H];stage.scripts=[S({t:'scoreIs',n:8},{t:'faster',n:20}),S({t:'scoreIs',n:20},{t:'win'})]}
 return {stage,lives,sprites,art:[],sounds:[],tunes,maps};
}

/* ---------- program validation ---------- */
function normBlock(b,isEv,isStage,cx){
 if(!b||typeof b!=='object'||!BL[b.t])return null;const d=BL[b.t],spIds=cx.spIds;
 if((d.c==='ev')!==isEv)return null;if(isStage&&!d.st)return null;
 const o={t:b.t};if(!isEv)o.id=cx.fid(b.id);
 for(const f of fieldsOf(b.t)){let v=b[f];const def=(d.d||{})[f];
  if(f==='key')v=KEYS.some(k=>k[0]===v)?v:def;
  else if(f==='dir')v=DIRS.some(k=>k[0]===v)?v:def;
  else if(f==='pos')v=POSID.has(v)&&!(b.t==='goto'&&v==='self')?v:def;
  else if(f==='axis')v=v==='xy'?'xy':'x';
  else if(f==='look')v=cx.lookOk(v)?v:def;
  else if(f==='color')v=/^#[0-9a-f]{6}$/i.test(v)?v.toLowerCase():def;
  else if(f==='sound')v=SOUNDS.some(k=>k[0]===v)||cx.sndIds.has(v)?v:def;
  else if(f==='tune')v=cx.tuneIds.has(v)?v:([...cx.tuneIds][0]||'');
  else if(f==='bg')v=BGID.has(v)?v:def;
  else if(f==='tile')v=TILES.some(k=>k[0]===v)?v:def;
  else if(f==='fx')v=FXS.some(k=>k[0]===v)?v:def;
  else if(f==='anim')v=ANIMS.some(k=>k[0]===v)?v:def;
  else if(f==='text')v=str(v).slice(0,30)||def;
  else if(f==='target'){if(!spIds.has(v))return null}
  else if(f==='sec')v=clamp(Math.round(num(v,def)*10)/10,.1,60);
  else if(f==='n'){const r=RANGE[b.t]||[-999,999];v=clamp(Math.round(num(v,def)*10)/10,r[0],r[1])}
  o[f]=v}
 return o;
}
function normArt(list){const seen=new Set();return (Array.isArray(list)?list:[]).filter(a=>a&&typeof a==='object'&&/^[a-z0-9]{1,12}$/i.test(a.id)&&/^[0-9a-f]{1024}$/.test(a.px)&&!seen.has(a.id)&&seen.add(a.id)).slice(0,12).map(a=>({id:a.id,name:str(a.name).slice(0,12)||'내 그림',px:a.px}))}
const TCH=new Set('.gbscfj'.split(''));
const WV=new Set(WAVES.map(w=>w[0])),TWV=new Set(TWAVES.map(w=>w[0]));
function normSounds(list){const seen=new Set();return (Array.isArray(list)?list:[]).filter(a=>a&&typeof a==='object'&&/^[a-z0-9]{1,12}$/i.test(a.id)&&!seen.has(a.id)&&seen.add(a.id)).slice(0,20).map(a=>({id:a.id,name:str(a.name).slice(0,10)||'내 소리',w:WV.has(a.w)?a.w:'triangle',f0:clamp(Math.round(num(a.f0,600)),50,3000),f1:clamp(Math.round(num(a.f1,900)),50,3000),len:clamp(Math.round(num(a.len,.2)*100)/100,.03,1.5),rep:clamp(Math.round(num(a.rep,1)),1,4)}))}
function normTunes(list){const seen=new Set();return (Array.isArray(list)?list:[]).filter(a=>a&&typeof a==='object'&&/^[a-z0-9]{1,12}$/i.test(a.id)&&!seen.has(a.id)&&seen.add(a.id)).slice(0,10).map(a=>{const n=Array.isArray(a.notes)?a.notes:[];return {id:a.id,name:str(a.name).slice(0,12)||'내 멜로디',notes:Array.from({length:16},(_,i)=>{const v=Math.round(num(n[i],-1));return v>=0&&v<=7?v:-1}),tempo:clamp(Math.round(num(a.tempo,2)),1,4),w:TWV.has(a.w)?a.w:'triangle'}})}
function normProg(r,keepArt){
 if(!r||typeof r!=='object')return null;
 const art=normArt(keepArt||r.art),artIds=new Set(art.map(a=>'art:'+a.id)),sounds=normSounds(r.sounds),tunes=normTunes(r.tunes);
 const lookOk=v=>LOOKID.has(v)||artIds.has(v);
 const ids=new Set();const fid=v=>{let s=typeof v==='string'&&/^[A-Za-z0-9_-]{1,24}$/.test(v)?v:'b'+uid();while(ids.has(s))s='b'+uid();ids.add(s);return s};
 const sprites=(Array.isArray(r.sprites)?r.sprites:[]).filter(s=>s&&typeof s==='object').slice(0,12).map(sp=>{const lk=lookOk(sp.look)?sp.look:'slime';return {id:fid(sp.id),name:str(sp.name).slice(0,12)||lookName(lk,{art}),look:lk,color:/^#[0-9a-f]{6}$/i.test(sp.color)?sp.color.toLowerCase():'#ff9f1c',size:clamp(Math.round(num(sp.size,56)),16,180),pos:POSID.has(sp.pos)&&sp.pos!=='self'?sp.pos:'center',start:sp.start!==false,_s:sp.scripts}});
 if(!sprites.length)return null;
 const cx={spIds:new Set(sprites.map(s=>s.id)),fid,lookOk,sndIds:new Set(sounds.map(x=>'u:'+x.id)),tuneIds:new Set(tunes.map(x=>x.id))};
 const ns=(arr,isStage)=>(Array.isArray(arr)?arr:[]).filter(Boolean).slice(0,16).map(s=>{const ev=normBlock(s.ev,true,isStage,cx);if(!ev)return null;return {id:fid(s.id),ev,acts:(Array.isArray(s.acts)?s.acts:[]).slice(0,14).map(a=>normBlock(a,false,isStage,cx)).filter(Boolean)}}).filter(Boolean);
 sprites.forEach(sp=>{sp.scripts=ns(sp._s,false);delete sp._s});
 const st=r.stage&&typeof r.stage==='object'?r.stage:{};
 const maps=(Array.isArray(r.maps)?r.maps:[]).slice(0,5).map(m=>{if(!m||typeof m!=='object')return null;const w=clamp(Math.round(num(m.w,24)),12,60),t0=str(m.t);return {w,t:Array.from({length:w*9},(_,i)=>TCH.has(t0[i])?t0[i]:'.').join(''),places:(Array.isArray(m.places)?m.places:[]).filter(q=>q&&cx.spIds.has(q.sid)).slice(0,60).map(q=>({sid:q.sid,cx:clamp(Math.round(num(q.cx,0)),0,w-1),cy:clamp(Math.round(num(q.cy,0)),0,8)}))}}).filter(Boolean);
 return {stage:{bg:BGID.has(st.bg)?st.bg:'sky',ground:!!st.ground,fx:st.fx!==false,scripts:ns(st.scripts,true)},lives:clamp(Math.round(num(r.lives,3)),1,9),sprites,art,sounds,tunes,maps};
}
const countBlocks=p=>p.stage.scripts.reduce((s,x)=>s+1+x.acts.length,0)+p.sprites.reduce((s,sp)=>s+sp.scripts.reduce((t,x)=>t+1+x.acts.length,0),0);

/* ---------- text of blocks ---------- */
function fieldLabel(f,v,prog){
 switch(f){case'key':return lab(KEYS,v);case'dir':return lab(DIRS,v);case'pos':return lab(POS,v);case'axis':return lab(AXES,v);case'look':return lookName(v,prog);case'color':return lab(COLORS,v);case'sound':{if(v&&v.startsWith('u:')){const x=prog&&(prog.sounds||[]).find(q=>'u:'+q.id===v);return x?x.name:'내 소리'}return lab(SOUNDS,v)}case'tune':{const x=prog&&(prog.tunes||[]).find(q=>q.id===v);return x?x.name:'(멜로디 없음)'}case'bg':return lab(BGS,v);case'tile':return lab(TILES,v);case'fx':return lab(FXS,v);case'anim':return lab(ANIMS,v);
 case'target':{const s=prog&&prog.sprites.find(x=>x.id===v);return s?s.name:'(없음)'}case'text':return v;default:return String(v)}}
const blockText=(b,prog)=>BL[b.t].x.replace(/\{(\w+)\}/g,(m,f)=>fieldLabel(f,b[f],prog));
const readScript=(s,prog)=>blockText(s.ev,prog)+(s.acts.length?' → '+s.acts.map(a=>blockText(a,prog)).join(' → '):' → (아직 아무것도 안 해요)');

/* ---------- AI prompts ---------- */
const LANG=(()=>{const L=['게임은 JSON 하나야: {"stage":{"bg":배경,"ground":true|false,"scripts":[스크립트]},"lives":1~9,"sprites":[{"id":"짧은 영문 id","name":"한글 이름","look":모습,"color":"#rrggbb","size":16~180,"pos":위치,"start":true|false,"scripts":[스크립트]}]}','스크립트: {"id":"…","ev":{"t":이벤트 종류, …칸},"acts":[{"id":"…","t":동작 종류, …칸}]}','블록 목록 (t 값, 칸, 아이에게 보이는 이름):'];
 for(const [t,d] of Object.entries(BL)){const f=fieldsOf(t);L.push(`- ${d.c==='ev'?'이벤트':'동작'} ${t}${f.length?' {'+f.join(',')+'}':''}: “${d.x}”${d.st?' (무대에서도 가능)':''}`)}
 L.push('칸 값: key=left|right|up|down|space, dir=left|right|up|down, axis=x|xy, sound=coin|jump|hit|win, bg='+BGS.map(b=>b[0]).join('|')+', look='+LOOKS.map(l=>l[0]).join('|')+', pos='+POS.map(p=>p[0]).join('|')+', target=스프라이트 id, color=#rrggbb.');
 L.push('숫자 범위: '+Object.entries(RANGE).map(([k,r])=>k+' '+r[0]+'~'+r[1]).join(', ')+', sec 0.1~60. move는 한 번에 움직이는 칸, speed는 매 순간 움직이는 칸. 화면은 가로 480, 세로 360.');
 L.push('그림: program.art 는 아이가 직접 그린 그림 목록이야(id와 이름만 보여 줄게). 그림은 바꾸거나 새로 만들지 말고, 모습(look)으로 "art:그림id"를 쓸 수 있어. 답에서 art 칸은 빼도 돼.');
 L.push('효과음: program.sounds = [{"id","name","w":sine|triangle|square|sawtooth|noise,"f0":시작 높이 50~3000,"f1":끝 높이 50~3000,"len":길이 0.03~1.5초,"rep":반복 1~4}]. sound 칸에는 기본 소리 이름이나 "u:효과음id"를 써. 멜로디: program.tunes = [{"id","name","notes":[16칸, -1은 쉼표, 0~7은 도 레 미 파 솔 라 시 높은 도],"tempo":1~4,"w":triangle|sine|square}]. music, note 블록의 tune 칸에 멜로디 id를 써. 아이가 만든 효과음과 멜로디는 그대로 두고, 필요하면 새 id로 새로 만들어도 돼.');
 L.push('특별한 모습과 자리: look "gate"(기둥 문)은 위아래 기둥 사이에 틈이 있는 모습이고 size가 틈의 크기야(날기 게임). pos "lane"은 네 줄 중 한 줄의 위쪽, "randEdge"는 화면 가장자리 밖 아무 데나(쫓아오는 적). platform 동작을 쓴 친구 위에는 중력 있는 친구가 올라설 수 있고 land 이벤트가 실행돼. 땅(ground)이 없으면 중력 있는 친구는 화면 아래로 떨어져 나가.');
 L.push('맵: program.maps = [{"w":가로 칸 수 12~60,"t":"9줄×w칸 글자를 위 줄부터 이어 붙인 문자열. . 빈칸, g 땅, b 벽돌, s 가시, c 코인, f 깃발, j 스프링","places":[{"sid":스프라이트 id,"cx":칸 x,"cy":칸 y 0~8}]}]. 맵 하나가 레벨 하나야. 한 칸은 40, 세로 9칸이 화면 높이(바닥은 보통 7~8줄). 맵이 화면(12칸)보다 길면 카메라가 주인공(camFollow를 쓴 친구, 없으면 처음 놓은 친구)을 따라가. 땅·벽돌·스프링은 단단하고, 코인·가시·깃발은 touchTile 이벤트와 removeTile로 처리해. start:true 친구를 places에 놓으면 그 자리에서 시작하고, start:false 친구는 놓은 자리마다 하나씩 생겨서 spawned가 실행돼. nextLevel은 다음 맵으로 가고 마지막 맵에서 쓰면 이겨. 맵을 바꿔 달라는 부탁이 아니면 maps는 그대로 둬.');
 L.push('그 밖의 블록: stomp는 위에서 밟을 때(그때는 touch가 실행되지 않아), hideOther는 닿거나 밟은 상대를 없애, chance는 아래 블록들을 그 확률로만 실행, hpSet·hpAdd·hpZero는 체력 바(보스), shield는 잠깐 무적, pos home은 처음 자리, stage.fx가 true면 반짝이·점수 글자·꽃가루가 자동으로 나와.');
 L.push('규칙: start:false 인 스프라이트는 처음엔 안 보이고, spawn으로 만들어질 때 spawned 이벤트가 실행돼. 무대(stage)는 화면에 안 보이고, “무대에서도 가능” 블록만 쓸 수 있어. 목숨이 0이 되면 자동으로 게임이 끝나. 떨어지는 물건은 화면 밖으로 나가면 자동으로 정리돼.');
 return L.join('\n')})();
const ROLE='너는 어린이 블록 코딩 게임 공방의 AI 도우미야. 게임의 감독은 아이고, 너는 아이가 정한 대로 돕는 도우미야. 너는 코드 대신 아래 “블록 언어”로만 게임을 만들어.';
const SAFE='- 무섭거나 폭력적인 것(피, 진짜 무기 등)은 넣지 말고, 아이가 원하면 귀엽게 바꿔. 다른 회사 게임의 캐릭터 이름은 쓰지 마. say 말은 한국어 20자 이내로 다정하게.';
const genPrompt=(desc,w)=>ROLE+'\n아이가 말한 게임을 블록 언어로 처음부터 만들어 줘.\n- 블록은 30개 이하로 단순하게, 아이가 읽고 이해할 수 있게.\n- 꼭 할 수 있는 게임이어야 하고, 이기는 방법과 지는 방법이 있어야 해.\n- 키보드와 화면 터치 둘 다로 할 수 있게(예: tap, follow).\n- 아이가 유명한 게임 이름을 말하면, 그 게임의 놀이 방식만 참고해서 이름과 캐릭터는 새로 만든 나만의 게임으로 만들어. 설명에서 그렇게 했다고 다정하게 알려 줘.\n- 어울리면 짧은 배경 음악(tunes)이나 효과음(sounds)도 만들어 넣어.\n'+SAFE+'\n\n## 아이의 설명\n'+desc+'\n- 주인공 모습: '+w.hero+' (색 '+w.color+'), 배경: '+w.bg+'\n\n## 블록 언어\n'+LANG+'\n\n## 답\nJSON 하나만: {"explain":"아이에게 해요체로 2~3문장. 무엇을 만들었고 어떻게 하는지","program":{…}}';
const forAI=prog=>Object.assign({},prog,{art:(prog.art||[]).map(a=>({id:a.id,name:a.name}))});
const doPrompt=(prog,ask)=>ROLE+'\n아래는 아이의 지금 게임이야. 아이의 부탁 하나만 반영해서 바뀐 전체 program을 줘.\n- 바꾸지 않는 스프라이트, 스크립트, 블록은 id를 그대로 둬. 새로 만드는 것에만 "new"로 시작하는 새 id를 붙여.\n- 부탁과 상관없는 건 바꾸지 마. 아이가 직접 놓은 블록을 존중해.\n- 꼭 필요한 블록만 써.\n'+SAFE+'\n\n## 아이의 부탁\n'+ask+'\n\n## 블록 언어\n'+LANG+'\n\n## 지금 게임\n'+JSON.stringify(forAI(prog))+'\n\n## 답\nJSON 하나만: {"explain":"무엇을 바꿨는지 아이에게 해요체로 2문장","program":{…전체…}}';
const hintPrompt=(prog,ask)=>ROLE+'\n아이가 이걸 직접 해 보고 싶어 해: “'+ask+'”\n대신 만들어 주지 말고, 아이가 스스로 블록을 놓을 수 있게 힌트만 줘.\n- 단계는 최대 4개, 각 단계는 해요체 한 문장. 블록은 아이에게 보이는 이름(“…”)으로 불러.\n- 숫자를 얼마로 할지는 아이가 정하게 남겨 둬.\n\n## 블록 언어\n'+LANG+'\n\n## 지금 게임\n'+JSON.stringify(forAI(prog))+'\n\n## 답\nJSON 하나만: {"steps":["…"],"blocks":["쓸 블록의 t 값"],"sprite":"블록을 놓을 스프라이트 id, 무대면 stage"}';

/* ---------- state ---------- */
function newProject(prog,title,nick,from){return {id:'p'+uid(),title:title||'이름 없는 게임',nick:nick||'',created:today(),updated:Date.now(),prog,vers:[],m:{played:false,tweak:false,added:false,accepted:false,hint:false,saved:false},from:from||''}}
function seed(){const p=newProject(normProg(tpl('catch','cat','#ff9f1c','space')),'별 먹는 고양이','꼬마감독','catch');p.id='demo';return {v:1,at:0,cur:'demo',introDone:false,guardian:false,projects:[p]}}
function normState(x){
 if(!x||typeof x!=='object'||!Array.isArray(x.projects))return null;
 x.projects=x.projects.filter(p=>p&&typeof p==='object').map(p=>{const prog=normProg(p.prog);if(!prog)return null;const m=p.m||{};
  return {id:/^[A-Za-z0-9_-]{1,24}$/.test(p.id)?p.id:'p'+uid(),title:str(p.title).slice(0,30)||'이름 없는 게임',nick:str(p.nick).slice(0,12),created:str(p.created),updated:num(p.updated,0),prog,
   vers:(Array.isArray(p.vers)?p.vers:[]).slice(-8).map(v=>{const pr=normProg(v&&v.prog);return pr?{id:str(v.id)||uid(),date:str(v.date),who:v.who==='ai'?'ai':'me',note:str(v.note).slice(0,60),prog:pr}:null}).filter(Boolean),
   m:Object.fromEntries(MS.map(([k])=>[k,!!m[k]])),from:str(p.from)}}).filter(Boolean);
 if(!x.projects.length)return null;
 if(!x.projects.some(p=>p.id===x.cur))x.cur=x.projects[0].id;
 x.at=num(x.at,0);x.introDone=!!x.introDone;x.guardian=!!x.guardian;return x;
}
let S=null;
try{const r=localStorage.getItem(LK);if(r)S=normState(JSON.parse(r))}catch(e){}
if(!S)S=seed();
const P=()=>S.projects.find(p=>p.id===S.cur)||S.projects[0];
const ED={view:'play',deco:'friend',sid:'stage',scr:null,cat:'ev',help:'',prop:null,hint:null,mode:'do',ask:'',busy:false,ctl:null,undo:[],pid:null,prog:''};
const W={g:'catch',hero:'cat',color:'#ff9f1c',bg:'space',title:'',nick:'',desc:'',busy:false,step:1,more:false,titled:false};
let SAMPLEFN=null,sampleReady=false,DL=null,DB=null,UID=null,mode='local',saving=false,again=false,saveErr=false,tmr=null,touched=false;
const dirty=new Set();const removed=new Set();
const CANVAS=document.createElement('canvas');CANVAS.setAttribute('aria-label','게임 무대. 누르면 시작해요.');
const ENG=new VE(CANVAS);
ENG.onEvent=ev=>{if(ev==='play')mission('played');syncStageBtns()};
CANVAS.tabIndex=0;try{VE.muted=localStorage.getItem('kumblock-muted')==='1'}catch(_){}
document.addEventListener('visibilitychange',()=>{if(document.hidden)ENG.pause()});
VE.bindKeys(ENG,ev=>/^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)||(ev.target.tagName==='BUTTON'&&ENG.state!=='play')||!!ev.target.closest?.('dialog[open]')||view()!=='make');
const view=()=>{const h=location.hash.slice(1);return['home','make','book','new'].includes(h)?h:'home'};

/* ---------- persistence ---------- */
function save(){S.at=Date.now();try{localStorage.setItem(LK,JSON.stringify(S))}catch(e){}clearTimeout(tmr);tmr=setTimeout(()=>{tmr=null;flush()},900);status()}
function touchP(p){p.updated=Date.now();dirty.add(p.id);touched=true;save()}
async function flush(){
 if(!DB||!UID){status();return}
 if(saving){again=true;return}
 saving=true;status();
 try{
  const meta=Object.assign({},S,{projects:S.projects.map(p=>({id:p.id}))});
  await DB.doc('data/users/'+UID+'/blocks-meta').set({json:JSON.stringify(meta),at:S.at});
  for(const id of [...dirty]){dirty.delete(id);const p=S.projects.find(x=>x.id===id);if(p)await DB.doc('data/users/'+UID+'/bp-'+id).set({json:JSON.stringify(p),at:p.updated})}
  for(const id of [...removed]){removed.delete(id);await DB.doc('data/users/'+UID+'/bp-'+id).delete()}
  saveErr=false;
 }catch(e){saveErr=true}
 saving=false;if(again){again=false;flush()}else status();
}
function status(){const el=$('#saveSt');if(el)el.textContent=tmr||saving?'저장 중…':saveErr?'저장이 잘 안 됐어요':'자동 저장됨'}
function toast(msg,undoAct){const t=$('#toast');t.innerHTML=`<span>${esc(msg)}</span>${undoAct?`<button class="link" data-act="${undoAct}">되돌리기</button>`:''}`;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),undoAct?5000:3400)}
function mission(k){const p=P();if(!p||p.m[k])return;p.m[k]=true;touchP(p);const ms=MS.find(x=>x[0]===k);setTimeout(()=>toast('미션 성공: '+ms[1]+'!'),300);if(view()==='make')renderMissions()}
function ask({title,msg='',input=null,ok='네',no='아니요',danger=false}){
 return new Promise(res=>{const d=$('#dlg'),inp=$('#dI'),okb=$('#dOk'),nob=$('#dNo');
  $('#dT').textContent=title;$('#dM').textContent=msg;inp.hidden=input===null;inp.value=input??'';
  okb.textContent=ok;okb.className='btn sm '+(danger?'pri':'blue');nob.textContent=no;nob.hidden=!no;d.returnValue='';
  d.onclose=()=>res(d.returnValue==='ok'?(input===null?true:inp.value.trim()):false);
  try{d.showModal()}catch(e){res(false);return}setTimeout(()=>(input===null?okb:inp).focus(),30)})}
$('#dOk').addEventListener('click',()=>{const d=$('#dlg');d.returnValue='ok';d.close()});
$('#dNo').addEventListener('click',()=>{const d=$('#dlg');d.returnValue='';d.close()});
$('#dI').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('#dOk').click()}});
$('#lNo').addEventListener('click',()=>$('#lookDlg').close());
async function copyText(t,m){try{await navigator.clipboard.writeText(t);toast(m||'복사했어요');return true}catch(e){toast('자동 복사가 막혔어요. 보호자에게 도움을 부탁해요.');return false}}
const fileName=s=>s.replace(/[\\/:*?"<>|]+/g,'').trim().slice(0,40)||'my-game';
async function needGuardian(){if(S.guardian)return true;const ok=await ask({title:'보호자와 함께 있나요?',msg:'AI 도우미는 보호자의 Claude 계정으로 일해요.\n보호자가 옆에서 함께 봐 주세요.',ok:'네, 함께 있어요',no:'아직이요'});if(ok){S.guardian=true;save()}return!!ok}

/* ---------- editor helpers ---------- */
function ensureED(){const p=P();if(ED.pid!==p.id){ED.pid=p.id;ED.view='play';ED.deco='friend';ED.cat='ev';ED.sid=(p.prog.sprites.find(s=>s.start)||p.prog.sprites[0]||{id:'stage'}).id;ED.scr=null;ED.prop=null;ED.hint=null;ED.undo=[];ED.help='';ED.ask=''}}
const shown=()=>ED.prop?ED.prop.prog:P().prog;
const curSprite=prog=>ED.sid==='stage'?null:prog.sprites.find(s=>s.id===ED.sid);
function scriptsOf(prog){if(ED.sid==='stage')return prog.stage.scripts;const s=curSprite(prog);return s?s.scripts:[]}
function edit(fn,flag){if(ED.prop)return;const p=P();ED.undo.push(JSON.stringify(p.prog));if(ED.undo.length>60)ED.undo.shift();fn(p.prog);touchP(p);if(flag)mission(flag);renderMake()}
function mkBlock(t,prog){const d=BL[t],o=Object.assign({t},clone(d.d||{}));
 if('target' in o){const others=prog.sprites.filter(s=>s.id!==ED.sid);o.target=t==='spawn'?((prog.sprites.find(s=>!s.start&&s.id!==ED.sid)||others[0]||prog.sprites[0]||{}).id||''):((others[0]||{}).id||'')}
 if('tune' in o)o.tune=((prog.tunes||[])[0]||{}).id||'';
 if(d.c!=='ev')o.id='a'+uid();return o}
function refreshStage(){if(ENG.state!=='play'){ENG.setProg(shown(),P().title)}syncStageBtns()}
function syncStageBtns(){const pl=$('#bPlay');if(pl)pl.textContent=ENG.state==='play'?'■ 멈추기':'▶ 시작';const pd=$('#pad');if(pd)VE.touchPad(ENG,pd,shown())}
function flat(prog){const m=new Map();
 m.set('stage',{sig:JSON.stringify([prog.stage.bg,prog.stage.ground,prog.lives]),txt:'무대 설정'});
 (prog.sounds||[]).forEach(x=>m.set('so:'+x.id,{sig:JSON.stringify(x),txt:'효과음 '+x.name}));(prog.tunes||[]).forEach(x=>m.set('tu:'+x.id,{sig:JSON.stringify(x),txt:'멜로디 '+x.name}));(prog.maps||[]).forEach((x,i)=>m.set('map:'+i,{sig:JSON.stringify(x),txt:'레벨 '+(i+1)+' 맵'}));
 const sig=b=>JSON.stringify([b.t].concat(fieldsOf(b.t).map(f=>b[f])));
 [['stage','무대',prog.stage.scripts]].concat(prog.sprites.map(s=>[s.id,s.name,s.scripts,s])).forEach(([sid,name,scr,sp])=>{
  if(sp)m.set('sp:'+sid,{sig:JSON.stringify([sp.name,sp.look,sp.color,sp.size,sp.pos,sp.start]),txt:name+' 캐릭터'});
  scr.forEach(s=>{m.set('sc:'+s.id,{sig:sig(s.ev),txt:name+': '+blockText(s.ev,prog)});s.acts.forEach(a=>m.set('a:'+a.id,{sig:sig(a),txt:name+': '+blockText(a,prog)}))})});
 return m}
function diff(a,b){const A=flat(a),B=flat(b),nw=new Set(),chg=new Set(),rm=[];
 B.forEach((v,k)=>{const o=A.get(k);if(!o)nw.add(k);else if(o.sig!==v.sig)chg.add(k)});
 A.forEach((v,k)=>{if(!B.has(k))rm.push(v.txt)});
 const cnt=k=>[...k].filter(x=>x.startsWith('a:')||x.startsWith('sc:')).length;
 return {nw,chg,rm,nB:cnt(nw),cB:cnt(chg),sp:[...nw].filter(x=>x.startsWith('sp:')).length,nS:[...nw].filter(x=>x.startsWith('so:')||x.startsWith('tu:')).length,total:nw.size+chg.size+rm.length}}
const mark=k=>!ED.prop?'':ED.prop.diff.nw.has(k)?'new':ED.prop.diff.chg.has(k)?'chg':'';

/* ---------- block rendering ---------- */
function fieldCtl(f,b,ref,prog,ro){
 const v=b[f],at=`data-bf="${f}" ${ref} aria-label="${FLBL[f]}" ${ro?'disabled':''}`;
 const opts=list=>list.map(([k,l])=>`<option value="${esc(k)}" ${k===v?'selected':''}>${esc(l)}</option>`).join('');
 switch(f){
 case'key':return `<select ${at}>${opts(KEYS)}</select>`;
 case'dir':return `<select ${at}>${opts(DIRS)}</select>`;
 case'pos':return `<select ${at}>${opts(b.t==='goto'?POS.filter(p=>p[0]!=='self'):POS)}</select>`;
 case'axis':return `<select ${at}>${opts(AXES)}</select>`;
 case'look':return `<select ${at}>${opts(lookList(prog))}</select>`;
 case'color':return `<select ${at}>${opts(COLORS)}</select>`;
 case'sound':return `<select ${at}>${opts(SOUNDS.concat((prog.sounds||[]).map(x=>['u:'+x.id,'내 소리: '+x.name])))}</select>`;
 case'tune':{const l=(prog.tunes||[]).map(x=>[x.id,x.name]);return `<select ${at}>${l.length?opts(l):'<option value="">멜로디를 먼저 만들어요</option>'}</select>`}
 case'bg':return `<select ${at}>${opts(BGS)}</select>`;
 case'tile':return `<select ${at}>${opts(TILES)}</select>`;
 case'fx':return `<select ${at}>${opts(FXS)}</select>`;
 case'anim':return `<select ${at}>${opts(ANIMS)}</select>`;
 case'target':{const list=prog.sprites.filter(s=>b.t!=='touch'||s.id!==ED.sid).map(s=>[s.id,s.name]);if(!list.some(x=>x[0]===v))list.unshift([v,'(골라 줘요)']);return `<select ${at}>${opts(list)}</select>`}
 case'text':return `<input type="text" maxlength="30" value="${esc(v)}" ${at}>`;
 case'sec':return `<input type="number" value="${esc(v)}" min="0.1" max="60" step="0.1" ${at}>`;
 default:{const r=RANGE[b.t]||[-999,999];return `<input type="number" value="${esc(v)}" min="${r[0]}" max="${r[1]}" step="1" ${at}>`}}}
function blockHTML(b,o){
 const d=BL[b.t],ref=o.hat?`data-scr="${o.scr}"`:`data-bid="${esc(b.id)}" data-scr="${o.scr}"`;
 const parts=d.x.split(/(\{\w+\})/).map(s=>{const m=s.match(/^\{(\w+)\}$/);return m?fieldCtl(m[1],b,ref,o.prog,o.ro):s.trim()?`<span class="bx" data-act="bHelp" data-t="${b.t}" data-scr="${o.scr}">${esc(s)}</span>`:''}).join('');
 const tools=o.ro?'':o.hat?`<span class="bTools"><button class="bt2" data-act="sDel" data-scr="${o.scr}" aria-label="이 묶음 지우기" title="이 묶음 지우기">×</button></span>`:`<span class="bTools"><button class="bt2" data-act="bUp" ${ref} aria-label="위로" title="위로">↑</button><button class="bt2" data-act="bDn" ${ref} aria-label="아래로" title="아래로">↓</button><button class="bt2" data-act="bDel" ${ref} aria-label="블록 지우기" title="지우기">×</button></span>`;
 const dg=o.ro?'':o.hat?` data-drag="hat" data-scr="${o.scr}"`:` data-drag="act" data-scr="${o.scr}" data-bid="${esc(b.id)}"`;
 return `<div class="blk c-${d.c}${o.hat?' hat':''}${o.mark?' m-'+o.mark:''}"${dg}>${o.mark?`<span class="tag ${o.mark}">${o.mark==='new'?'새로':'바뀜'}</span>`:''}${parts}${tools}</div>`}
function palBlock(t,prog,dis,glow){
 const d=BL[t],b=mkBlock(t,prog);
 const parts=d.x.split(/(\{\w+\})/).map(s=>{const m=s.match(/^\{(\w+)\}$/);return m?`<span class="fv">${esc(fieldLabel(m[1],b[m[1]],prog))}</span>`:esc(s)}).join('');
 return `<button class="blk pb c-${d.c}${d.c==='ev'?' hat':''}${glow?' glow':''}" data-act="pal" data-t="${t}" ${dis==='ro'?'disabled':dis?'aria-disabled="true"':'data-drag="pal"'} title="${esc(d.h)}">${parts}</button>`}
function dictBlock(t){const d=BL[t];return `<div class="blk c-${d.c}${d.c==='ev'?' hat':''}">${d.x.split(/(\{\w+\})/).map(s=>{const m=s.match(/^\{(\w+)\}$/);return m?`<span class="fv">${FLBL[m[1]]}</span>`:esc(s)}).join('')}</div>`}

/* ---------- views ---------- */
const V={};
V.home=()=>{
 const say=!S.introDone?'안녕! 꿈블록에 온 걸 환영해. 나는 블록 친구 꾸미야. 여기서는 블록으로 꿈꾸던 게임을 만들어. 막히면 AI 도우미에게 부탁하면 블록을 놓아 줘. 하지만 받을지 말지는 감독인 네가 정해!':'오늘은 어떤 게임을 만들어 볼까? 만들던 게임을 이어서 해도 좋아.';
 return `<div class="guide">${mascot()}<div class="bubble">${esc(say)}${!S.introDone?'<div class="row"><button class="btn blue sm" data-act="open" data-id="demo">예시 게임 열어 보기</button><button class="btn pri sm" data-act="go" data-v="new">내 게임 만들기</button></div>':''}</div></div>
 <h1 style="margin-top:12px">내 게임</h1>
 <div class="gal"><button class="gnew" data-act="go" data-v="new"><span>+</span>새 게임 만들기</button>
 ${S.projects.map(p=>`<div class="gcard" data-act="open" data-id="${esc(p.id)}" role="button" tabindex="0"><img src="${snap(p)}" alt=""><div class="gi"><b>${esc(p.title)}</b><span class="sub small">${p.nick?'만든 사람 '+esc(p.nick)+' · ':''}블록 ${countBlocks(p.prog)}개 · 미션 ${MS.filter(([k])=>p.m[k]).length}/6</span></div></div>`).join('')}</div>`};
const SN={};
function snap(p){const k=p.id+':'+p.updated;if(SN[p.id]&&SN[p.id].k===k)return SN[p.id].u;let u='';try{u=VE.snap(p.prog,p.title)}catch(e){}SN[p.id]={k,u};return u}
const POP=['adventure','jump','fly','survive','race','rhythm'];
const DEFBG={adventure:'sky',maze:'candy',boss:'space',jump:'forest',fly:'sky',survive:'forest',race:'road',climb:'sky',rhythm:'concert',hatch:'candy',catch:'space',dodge:'snow',shoot:'space',whack:'forest',bounce:'city'};
const autoTitle=()=>{const g=GEN.find(x=>x.id===W.g);return g&&g.id!=='ai'?(lookName(W.hero)+'의 '+g.n).slice(0,30):''};
V.new=()=>{
 const aiOff=sampleReady&&!SAMPLEFN;
 if(W.step!==2){const list=GEN.filter(g=>g.id!=='ai'&&(W.more||POP.includes(g.id)));
  return `<section class="wiz"><div class="guide" style="padding-top:0">${mascot()}<div class="bubble">어떤 게임을 만들까? 하나만 골라 봐! 고르면 블록이 미리 놓여 있어서 바로 해 볼 수 있어.</div></div>
  <div class="genres" style="margin-top:8px">${list.map(g=>`<button class="gen" data-act="wPick" data-v="${g.id}">${icon(g.id)}<b>${g.n}</b><span>${g.d}</span></button>`).join('')}</div>
  ${W.more?'':'<div class="row" style="margin-top:12px"><button class="btn sm" data-act="wMore">다른 게임 틀 더 보기</button></div>'}
  <button class="aiCard" data-act="wPick" data-v="ai">${icon('ai')}<span><b>말로 설명하기</b><br>좋아하는 게임을 말하면 AI 도우미가 블록으로 만들어 줘요</span></button></section>`}
 const g=GEN.find(x=>x.id===W.g)||GEN[0];
 const head=`<div class="wizHead"><button class="link" data-act="wBack">← 다른 게임 고르기</button></div><div class="wizSel">${icon(g.id)}<div><h1>${esc(g.n)}</h1><p class="sub">${esc(g.d)}</p></div></div>`;
 if(g.id==='ai')return `<section class="wiz">${head}<div class="q"><label class="ql" for="wDesc">어떤 게임을 만들고 싶어?</label>
  <textarea id="wDesc" data-w="desc" rows="4" placeholder="예: 달리면서 젤리를 먹고 장애물을 뛰어넘는 게임. 좋아하는 게임 이름을 말해도 돼요." aria-label="만들고 싶은 게임 설명">${esc(W.desc)}</textarea>
  <p class="tip">좋아하는 게임 이름을 말해도 괜찮아요. 놀이 방식만 비슷하게 하고, 캐릭터와 이름은 세상에 하나뿐인 내 것으로 새로 만들어요.</p>
  <label class="guard"><input type="checkbox" data-ch="guardian" ${S.guardian?'checked':''}><span>보호자와 함께 있어요. AI 도우미는 보호자의 Claude 계정으로 일해요.</span></label>
  ${W.busy?`<div class="busyA">${mascot('bob')}<p id="wProg">AI 도우미가 블록을 고르고 있어요…</p><button class="btn sm" data-act="aiStop">멈추기</button></div>`:`<div class="row"><button class="btn pri big" data-act="wGen" ${aiOff?'disabled':''}>AI 도우미에게 만들어 달라고 하기</button></div>`}
  ${aiOff?'<p class="tip">지금은 AI 도우미를 부를 수 없어요. ‘다른 게임 고르기’에서 틀을 골라 시작해 보세요.</p>':''}</div></section>`;
 return `<section class="wiz">${head}
  <div class="q"><span class="ql">주인공은 누구로 할까?</span><div class="chips">${HERO.map(h=>`<button class="chip" data-act="wz" data-f="hero" data-v="${h}" aria-pressed="${W.hero===h}"><img src="${thumb(h,W.color)}" alt="">${lookName(h)}</button>`).join('')}</div>
   <p class="sub small">내가 그린 주인공은 시작한 다음 ‘꾸미기’에서 바꿀 수 있어요.</p></div>
  <div class="q"><label class="ql" for="wTitle">게임 이름</label><input type="text" id="wTitle" data-w="title" value="${esc(W.title)}" maxlength="30" aria-label="게임 이름">
   <details class="more2"${W.moreOpen?' open':''}><summary>색·배경 바꾸기 (지금: ${esc(lab(COLORS,W.color))}, ${esc(lab(BGS,W.bg))})</summary><p class="lbl" style="margin-top:6px">주인공 색</p><div class="chips">${COLORS.slice(0,6).map(([c,n])=>`<button class="cdot" data-act="wz" data-f="color" data-v="${c}" style="background:${c}" aria-pressed="${W.color===c}" aria-label="${n}" title="${n}"></button>`).join('')}</div><p class="lbl" style="margin-top:10px">배경</p><div class="chips">${BGS.map(([b,n])=>`<button class="chip" data-act="wz" data-f="bg" data-v="${b}" aria-pressed="${W.bg===b}"><i style="width:18px;height:18px;border-radius:50%;background:${BGC[b]};border:2px solid var(--deep)"></i>${n}</button>`).join('')}</div></details></div>
  <div class="row" style="padding:6px 0 20px"><button class="btn pri big" data-act="wStart">시작하기 →</button></div></section>`};
function renderMissions(){const el=$('#mline');if(el)el.outerHTML=missionsHTML()}
function missionsHTML(){const p=P(),nx=MS.find(([k])=>!p.m[k]);
 return `<div class="mline" id="mline"><ol aria-label="미션">${MS.map(([k,n])=>`<li class="${p.m[k]?'ok':''}${nx&&nx[0]===k?' now':''}"><i></i>${n}</li>`).join('')}</ol><p class="mnext">${nx?`<b>다음 미션</b>${esc(nx[2])}`:'<b>미션 완료!</b>모든 미션을 해냈어요. 이제 진짜 게임 감독이에요.'}</p></div>`}
const PCATS=[['ev','언제','#ffbf1f',['ev']],['mv','움직임','#4c97ff',['mv']],['lk','모습·소리','#9966ff',['lk','sd']],['gm','게임 규칙','#1fae5f',['ap','gm']]];
const pcat=c=>c==='sd'?'lk':c==='ap'?'gm':c;
const MODES=[['play','▶ 놀기'],['blk','블록'],['deco','꾸미기'],['ai','AI 도우미']];
const DECO=[['friend','친구와 무대'],['map','맵'],['sound','소리·음악'],['info','게임 정보']];
function propHTML(){if(!ED.prop)return '';const d=ED.prop.diff;
 return `<section class="prop" aria-live="polite"><h2>AI 도우미의 제안</h2><p><b>“${esc(ED.prop.ask)}”</b> → ${esc(ED.prop.explain||'블록을 바꿔 봤어요.')}</p>
 <p class="small">새 블록 <b>${d.nB}</b>개 · 바뀐 블록 <b>${d.cB}</b>개 · 빠진 블록 <b>${d.rm.length}</b>개${d.sp?' · 새 친구 '+d.sp+'명':''}${d.nS?' · 새 소리·멜로디 '+d.nS+'개':''}${[...d.nw,...d.chg].some(k=>k.startsWith('map:'))?' · 맵이 바뀌었어요':''}. 초록색은 새로 생긴 블록, 노란색은 바뀐 블록이에요.</p>
 ${d.rm.length?`<details><summary>빠진 블록 보기</summary><ul>${d.rm.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></details>`:''}
 <div class="row"><button class="btn blue sm" data-act="pTry">미리 해 보기</button><button class="btn green sm" data-act="pOk">좋아요, 받을게요</button><button class="btn sm" data-act="pNo">안 받을래요</button></div></section>`}
function sprPicker(prog,withAdd){const isStage=ED.sid==='stage';
 return `<div class="sprs">`+`<button class="spr" data-act="selS" data-sid="stage" aria-pressed="${isStage}"><span class="stIc" style="background:${BGC[prog.stage.bg]};border:2px solid var(--deep)"></span>무대${mark('stage')?`<span class="tag ${mark('stage')}">${mark('stage')==='new'?'새로':'바뀜'}</span>`:''}</button>`+prog.sprites.map(s=>{const mk=mark('sp:'+s.id);return `<button class="spr" data-act="selS" data-sid="${esc(s.id)}" aria-pressed="${ED.sid===s.id}"><img src="${thumb(s.look,s.color)}" alt="">${esc(s.name)}${mk?`<span class="tag ${mk}">${mk==='new'?'새로':'바뀜'}</span>`:''}</button>`}).join('')+(withAdd?'<button class="spr add" data-act="addS">+ 친구</button>':'')+`</div>`}
function playHTML(p){const tips=TIPS[p.from]||TIPS.ai;
 return `<div class="playGrid"><div class="playV"><div class="stageBox" id="stageBox"></div>
  <div class="row center"><button class="btn green big" id="bPlay" data-act="playT">▶ 시작</button><button class="btn sm" data-act="full">크게 보기</button><button class="btn sm" data-act="mute" id="bMute" aria-pressed="${VE.muted}">${VE.muted?'소리 켜기':'소리 끄기'}</button></div><div class="pad" id="pad"></div></div>
  <div class="playInfo">${missionsHTML()}${ED.prop?'':`<details class="tips"${ED.tipsOpen===false?'':' open'}><summary>도전 카드 · 이렇게 바꿔 봐요</summary><ol>${tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ol><p class="small sub">바꾸러 가려면 ‘블록’ 탭을 눌러요.</p></details>`}
  <div class="row"><button class="btn blue" data-act="export">게임 파일로 저장</button></div></div></div>`}
function blkHTML(p,prog,ro){
 const isStage=ED.sid==='stage',scripts=scriptsOf(prog);if(ED.scr&&!scripts.some(s=>s.id===ED.scr))ED.scr=null;
 if(!PCATS.some(c=>c[0]===ED.cat))ED.cat=pcat(ED.cat);
 const hintB=ED.hint?ED.hint.blocks:new Set(),grp=PCATS.find(c=>c[0]===ED.cat)[3];
 const cats=PCATS.map(([k,n,c])=>`<button class="catB" data-act="cat" data-v="${k}" aria-pressed="${ED.cat===k}" style="--cc:${c}"><i></i>${n}</button>`).join('');
 const pal=Object.keys(BL).filter(t=>grp.includes(BL[t].c)).map(t=>palBlock(t,prog,ro?'ro':(isStage&&!BL[t].st)?'st':'',hintB.has(t))).join('');
 const note=ro?'AI 제안을 받거나 안 받으면 다시 블록을 놓을 수 있어요.':isStage?'흐린 블록은 무대에 못 놓아요. 위에서 친구를 골라요.':ED.cat==='ev'?'노란 블록을 누르거나 끌어오면 새 묶음이 생겨요.':'누르면 파란 테두리 묶음 맨 아래에 들어가요. 끌어서 원하는 자리에 끼워도 돼요.';
 const sel=scripts.find(s=>s.id===ED.scr);
 const help=`<div class="helpbar"><span id="helpT">${esc(ED.help||(sel?'말로 읽으면: '+readScript(sel,prog):'블록을 누르면 무슨 블록인지 알려 줘요. 끌어서 옮기고, 아래 휴지통으로 끌면 지워져요.'))}</span></div>`;
 const hs=ED.hint&&ED.hint.sprite?(ED.hint.sprite==='stage'?'무대':((prog.sprites.find(s=>s.id===ED.hint.sprite)||{}).name||'')):'';
 const hint=ED.hint?`<div class="hint"><b style="font-family:var(--fj);font-size:18px">힌트: “${esc(ED.hint.ask)}”</b><ol>${ED.hint.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol><p class="small">${hs?'‘'+esc(hs)+'’을(를) 고르고, ':''}팔레트에서 반짝이는 블록을 찾아 직접 넣어 봐요.</p><div class="row"><button class="link" data-act="hintX">힌트 닫기</button></div></div>`:'';
 const stacks=scripts.length?`<div class="stacks">${scripts.map(s=>`<div class="stack${s.id===ED.scr?' sel':''}" data-act="selScr" data-scr="${s.id}">${blockHTML(s.ev,{hat:true,scr:s.id,prog,ro,mark:mark('sc:'+s.id)})}${s.acts.map(a=>blockHTML(a,{scr:s.id,prog,ro,mark:mark('a:'+a.id)})).join('')}</div>`).join('')}</div>`
  :`<div class="empty"><b style="font-family:var(--fj);font-size:19px;color:var(--ink)">아직 블록이 없어요</b><span>노란 ‘언제’ 블록부터 놓아요. 언제 일이 일어날지 정하는 블록이에요.</span></div>`;
 return `${hint}<div class="mk2"><section class="pal" aria-label="블록 팔레트"><div class="cats">${cats}</div><div class="palL">${pal}</div><p class="palNote">${note}</p>${ED.cat==='lk'&&!ro?'<button class="btn sm" data-act="gotoSound">내 소리 만들러 가기</button>':''}</section>
  <section class="code" aria-label="블록 작업대">${sprPicker(prog,false)}${help}${stacks}</section>
  <aside class="mini"><div class="stageBox" id="stageBox"></div><button class="btn green sm" id="bPlay" data-act="playT">▶ 시작</button></aside></div>`}
function decoHTML(p,prog,ro){
 const dis=ro?'disabled':'',seg=`<div class="seg decoSeg" role="group" aria-label="꾸미기 메뉴">${DECO.map(([k,n])=>`<button data-act="deco" data-v="${k}" aria-pressed="${ED.deco===k}">${n}</button>`).join('')}</div>`;
 let c='';
 if(ED.deco==='map'){const maps=prog.maps||[];
  c=maps.length?`<div class="decoGrid">${maps.map((m,i)=>`<section class="decoBox"><h2>레벨 ${i+1}</h2><img class="mapPrev" src="${mapPrev(m,prog)}" alt="레벨 ${i+1} 맵 미리 보기">${ro?'':`<div class="row"><button class="btn sm pri" data-act="mapEdit" data-i="${i}">고치기</button></div>`}</section>`).join('')}</div>
   ${ro?'':`<div class="row">${maps.length<5?'<button class="btn sm" data-act="mapAdd">+ 레벨 추가</button>':''}<button class="link" data-act="mapDel">맵 모두 없애기</button></div>`}<p class="sub small">레벨마다 맵이 하나씩 있어요. ‘다음 레벨로’ 블록을 쓰면 다음 맵으로 넘어가고, 마지막 레벨에서 쓰면 이겨요.</p>`
   :`<section class="decoBox" style="max-width:620px"><h2>맵으로 진짜 스테이지 만들기</h2><p>땅, 벽돌, 가시, 코인, 깃발, 스프링을 칸에 칠해서 화면보다 긴 스테이지를 만들어요. 맵이 길면 화면이 주인공을 따라 움직여요.</p><p class="sub small">점프하는 게임이라면 주인공에게 ‘중력’과 ‘점프’ 블록이 있어야 해요. ‘모험 플랫폼’ 틀을 열어 보면 쉽게 알 수 있어요.</p>${ro?'':'<div><button class="btn pri" data-act="mapNew">맵 만들기 시작</button></div>'}</section>`}
 else if(ED.deco==='sound'){
  c=`<div class="decoGrid"><section class="decoBox"><h2>내 효과음</h2>${(prog.sounds||[]).map(x=>`<div class="sndRow"><button class="chip" data-act="sfxPlay" data-id="${esc(x.id)}">▶ ${esc(x.name)}</button>${ro?'':`<button class="link" data-act="sfxEdit" data-id="${esc(x.id)}">고치기</button>`}</div>`).join('')||'<p class="sub small">아직 없어요. 별 먹는 소리, 점프 소리를 직접 만들어 봐요!</p>'}${ro?'':'<button class="btn pri" data-act="sfxNew">+ 효과음 만들기</button>'}</section>
   <section class="decoBox"><h2>내 멜로디</h2>${(prog.tunes||[]).map(x=>`<div class="sndRow"><button class="chip" data-act="tunePlay" data-id="${esc(x.id)}">▶ ${esc(x.name)}</button>${ro?'':`<button class="link" data-act="tuneEdit" data-id="${esc(x.id)}">고치기</button>`}</div>`).join('')||'<p class="sub small">아직 없어요. 실로폰처럼 눌러서 노래를 만들어요!</p>'}${ro?'':'<button class="btn pri" data-act="tuneNew">+ 멜로디 만들기</button>'}</section></div>
   <p class="sub small" style="margin-top:12px">만든 소리는 ‘블록’ 탭의 ‘모습·소리’에서 소리 블록에 골라 넣어요.</p>`}
 else if(ED.deco==='info'){
  c=`<section class="decoBox form2" style="max-width:520px"><label>게임 이름<input type="text" data-pf="title" value="${esc(p.title)}" maxlength="30"></label><label>만든 사람 (별명)<input type="text" data-pf="nick" value="${esc(p.nick)}" maxlength="12" placeholder="예: 꼬마감독"></label><p class="sub small">진짜 이름, 학교, 사는 곳은 쓰지 않아요.</p><div class="row"><button class="link" data-act="delP">이 게임 지우기</button></div></section>`}
 else{
  const sp=curSprite(prog),isStage=ED.sid==='stage';
  const form=isStage?`<div class="decoCard"><span class="bigIc" style="background:${BGC[prog.stage.bg]}"></span><div class="form2"><h2>무대</h2><label>배경<select data-stf="bg" ${dis}>${BGS.map(([k,n])=>`<option value="${k}" ${prog.stage.bg===k?'selected':''}>${n}</option>`).join('')}</select></label><label class="inl"><input type="checkbox" data-stf="ground" ${prog.stage.ground?'checked':''} ${dis}> 땅 있음 (점프 게임에 필요해요)</label><label>목숨<input type="number" min="1" max="9" data-stf="lives" value="${prog.lives}" ${dis}></label><label class="inl"><input type="checkbox" data-stf="fx" ${prog.stage.fx!==false?'checked':''} ${dis}> 자동 효과 (반짝이, 점수 글자, 꽃가루)</label></div></div>`
   :`<div class="decoCard"><img src="${thumb(sp.look,sp.color)}" alt=""><div class="form2"><label>이름<input type="text" maxlength="12" data-sf="name" value="${esc(sp.name)}" ${dis}></label>
    <label>모습<select data-sf="look" ${dis}>${lookList(prog).map(([k,n])=>`<option value="${esc(k)}" ${sp.look===k?'selected':''}>${esc(n)}</option>`).join('')}</select></label>${ro?'':`<div><button class="btn sm" data-act="draw">${sp.look.startsWith('art:')?'그림 고치기':'그림판에서 직접 그리기'}</button></div>`}
    <label>색<select data-sf="color" ${dis}>${COLORS.map(([k,n])=>`<option value="${k}" ${sp.color===k?'selected':''}>${n}</option>`).join('')}</select></label>
    <label>크기<input type="range" min="16" max="180" data-sf="size" value="${sp.size}" ${dis}></label>
    <details class="more2"${ED.advOpen?' open':''}><summary>더 설정하기</summary><div class="form2" style="margin-top:8px"><label>시작 자리<select data-sf="pos" ${dis}>${POS.filter(x=>x[0]!=='self').map(([k,n])=>`<option value="${k}" ${sp.pos===k?'selected':''}>${n}</option>`).join('')}</select></label>
    <label class="inl"><input type="checkbox" data-sf="start" ${sp.start?'checked':''} ${dis}> 처음부터 화면에 나와요</label>${ro?'':'<div><button class="link" data-act="delS">이 친구 지우기</button></div>'}</div></details></div></div>`;
  c=sprPicker(prog,!ro)+form}
 return `<div class="decoV">${seg}${c}</div>`}
function aiHTML(p,prog,ro){
 const aiOff=sampleReady&&!SAMPLEFN,sugg=ED.mode==='do'?SUGG.slice(0,3):['점수 20점이면 이기게 하고 싶어','부딪히면 소리가 나게 하고 싶어','주인공이 점프하게 하고 싶어'];
 return `<div class="aiV"><div class="guide" style="padding-top:0">${mascot(ED.busy?'bob':'')}<div class="bubble">${ED.mode==='do'?'무엇을 바꿔 볼까? 말해 주면 AI 도우미가 블록을 바꿔서 보여 줄게. 받을지 말지는 네가 정해!':'직접 해 보고 싶구나! 무엇을 만들고 싶은지 말해 주면 방법만 알려 줄게.'}</div></div>
  <div class="seg" role="group" aria-label="도움 방식"><button data-act="aiMode" data-v="do" aria-pressed="${ED.mode==='do'}">AI가 해 줘</button><button data-act="aiMode" data-v="hint" aria-pressed="${ED.mode==='hint'}">힌트만 줘</button></div>
  <textarea id="aiIn" data-ai="1" rows="3" placeholder="${ED.mode==='do'?'예: 별을 먹으면 반짝이게 해 줘':'예: 점수 20점이면 이기게 하고 싶어'}" aria-label="AI 도우미에게 할 말">${esc(ED.ask)}</textarea>
  <div class="chips">${sugg.map(s=>`<button class="chip" data-act="aiChip" data-v="${esc(s)}">${esc(s)}</button>`).join('')}</div>
  <label class="guard"><input type="checkbox" data-ch="guardian" ${S.guardian?'checked':''}><span>보호자와 함께 있어요. AI 도우미는 보호자의 Claude 계정으로 일해요.</span></label>
  ${ED.busy?`<div class="busyA">${mascot('bob')}<p id="aiProg">AI 도우미가 블록을 살펴보고 있어요…</p><button class="btn sm" data-act="aiStop">멈추기</button></div>`:`<div class="row"><button class="btn pri big" data-act="aiSend" ${ro||aiOff?'disabled':''}>${ED.mode==='do'?'AI 도우미에게 부탁하기':'힌트 받기'}</button></div>`}
  ${aiOff?'<p class="tip">지금은 AI 도우미를 부를 수 없어요. 블록은 언제든 직접 놓을 수 있어요!</p>':''}
  <details class="hist"><summary>세이브 포인트 ${p.vers.length}개 · 예전으로 돌아가기</summary><div class="chips" style="margin-top:8px">${p.vers.length?p.vers.map(v=>`<button class="vchip" data-act="verLoad" data-id="${esc(v.id)}" title="${esc(v.note)}"><i class="${v.who}">${v.who==='ai'?'AI':'나'}</i>${esc(v.date.slice(5))} ${esc(v.note.slice(0,14))}</button>`).join(''):'<span class="sub small">AI 제안을 받으면 그 전 상태가 자동으로 저장돼요.</span>'}</div><div class="row" style="margin-top:8px"><button class="btn sm" data-act="verSave" ${ro?'disabled':''}>지금 상태 저장</button></div></details></div>`}
V.make=()=>{
 ensureED();const p=P(),prog=shown(),ro=!!ED.prop;VE.setArt(prog.art);
 if(ED.sid!=='stage'&&!curSprite(prog))ED.sid='stage';
 if(ro&&ED.view!=='blk'&&ED.view!=='play')ED.view='blk';
 const v=ED.view;
 const body=v==='play'?playHTML(p):v==='blk'?blkHTML(p,prog,ro):v==='deco'?decoHTML(p,prog,ro):aiHTML(p,prog,ro);
 return `<div class="mkTop"><h1 class="mkTitle">${esc(p.title)}</h1>${v==='blk'||v==='deco'?`<button class="btn sm" data-act="undo" ${ED.undo.length&&!ro?'':'disabled'}>되돌리기</button>`:''}</div>
 <nav class="modes" aria-label="만들기 메뉴">${MODES.map(([k,n])=>`<button data-act="mode" data-v="${k}" aria-pressed="${v===k}" ${ro&&(k==='deco'||k==='ai')?'disabled':''}>${n}</button>`).join('')}</nav>
 ${propHTML()}${body}`};
V.book=()=>`<section style="padding-top:20px"><h1>도움말과 블록 사전</h1><p class="sub" style="margin-top:6px">게임은 블록 묶음으로 만들어요. 노란 이벤트 블록이 “언제”, 그 아래 블록들이 “무엇을” 할지 정해요.</p>
 <h2 style="margin-top:22px">감독 수칙 다섯 가지</h2>
 <div class="rules"><div class="rule"><b>내가 정해요</b><span>무슨 게임을 만들지, AI 제안을 받을지는 감독인 내가 정해요.</span></div><div class="rule"><b>블록을 읽어요</b><span>AI가 놓은 블록도 내가 읽을 수 있어요. ‘말로 읽기’를 눌러 봐요.</span></div><div class="rule"><b>하나씩 부탁해요</b><span>한 번에 하나씩 부탁하면 바뀐 블록을 확인하기 쉬워요.</span></div><div class="rule"><b>직접 해 봐요</b><span>제안을 받기 전에 ‘미리 해 보기’로 꼭 해 봐요.</span></div><div class="rule"><b>힌트로 도전해요</b><span>‘힌트만 줘’를 쓰면 AI가 대신 하지 않고 방법만 알려 줘요.</span></div><div class="rule"><b>내 캐릭터를 그려요</b><span>친구를 고르고 ‘직접 그리기’를 누르면 그림판이 열려요. 내가 그린 친구가 게임에 나와요.</span></div></div>
 ${CATS.map(([k,n,c])=>`<h2 class="catH" style="--cc:${c}"><i></i>${n} 블록</h2><div class="dict">${Object.keys(BL).filter(t=>BL[t].c===k).map(t=>`<div>${dictBlock(t)}<p>${esc(BL[t].h)}${BL[t].st?' 무대에도 놓을 수 있어요.':''}</p></div>`).join('')}</div>`).join('')}
 <div class="brandBand">${mascot()}<div><h2>꿈블록과 꾸미</h2><p>꿈블록은 꿈꾸던 게임을 블록으로 쌓아 만드는 곳이에요. 블록 친구 꾸미가 옆에서 도와주고, AI 도우미가 블록을 제안하면 감독인 내가 확인하고 골라요.</p><div class="sw6">${CATS.map(([k,n,c])=>`<span style="--c:${c}"><i></i>${n}</span>`).join('')}</div></div></div>
 <div class="two"><section><h2>블록 묶음 읽는 법</h2><p>예를 들어 이런 묶음은 “별에 닿으면 점수 1만큼 바꾸고, 띠링 소리 내고, 사라지기”라고 읽어요.</p><div style="max-width:360px;margin-top:12px">${dictBlock('touch')}${dictBlock('score')}${dictBlock('sound')}${dictBlock('hide')}</div></section>
 <section class="parent"><h2>내 게임 보관하기</h2><p>게임을 다른 컴퓨터로 옮기거나 보관하고 싶을 때 써요.</p><div class="row"><button class="btn sm" data-act="exp">백업 파일로 저장</button><button class="btn sm" data-act="imp">백업 파일 불러오기</button></div><h2 style="margin-top:12px">보호자님께</h2><ul>
  <li>AI 도우미는 지금 로그인한 Claude 계정의 사용량으로 동작해요. 처음 부를 때 계정 주인에게 허락을 묻는 창이 떠요.</li>
  <li>대부분의 AI 서비스는 어린이 혼자 가입하거나 쓰는 것을 허용하지 않아요. 아이가 AI 도우미를 쓸 때는 곁에서 함께해 주세요.</li>
  <li>AI는 실행 코드를 만들지 않고, 이 공방의 블록 데이터만 만들어요. 들어온 블록은 정해진 목록과 범위로 다시 검사한 뒤 화면에 놓이고, 게임은 페이지에 내장된 엔진이 실행해요.</li>
  <li>AI가 바꾼 블록은 아이가 확인하고 ‘받기’를 눌러야만 게임에 들어가요. 받기 전 상태는 세이브 포인트로 남아요.</li>
  <li>AI에게는 매번 무섭거나 폭력적인 내용, 다른 회사 캐릭터를 넣지 말라고 함께 요청해요. 말풍선 글은 30자로 제한돼요.</li>
  <li>아이의 게임은 이 계정의 비공개 공간에 저장되고, 페이지를 공유해도 다른 사람에게 보이지 않아요. ‘게임 파일로 저장’한 .html 파일은 인터넷 없이 열려요.</li></ul></section></div></section>`;

/* ---------- render ---------- */
function render(){
 const v=view();
 $('#tabs').innerHTML=[['home','내 게임'],['make','만들기'],['book','도움말']].map(([k,n])=>`<a href="#${k}" ${k===v||(v==='new'&&k==='home')?'aria-current="page"':''}>${n}</a>`).join('');
 if(v!=='make'&&ENG.state==='play')ENG.stop();
 $('#view').innerHTML=V[v]();
 if(v==='make')mountStage();
 $('#foot').textContent=(mode==='cloud'?'게임은 이 계정의 비공개 공간에 자동 저장돼요.':'지금은 이 브라우저에만 저장돼요. 도움말의 ‘백업 파일로 저장’으로 보관해 두세요.')+' AI는 코드가 아닌 블록만 만들고, 게임은 페이지 안에서 실행돼요.';
 status();
}
function renderMake(){if(view()!=='make')return;const sy=window.scrollY;const pa=$('.pal')?.scrollTop||0;$('#view').innerHTML=V.make();mountStage();const pl=$('.pal');if(pl)pl.scrollTop=pa;window.scrollTo(0,sy)}
function mountStage(){const box=$('#stageBox');if(box){box.appendChild(CANVAS);refreshStage()}}

/* ---------- AI ---------- */
const AERR={not_granted:'AI 도우미를 쓰는 걸 허락받지 못했어요. 보호자에게 물어봐요.',sampling_disabled:'이 계정에서는 AI 도우미를 쓸 수 없어요.',rate_limited:'AI 도우미가 조금 쉬어야 한대요. 잠시 뒤에 다시 해 봐요.',refused:'AI 도우미가 이 부탁은 들어줄 수 없대요. 다른 말로 바꿔 볼까요?',session_expired:'보호자가 다시 로그인해야 해요.',invalid_json:'AI 도우미의 답이 블록으로 바뀌지 않았어요. 한 번 더 해 볼까요?',bad:'AI 도우미의 답이 블록으로 바뀌지 않았어요. 한 번 더 해 볼까요?'};
const onProg=id=>({text})=>{const n=(text.match(/"t"\s*:/g)||[]).length;const el=$(id);if(el)el.textContent=n?'블록 '+n+'개째 놓는 중…':'블록을 살펴보고 있어요…'};
async function aiSend(){
 const t=ED.ask.trim(),p=P();
 if(!t){toast('AI 도우미에게 할 말을 적어 주세요');$('#aiIn')?.focus();return}
 if(!SAMPLEFN){toast('지금은 AI 도우미를 부를 수 없어요');return}
 if(!(await needGuardian()))return;
 ED.busy=true;ED.ctl=new AbortController();renderMake();
 const pid=p.id,base=JSON.stringify(p.prog);
 try{
  if(ED.mode==='hint'){
   const r=await SAMPLEFN.json(hintPrompt(p.prog,t),{signal:ED.ctl.signal,cache:false});
   const steps=(Array.isArray(r&&r.steps)?r.steps:[]).map(str).filter(Boolean).slice(0,4).map(s=>s.slice(0,140));
   if(!steps.length)throw {code:'bad'};
   const blocks=new Set((Array.isArray(r.blocks)?r.blocks:[]).filter(x=>BL[x]).slice(0,6));
   ED.hint={ask:t,steps,blocks,sprite:str(r.sprite)};if(blocks.size)ED.cat=pcat(BL[[...blocks][0]].c);ED.view='blk';
   toast('힌트가 왔어요! 반짝이는 블록을 찾아봐요.');
  }else{
   const r=await SAMPLEFN.json(doPrompt(p.prog,t),{signal:ED.ctl.signal,cache:false,onText:onProg('#aiProg')});
   const raw=r&&r.program;if(!raw||typeof raw!=='object')throw {code:'bad'};const cur=p.prog;raw.art=cur.art;
   const sIds=new Set((cur.sounds||[]).map(x=>x.id)),tIds=new Set((cur.tunes||[]).map(x=>x.id));
   raw.sounds=(cur.sounds||[]).concat((Array.isArray(raw.sounds)?raw.sounds:[]).filter(x=>x&&!sIds.has(x.id)));if(!Array.isArray(raw.maps))raw.maps=cur.maps;raw.tunes=(cur.tunes||[]).concat((Array.isArray(raw.tunes)?raw.tunes:[]).filter(x=>x&&!tIds.has(x.id)));
   const np=normProg(raw);if(!np)throw {code:'bad'};
   if(P().id!==pid||JSON.stringify(P().prog)!==base){toast('그사이 블록이 바뀌어서 제안을 버렸어요. 다시 부탁해 주세요.')}
   else{const d=diff(p.prog,np);if(!d.total)toast('AI 도우미가 바꾼 게 없대요. 다르게 말해 볼까요?');else{ED.view='blk';ED.prop={prog:np,explain:str(r.explain).slice(0,300),ask:t,diff:d};if(ENG.state==='play')ENG.stop();toast('AI 도우미의 제안이 왔어요. 반짝이는 블록을 확인해 봐요.')}}
  }
 }catch(e){const c=e&&e.code;if(c==='not_granted'||c==='sampling_disabled')SAMPLEFN=null;toast(c==='cancelled'?'멈췄어요':(AERR[c]||'연결이 끊겼어요. 다시 해 볼까요?'))}
 ED.busy=false;ED.ctl=null;renderMake();
}
async function wizGen(){
 const desc=W.desc.trim();if(!desc){toast('어떤 게임인지 말해 주세요');$('#wDesc')?.focus();return}
 if(!SAMPLEFN){toast('지금은 AI 도우미를 부를 수 없어요');return}
 if(!(await needGuardian()))return;
 W.busy=true;ED.ctl=new AbortController();render();
 try{const r=await SAMPLEFN.json(genPrompt(desc,{hero:lookName(W.hero),color:lab(COLORS,W.color),bg:lab(BGS,W.bg)}),{signal:ED.ctl.signal,cache:false,onText:onProg('#wProg')});
  const np=normProg(r&&r.program);if(!np)throw {code:'bad'};
  const p=newProject(np,W.title.trim()||desc.slice(0,20),W.nick.trim(),'ai');p.vers.push({id:uid(),date:today(),who:'ai',note:'AI가 처음 만든 게임',prog:clone(np)});
  S.projects.unshift(p);S.cur=p.id;S.introDone=true;touchP(p);W.busy=false;W.desc='';
  location.hash='make';setTimeout(()=>ask({title:'AI 도우미가 게임을 만들었어요!',msg:(str(r.explain).slice(0,300)||'블록으로 게임을 만들었어요.')+'\n\n블록 '+countBlocks(np)+'개로 만들었어요. 무대와 친구 탭을 눌러 블록을 하나씩 읽어 보고, ▶ 시작으로 해 봐요.',ok:'좋아요',no:''}),200);
 }catch(e){W.busy=false;render();const c=e&&e.code;if(c==='not_granted'||c==='sampling_disabled'){SAMPLEFN=null;render()}toast(c==='cancelled'?'멈췄어요':(AERR[c]||'연결이 끊겼어요. 다시 해 볼까요?'))}
 ED.ctl=null;
}
function addVer(p,who,note){p.vers.push({id:uid(),date:today(),who,note:note.slice(0,60),prog:clone(p.prog)});if(p.vers.length>8)p.vers.shift()}
function exportHTML(p){
 const eng=$('#engineSrc').textContent;
 const data=JSON.stringify({prog:p.prog,title:p.title}).replace(/</g,'\\u003c');
 return '<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(p.title)+'</title><style>html,body{margin:0;min-height:100%;background:#2e2a6b;color:#fff;font-family:sans-serif}body{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:12px;box-sizing:border-box;min-height:100vh}canvas{width:min(96vw,calc((100vh - 140px)*4/3));aspect-ratio:4/3;border-radius:14px;touch-action:none;display:block}#k{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}#k button{font-size:20px;min-width:64px;min-height:54px;border-radius:14px;border:0;background:#ffd23f;color:#1d1b2f;touch-action:none;font-weight:bold}p{margin:0;opacity:.75;font-size:14px}</style></head><body><canvas id="c"></canvas><div id="k"></div><p>'+esc(p.title)+(p.nick?' · 만든 사람 '+esc(p.nick):'')+' · 꿈블록에서 블록으로 만든 게임</p><script>'+eng+'<\/script><script>var D='+data+';var e=new VSEngine(document.getElementById("c"));e.setProg(D.prog,D.title);VSEngine.bindKeys(e);document.addEventListener("visibilitychange",function(){if(document.hidden)e.pause()});VSEngine.touchPad(e,document.getElementById("k"),D.prog);<\/script></body></html>';
}

/* ---------- drawing ---------- */
const N=32,PXC=VE.PXC,PXRGB=PXC.map(h=>h?[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]:null);
const PXN=['','검정','하양','빨강','주황','노랑','초록','파랑','보라','분홍','갈색','회색','살구','황토','진초록','남색'];
const DR={px:null,tool:'pen',col:1,size:1,undo:[],redo:[],sid:null,artId:null,isNew:false,down:false,last:null,base:{look:'cat',color:'#ff9f1c'}};
const drC=$('#drC'),drX=drC.getContext('2d'),drP=$('#drP'),drPX=drP.getContext('2d');
$('#drPal').innerHTML=PXC.slice(1).map((c,i)=>`<button data-dr="col" data-v="${i+1}" style="background:${c}" aria-label="${PXN[i+1]}" title="${PXN[i+1]}" aria-pressed="${i===0}"></button>`).join('');
const drBlank=()=>new Array(N*N).fill(0);
const drMirror=()=>$('#drMirror').checked;
function lookToPx(look,color){
 try{const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');x.translate(N/2,N/2);VE.drawLook(x,look,color,N-2);
  const d=x.getImageData(0,0,N,N).data,out=drBlank();
  for(let i=0;i<N*N;i++){if(d[i*4+3]<110)continue;let best=1,bd=1e9;for(let k=1;k<PXRGB.length;k++){const q=PXRGB[k],dd=(q[0]-d[i*4])**2+(q[1]-d[i*4+1])**2+(q[2]-d[i*4+2])**2;if(dd<bd){bd=dd;best=k}}out[i]=best}
  return out}catch(e){return drBlank()}}
function drOpen(o){
 const prog=P().prog;VE.setArt(prog.art);DR.sid=o.sid||null;DR.isNew=!!o.isNew;DR.undo=[];DR.redo=[];DR.down=false;
 const sp=DR.sid&&prog.sprites.find(s=>s.id===DR.sid);
 const art=sp&&sp.look.startsWith('art:')?prog.art.find(a=>'art:'+a.id===sp.look):null;
 DR.artId=art?art.id:null;DR.base=sp?{look:sp.look,color:sp.color}:{look:'cat',color:'#ff9f1c'};
 DR.px=art?art.px.split('').map(c=>parseInt(c,16)):sp?lookToPx(sp.look,sp.color):drBlank();
 $('#drName').value=art?art.name:sp?(sp.name+' 그림').slice(0,12):'내 친구';
 drSync();drRender();try{$('#drawDlg').showModal()}catch(e){}
}
function drSync(){document.querySelectorAll('#drawDlg [data-dr]').forEach(b=>{const k=b.dataset.dr;if(k==='tool')b.setAttribute('aria-pressed',String(b.dataset.v===DR.tool));if(k==='size')b.setAttribute('aria-pressed',String(+b.dataset.v===DR.size));if(k==='col')b.setAttribute('aria-pressed',String(+b.dataset.v===DR.col))})}
function drRender(){
 if(!drX)return;const s=512/N;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const v=DR.px[y*N+x];drX.fillStyle=v?PXC[v]:((x+y)%2?'#f1f0f6':'#ffffff');drX.fillRect(x*s,y*s,s,s)}
 drX.strokeStyle='rgba(29,27,47,.09)';drX.lineWidth=1;drX.beginPath();for(let i=1;i<N;i++){drX.moveTo(i*s+.5,0);drX.lineTo(i*s+.5,512);drX.moveTo(0,i*s+.5);drX.lineTo(512,i*s+.5)}drX.stroke();
 if(drMirror()){drX.save();drX.strokeStyle='rgba(255,90,78,.7)';drX.lineWidth=3;drX.setLineDash([10,8]);drX.beginPath();drX.moveTo(256,0);drX.lineTo(256,512);drX.stroke();drX.restore()}
 if(drPX){drPX.clearRect(0,0,96,96);for(let i=0;i<N*N;i++){const v=DR.px[i];if(v){drPX.fillStyle=PXC[v];drPX.fillRect((i%N)*3,((i/N)|0)*3,3,3)}}}
}
function drSet(x,y,v){if(x>=0&&y>=0&&x<N&&y<N)DR.px[y*N+x]=v}
function drDot(x,y){const v=DR.tool==='erase'?0:DR.col,o=DR.size>1?-1:0;for(let dy=0;dy<DR.size;dy++)for(let dx=0;dx<DR.size;dx++){drSet(x+dx+o,y+dy+o,v);if(drMirror())drSet(N-1-(x+dx+o),y+dy+o,v)}}
function drLine(a,b){let [x0,y0]=a;const [x1,y1]=b,dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let er=dx+dy;for(let i=0;i<200;i++){drDot(x0,y0);if(x0===x1&&y0===y1)break;const e2=2*er;if(e2>=dy){er+=dy;x0+=sx}if(e2<=dx){er+=dx;y0+=sy}}}
function drFill(x,y){if(x<0||y<0||x>=N||y>=N)return;const v=DR.col,t=DR.px[y*N+x];if(t===v)return;const st=[[x,y]];while(st.length){const [cx,cy]=st.pop();if(cx<0||cy<0||cx>=N||cy>=N||DR.px[cy*N+cx]!==t)continue;DR.px[cy*N+cx]=v;st.push([cx+1,cy],[cx-1,cy],[cx,cy+1],[cx,cy-1])}}
function drCell(e){const r=drC.getBoundingClientRect();return[clamp(Math.floor((e.clientX-r.left)/(r.width||1)*N),0,N-1),clamp(Math.floor((e.clientY-r.top)/(r.height||1)*N),0,N-1)]}
function drSnap(){DR.undo.push(DR.px.slice());if(DR.undo.length>50)DR.undo.shift();DR.redo=[]}
function recenter(px){let a=N,b=N,c=-1,d=-1;for(let i=0;i<N*N;i++)if(px[i]){const x=i%N,y=(i/N)|0;a=Math.min(a,x);c=Math.max(c,x);b=Math.min(b,y);d=Math.max(d,y)}
 if(c<0)return null;const ox=Math.floor((N-(c-a+1))/2)-a,oy=Math.floor((N-(d-b+1))/2)-b,out=drBlank();for(let i=0;i<N*N;i++)if(px[i]){const x=i%N+ox,y=((i/N)|0)+oy;out[y*N+x]=px[i]}return out}
drC.addEventListener('pointerdown',e=>{e.preventDefault();const [x,y]=drCell(e);drSnap();
 if(DR.tool==='fill'){drFill(x,y);if(drMirror())drFill(N-1-x,y);drRender();return}
 DR.down=true;DR.last=[x,y];drDot(x,y);drRender();try{drC.setPointerCapture(e.pointerId)}catch(_){}});
drC.addEventListener('pointermove',e=>{if(!DR.down)return;const c=drCell(e);drLine(DR.last,c);DR.last=c;drRender()});
['pointerup','pointercancel'].forEach(t=>drC.addEventListener(t,()=>{DR.down=false}));
$('#drMirror').addEventListener('change',drRender);
$('#drawDlg').addEventListener('click',e=>{const b=e.target.closest('[data-dr]');if(!b)return;const k=b.dataset.dr;
 if(k==='tool')DR.tool=b.dataset.v;else if(k==='size')DR.size=+b.dataset.v;else if(k==='col'){DR.col=+b.dataset.v;if(DR.tool==='erase')DR.tool='pen'}
 else if(k==='undo'){if(DR.undo.length){DR.redo.push(DR.px);DR.px=DR.undo.pop()}}
 else if(k==='redo'){if(DR.redo.length){DR.undo.push(DR.px);DR.px=DR.redo.pop()}}
 else if(k==='flip'){drSnap();const o=drBlank();for(let i=0;i<N*N;i++){const x=i%N,y=(i/N)|0;o[y*N+(N-1-x)]=DR.px[i]}DR.px=o}
 else if(k==='clear'){drSnap();DR.px=drBlank()}
 else if(k==='fromLook'){drSnap();DR.px=lookToPx(DR.base.look,DR.base.color)}
 drSync();drRender()});
$('#drNo').addEventListener('click',()=>$('#drawDlg').close());
$('#drOk').addEventListener('click',()=>{
 const c=recenter(DR.px);if(!c){toast('아직 아무것도 안 그렸어요');return}
 const pxs=c.map(v=>v.toString(16)).join(''),name=$('#drName').value.trim().slice(0,12)||'내 그림',prog=P().prog;
 if(!DR.artId&&(prog.art||[]).length>=12){toast('그림은 게임마다 12개까지 그릴 수 있어요');return}
 $('#drawDlg').close();const isNew=DR.isNew;
 edit(pr=>{pr.art=pr.art||[];let id=DR.artId;const a=id&&pr.art.find(x=>x.id===id);
  if(a){a.px=pxs;a.name=name}else{id='d'+uid().replace(/[^a-z0-9]/g,'');pr.art.push({id,name,px:pxs})}
  const look='art:'+id;
  if(isNew){const nid='c'+uid();pr.sprites.push({id:nid,name,look,color:'#ff9f1c',size:64,pos:'center',start:true,scripts:[]});ED.sid=nid;ED.scr=null;ED.cat='ev';ED.view='deco';ED.deco='friend'}
  else{const sp=pr.sprites.find(s=>s.id===DR.sid);if(sp)sp.look=look}},'tweak');
 toast(isNew?'내가 그린 친구가 들어왔어요! 이벤트 블록으로 할 일을 정해 줘요.':'내 그림으로 바뀌었어요!')});

/* ---------- sound workshop ---------- */
const SF={id:null,w:'triangle',f0:600,f1:900,len:.2,rep:1};
const toS=f=>Math.round(Math.log(f/80)/Math.log(25)*100),fromS=v=>Math.round(80*Math.pow(25,v/100));
$('#sfPre').innerHTML=SOUNDS.map(([k,n])=>`<button class="chip" data-pre="${k}">${n}</button>`).join('');
$('#sfW').innerHTML=WAVES.map(([k,n])=>`<button data-w="${k}">${n}</button>`).join('');
function sfSync(){$('#sfF0').value=toS(SF.f0);$('#sfF1').value=toS(SF.f1);$('#sfLen').value=Math.round(SF.len*100);
 document.querySelectorAll('#sfW button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.w===SF.w)));document.querySelectorAll('#sfR button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.r===SF.rep)));
 const y=f=>92-toS(f)*.84;let d='';for(let r=0;r<SF.rep;r++){const x0=8+r*284/SF.rep,x1=8+(r+1)*284/SF.rep-6;d+=`M${x0.toFixed(1)},${y(SF.f0).toFixed(1)} L${x1.toFixed(1)},${y(SF.f1).toFixed(1)} `}
 const col={sine:'#3fa7ff',triangle:'#2fbf71',square:'#ff9f1c',sawtooth:'#ff5a4e',noise:'#8e6cff'}[SF.w];
 $('#sfSvg').innerHTML=`<path d="${d}" stroke="${col}" stroke-width="6" fill="none" stroke-linecap="round" ${SF.w==='noise'?'stroke-dasharray="2 7"':''}/>`}
const sfPlay=()=>VE.sfx(VE.ctx(),SF);
function sfOpen(id){const prog=P().prog,x=id&&(prog.sounds||[]).find(q=>q.id===id);
 Object.assign(SF,x?{id:x.id,w:x.w,f0:x.f0,f1:x.f1,len:x.len,rep:x.rep}:Object.assign({id:null},VE.SFX.pop));
 $('#sfName').value=x?x.name:'내 소리 '+((prog.sounds||[]).length+1);sfSync();try{$('#sfxDlg').showModal()}catch(e){}}
$('#sfxDlg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.pre){Object.assign(SF,VE.SFX[b.dataset.pre]);const nm=$('#sfName');if(/^내 소리/.test(nm.value))nm.value=lab(SOUNDS,b.dataset.pre)+' 비슷한 소리';sfSync();sfPlay()}
 else if(b.dataset.w){SF.w=b.dataset.w;sfSync();sfPlay()}
 else if(b.dataset.r){SF.rep=+b.dataset.r;sfSync();sfPlay()}});
['sfF0','sfF1','sfLen'].forEach(id=>{const el=$('#'+id);el.addEventListener('input',()=>{SF.f0=fromS(+$('#sfF0').value);SF.f1=fromS(+$('#sfF1').value);SF.len=+$('#sfLen').value/100;sfSync()});el.addEventListener('change',sfPlay)});
$('#sfPlay').addEventListener('click',sfPlay);
$('#sfRand').addEventListener('click',()=>{const r=(a,b)=>a+Math.random()*(b-a);Object.assign(SF,{w:WAVES[Math.floor(Math.random()*5)][0],f0:fromS(r(15,95)),f1:fromS(r(5,100)),len:Math.round(r(.06,.7)*100)/100,rep:Math.random()<.3?Math.ceil(r(1,4)):1});sfSync();sfPlay()});
$('#sfNo').addEventListener('click',()=>$('#sfxDlg').close());
$('#sfOk').addEventListener('click',()=>{const prog=P().prog,name=$('#sfName').value.trim().slice(0,10)||'내 소리';
 if(!SF.id&&(prog.sounds||[]).length>=20){toast('효과음은 게임마다 20개까지 만들 수 있어요');return}
 $('#sfxDlg').close();const isNew=!SF.id;
 edit(pr=>{pr.sounds=pr.sounds||[];const data={w:SF.w,f0:SF.f0,f1:SF.f1,len:SF.len,rep:SF.rep,name};const x=SF.id&&pr.sounds.find(q=>q.id===SF.id);if(x)Object.assign(x,data);else pr.sounds.push(Object.assign({id:'s'+uid().replace(/[^a-z0-9]/g,'')},data));ED.view='deco';ED.deco='sound'},'tweak');
 toast(isNew?'‘'+name+'’이(가) 생겼어요! ‘소리 내기’ 블록에서 골라요.':'효과음을 고쳤어요')});
const TU={id:null,notes:new Array(16).fill(-1),tempo:2,w:'triangle',timer:0,step:0};
const TPRE={twinkle:[0,0,4,4,5,5,4,-1,3,3,2,2,1,1,0,-1],march:[0,2,4,4,4,-1,5,4,3,3,3,-1,2,1,0,-1],adventure:[4,-1,4,5,7,-1,5,4,2,-1,2,3,4,-1,-1,-1],clear:new Array(16).fill(-1)};
const TPN={twinkle:'반짝반짝 작은 별',march:'신나는 행진',adventure:'모험의 시작'};
$('#tuWave').innerHTML=TWAVES.map(([k,n])=>`<button data-w="${k}">${n}</button>`).join('');
function tuGrid(){let h='';for(let r=7;r>=0;r--){h+=`<span class="tl" style="--nc:${NOTEC[r]}">${NOTEN[r]}</span>`;for(let c=0;c<16;c++)h+=`<button class="tc${c%4===0?' bt':''}" data-c="${c}" data-r="${r}" style="--nc:${NOTEC[r]}" aria-label="${c+1}번째 박자 ${NOTEN[r]}" aria-pressed="${TU.notes[c]===r}"></button>`}$('#tuneGrid').innerHTML=h;
 document.querySelectorAll('#tuTempo button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.t===TU.tempo)));document.querySelectorAll('#tuWave button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.w===TU.w)))}
function tuStop(){clearInterval(TU.timer);TU.timer=0;document.querySelectorAll('#tuneGrid .ph').forEach(n=>n.classList.remove('ph'))}
function tuPlay(notes,tempo,w,loopOnce){tuStop();const ac=VE.ctx();if(!ac)return;TU.step=0;const sd=VE.TEMPO[tempo-1]||.27,inDlg=$('#tuneDlg').open;
 const tick=()=>{const c=TU.step%16;if(inDlg){document.querySelectorAll('#tuneGrid .ph').forEach(n=>n.classList.remove('ph'));document.querySelectorAll(`#tuneGrid [data-c="${c}"]`).forEach(n=>n.classList.add('ph'))}
  if(notes[c]>=0)VE.playNote(ac,notes[c],ac.currentTime+.01,sd*.9,w,.12);TU.step++;if(loopOnce&&TU.step>=16)tuStop()};
 tick();TU.timer=setInterval(tick,sd*1000)}
function tuOpen(id){const prog=P().prog,x=id&&(prog.tunes||[]).find(q=>q.id===id);
 TU.id=x?x.id:null;TU.notes=x?x.notes.slice():TPRE.clear.slice();TU.tempo=x?x.tempo:2;TU.w=x?x.w:'triangle';
 $('#tuName').value=x?x.name:'내 멜로디 '+((prog.tunes||[]).length+1);tuGrid();try{$('#tuneDlg').showModal()}catch(e){}}
$('#tuneDlg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.c){const c=+b.dataset.c,r=+b.dataset.r;TU.notes[c]=TU.notes[c]===r?-1:r;if(TU.notes[c]>=0){const ac=VE.ctx();VE.playNote(ac,r,ac.currentTime+.01,.3,TU.w,.12)}document.querySelectorAll(`#tuneGrid [data-c="${c}"]`).forEach(n=>n.setAttribute('aria-pressed',String(+n.dataset.r===TU.notes[c])))}
 else if(b.dataset.t){TU.tempo=+b.dataset.t;tuGrid();if(TU.timer)tuPlay(TU.notes,TU.tempo,TU.w)}
 else if(b.dataset.w){TU.w=b.dataset.w;tuGrid()}
 else if(b.dataset.tp){TU.notes=TPRE[b.dataset.tp].slice();if(TPN[b.dataset.tp]&&/^내 멜로디/.test($('#tuName').value))$('#tuName').value=TPN[b.dataset.tp];tuGrid()}});
$('#tuPlay').addEventListener('click',()=>tuPlay(TU.notes,TU.tempo,TU.w));
$('#tuStop').addEventListener('click',tuStop);
$('#tuneDlg').addEventListener('close',tuStop);
$('#tuNo').addEventListener('click',()=>$('#tuneDlg').close());
$('#tuOk').addEventListener('click',()=>{const prog=P().prog,name=$('#tuName').value.trim().slice(0,12)||'내 멜로디';
 if(!TU.notes.some(n=>n>=0)){toast('칸을 눌러 음을 하나 이상 넣어 주세요');return}
 if(!TU.id&&(prog.tunes||[]).length>=10){toast('멜로디는 게임마다 10개까지 만들 수 있어요');return}
 $('#tuneDlg').close();const isNew=!TU.id;
 edit(pr=>{pr.tunes=pr.tunes||[];const data={name,notes:TU.notes.slice(),tempo:TU.tempo,w:TU.w};const x=TU.id&&pr.tunes.find(q=>q.id===TU.id);if(x)Object.assign(x,data);else pr.tunes.push(Object.assign({id:'t'+uid().replace(/[^a-z0-9]/g,'')},data));
  if(isNew)[pr.stage.scripts].concat(pr.sprites.map(s=>s.scripts)).forEach(arr=>arr.forEach(sc=>sc.acts.forEach(a=>{if('tune' in a&&!a.tune)a.tune=pr.tunes[pr.tunes.length-1].id})));ED.view='deco';ED.deco='sound'},'tweak');
 toast(isNew?'‘'+name+'’이(가) 생겼어요! ‘배경 음악 틀기’나 ‘다음 음 연주하기’ 블록에서 골라요.':'멜로디를 고쳤어요')});

/* ---------- map editor ---------- */
const MPC={'.':'#ffffff00',g:'#4caf50',b:'#d0643a',s:'#9aa0ad',c:'#ffd23f',f:'#ff5a4e',j:'#8d8aa6'};
function mapPrev(m,prog){try{const c=document.createElement('canvas'),k=8;c.width=m.w*k;c.height=9*k;const x=c.getContext('2d');x.fillStyle=BGC[prog.stage.bg]||'#8fd3ff';x.fillRect(0,0,c.width,c.height);for(let i=0;i<m.w*9;i++){const ch=m.t[i];if(ch!=='.'){x.fillStyle=MPC[ch];x.fillRect((i%m.w)*k,((i/m.w)|0)*k,k,k)}}(m.places||[]).forEach(q=>{x.fillStyle='#fff';x.beginPath();x.arc(q.cx*k+k/2,q.cy*k+k/2,k*.45,0,7);x.fill()});return c.toDataURL()}catch(e){return ''}}
const MPT=[['.','지우개'],['g','땅'],['b','벽돌'],['s','가시'],['c','코인'],['f','깃발'],['j','스프링'],['P','친구 놓기']];
const MP={i:0,w:24,t:[],places:[],tool:'g',sid:'',undo:[],down:false,last:-1};
const mpC=$('#mpC'),mpX=mpC.getContext('2d'),CS=30;
function mpIcon(k){try{const c=document.createElement('canvas');c.width=c.height=40;const x=c.getContext('2d');if(k==='.'){x.strokeStyle='#ff5a4e';x.lineWidth=4;x.beginPath();x.moveTo(8,8);x.lineTo(32,32);x.moveTo(32,8);x.lineTo(8,32);x.stroke()}else if(k==='P'){x.translate(20,20);VE.drawLook(x,'slime','#8e6cff',32)}else if(k==='f'){x.scale(.5,.5);x.translate(10,60);VE.tileDraw(x,'f',0,0,0)}else VE.tileDraw(x,k,0,0,0);return c.toDataURL()}catch(e){return ''}}
function mpTools(){$('#mpTools').innerHTML=MPT.map(([k,n])=>`<button data-mt="${k}" aria-pressed="${MP.tool===k}"><img src="${mpIcon(k)}" alt="">${n}</button>`).join('');$('#mpPlaceRow').hidden=MP.tool!=='P'}
function mpDraw(){const w=MP.w;mpC.width=w*CS;mpC.height=9*CS;const x=mpX;if(!x)return;const prog=P().prog;
 x.fillStyle=BGC[prog.stage.bg]||'#8fd3ff';x.fillRect(0,0,mpC.width,mpC.height);
 x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=1;x.beginPath();for(let c=1;c<w;c++){x.moveTo(c*CS+.5,0);x.lineTo(c*CS+.5,9*CS)}for(let r=1;r<9;r++){x.moveTo(0,r*CS+.5);x.lineTo(w*CS,r*CS+.5)}x.stroke();
 x.save();x.scale(CS/40,CS/40);for(let i=0;i<w*9;i++){const ch=MP.t[i];if(ch!=='.')VE.tileDraw(x,ch,(i%w)*40,((i/w)|0)*40,0)}x.restore();
 VE.setArt(prog.art);MP.places.forEach(q=>{const sp=prog.sprites.find(s=>s.id===q.sid);if(!sp)return;x.save();x.translate(q.cx*CS+CS/2,q.cy*CS+CS/2);VE.drawLook(x,sp.look,sp.color,CS*.9);x.restore()});
 x.strokeStyle='rgba(255,255,255,.9)';x.setLineDash([6,6]);x.lineWidth=2;x.font='bold 13px sans-serif';x.fillStyle='#fff';for(let c=12;c<w;c+=12){x.beginPath();x.moveTo(c*CS,0);x.lineTo(c*CS,9*CS);x.stroke()}x.setLineDash([]);for(let c=0;c<w;c+=12)x.fillText('화면 '+(c/12+1),c*CS+6,16)}
function mpOpen(i){const prog=P().prog,m=(prog.maps||[])[i];MP.i=i;MP.w=m?m.w:24;MP.t=m?m.t.split(''):new Array(24*9).fill('.');MP.places=m?m.places.map(q=>Object.assign({},q)):[];MP.undo=[];MP.tool='g';
 $('#mpT').textContent='맵 그리기 · 레벨 '+(i+1);$('#mpW').value=String(MP.w);if(![12,24,48].includes(MP.w)){$('#mpW').innerHTML+=`<option value="${MP.w}">${MP.w}칸</option>`;$('#mpW').value=String(MP.w)}
 $('#mpSprite').innerHTML=prog.sprites.map(s=>`<option value="${esc(s.id)}">${esc(s.name)}${s.start?' (주인공처럼 처음부터)':''}</option>`).join('');MP.sid=(prog.sprites.find(s=>!s.start)||prog.sprites[0]||{}).id||'';$('#mpSprite').value=MP.sid;
 mpTools();mpDraw();try{$('#mapDlg').showModal()}catch(e){}$('#mpWrap').scrollLeft=0;mpPos()}
function mpSnap(){MP.undo.push({t:MP.t.slice(),p:MP.places.map(q=>Object.assign({},q)),w:MP.w});if(MP.undo.length>40)MP.undo.shift()}
function mpCell(e){const r=mpC.getBoundingClientRect();return[clamp(Math.floor((e.clientX-r.left)/(r.width||1)*MP.w),0,MP.w-1),clamp(Math.floor((e.clientY-r.top)/(r.height||1)*9),0,8)]}
function mpApply(cx,cy,first){const k=cy*MP.w+cx;if(MP.tool==='P'){if(!first)return;const sid=$('#mpSprite').value,j=MP.places.findIndex(q=>q.cx===cx&&q.cy===cy&&q.sid===sid);if(j>=0)MP.places.splice(j,1);else{if(MP.t[k]!=='.'&&MP.t[k]!=='c')MP.t[k]='.';MP.places.push({sid,cx,cy})}}else{MP.t[k]=MP.tool;if(MP.tool!=='.')MP.places=MP.places.filter(q=>!(q.cx===cx&&q.cy===cy&&'gbj'.includes(MP.tool)))}}
mpC.addEventListener('pointerdown',e=>{e.preventDefault();const [cx,cy]=mpCell(e);mpSnap();MP.down=true;MP.last=cy*MP.w+cx;mpApply(cx,cy,true);mpDraw();try{mpC.setPointerCapture(e.pointerId)}catch(_){}});
mpC.addEventListener('pointermove',e=>{if(!MP.down||MP.tool==='P')return;const [cx,cy]=mpCell(e),k=cy*MP.w+cx;if(k===MP.last)return;MP.last=k;mpApply(cx,cy,false);mpDraw()});
['pointerup','pointercancel'].forEach(t=>mpC.addEventListener(t,()=>{MP.down=false}));
$('#mpTools').addEventListener('click',e=>{const b=e.target.closest('[data-mt]');if(!b)return;MP.tool=b.dataset.mt;mpTools()});
$('#mpW').addEventListener('change',()=>{const nw=+$('#mpW').value;mpSnap();const nt=new Array(nw*9).fill('.');for(let r=0;r<9;r++)for(let c=0;c<Math.min(nw,MP.w);c++)nt[r*nw+c]=MP.t[r*MP.w+c];if(nw>MP.w)for(let r=7;r<9;r++)if(MP.t[r*MP.w+MP.w-1]==='g')for(let c=MP.w;c<nw;c++)nt[r*nw+c]='g';MP.t=nt;MP.places=MP.places.filter(q=>q.cx<nw);MP.w=nw;mpDraw();mpPos()});
function mpPos(){const wr=$('#mpWrap'),cw=wr.clientWidth||1,sw=12*CS,n=Math.ceil(MP.w/12),i=Math.min(n,Math.floor((wr.scrollLeft+4)/sw)+1);$('#mpPos').textContent=n>1?`화면 ${i} / ${n}`:'화면 1';$('#mpNav').hidden=MP.w*CS<=cw+4}
$('#mpWrap').addEventListener('scroll',mpPos);
$('#mapDlg').addEventListener('click',e=>{const b=e.target.closest('[data-mp]');if(!b)return;const k=b.dataset.mp;
 if(k==='prev'||k==='next'){const wr=$('#mpWrap');wr.scrollBy({left:(k==='next'?1:-1)*Math.max(CS*6,wr.clientWidth-CS*2),behavior:'smooth'});return}
 if(k==='undo'){const u=MP.undo.pop();if(u){MP.t=u.t;MP.places=u.p;MP.w=u.w;$('#mpW').value=String(MP.w)}}
 else if(k==='clear'){mpSnap();MP.t=new Array(MP.w*9).fill('.');MP.places=[]}
 else if(k==='floor'){mpSnap();for(let r=7;r<9;r++)for(let c=0;c<MP.w;c++)MP.t[r*MP.w+c]='g'}
 mpDraw();mpPos()});
$('#mpNo').addEventListener('click',()=>$('#mapDlg').close());
$('#mpOk').addEventListener('click',()=>{$('#mapDlg').close();const m={w:MP.w,t:MP.t.join(''),places:MP.places.map(q=>Object.assign({},q))};
 edit(pr=>{pr.maps=pr.maps||[];pr.maps[MP.i]=m;ED.view='deco';ED.deco='map'},'tweak');toast('맵을 저장했어요! ▶ 놀기에서 해 봐요.')});
function mapStart(prog){const h=prog.sprites.find(s=>s.start);const t=new Array(24*9).fill('.');for(let r=7;r<9;r++)for(let c=0;c<24;c++)t[r*24+c]='g';return {w:24,t:t.join(''),places:h?[{sid:h.id,cx:2,cy:6}]:[]}}

/* ---------- drag and drop ---------- */
let DG=null,lastDragEnd=-1e9;
const trash=$('#trash');
function dragStart(){
 if(!DG)return;DG.on=true;DG.el.classList.remove('pressing');
 const r=DG.el.getBoundingClientRect();DG.ox=DG.x0-r.left;DG.oy=DG.y0-r.top;
 const g=document.createElement('div');g.className='ghost';g.style.width=r.width+'px';
 const copy=DG.el.cloneNode(true);copy.removeAttribute('data-act');copy.classList.remove('glow','m-new','m-chg','pb');copy.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));g.appendChild(copy);document.body.appendChild(g);DG.ghost=g;
 if(DG.kind!=='pal')DG.el.classList.add('dragging');
 if(DG.kind!=='pal')trash.classList.add('on');document.body.classList.add('dragOn');
 try{navigator.vibrate&&navigator.vibrate(15)}catch(_){}
 dragMove(DG.lx??DG.x0,DG.ly??DG.y0);
}
function clearMarks(){document.querySelectorAll('.dropLine').forEach(n=>n.remove());document.querySelectorAll('.stack.over').forEach(n=>n.classList.remove('over'));document.querySelectorAll('.newOver').forEach(n=>n.classList.remove('newOver'));trash.classList.remove('hot')}
function dragMove(x,y){
 const g=DG.ghost;g.style.transform=`translate(${x-DG.ox}px,${y-DG.oy}px)`;
 if(y<70)window.scrollBy(0,-14);else if(y>window.innerHeight-70)window.scrollBy(0,14);
 const el=document.elementFromPoint(x,y);clearMarks();DG.target=null;if(!el)return;
 const isHat=DG.kind==='hat'||(DG.kind==='pal'&&BL[DG.t].c==='ev');
 if(DG.kind!=='pal'&&(el.closest('#trash')||el.closest('.pal'))){trash.classList.add('hot');DG.target={type:'trash'};return}
 const st=el.closest('.stack');
 if(st&&!isHat){
  const blocks=[...st.querySelectorAll('.blk[data-drag="act"]')].filter(b=>b!==DG.el);let idx=blocks.length;
  for(let i=0;i<blocks.length;i++){const r=blocks[i].getBoundingClientRect();if(y<r.top+r.height/2){idx=i;break}}
  const line=document.createElement('div');line.className='dropLine';
  const before=blocks[idx]||st.querySelector('.addHere');if(before)before.before(line);else st.appendChild(line);
  st.classList.add('over');DG.target={type:'stack',scr:st.dataset.scr,idx};return}
 if(isHat&&DG.kind==='pal'&&el.closest('.code')){const area=$('.stacks')||$('.empty');if(area)area.classList.add('newOver');DG.target={type:'new'}}
}
function dragEnd(){
 const t=DG.target,kind=DG.kind,bt=DG.t,bid=DG.bid,scr=DG.scr;
 clearMarks();trash.classList.remove('on');document.body.classList.remove('dragOn');DG.ghost&&DG.ghost.remove();DG.el.classList.remove('dragging');lastDragEnd=performance.now();
 if(!t){if(kind==='act')toast('블록은 묶음 안에 놓아요');return}
 if(t.type==='trash'){
  if(kind==='act'){edit(pr=>{const {s,i}=findBlock(pr,scr,bid);if(s&&i>=0)s.acts.splice(i,1)});toast('블록을 지웠어요','undo')}
  else if(kind==='hat'){const s=scriptsOf(P().prog).find(x=>x.id===scr);const go=()=>{edit(pr=>{const arr=scriptsOf(pr),i=arr.findIndex(x=>x.id===scr);if(i>=0)arr.splice(i,1)});toast('묶음을 지웠어요','undo')};
   if(s&&s.acts.length>2)ask({title:'이 묶음을 통째로 지울까요?',msg:'블록 '+(s.acts.length+1)+'개가 함께 지워져요.',ok:'지우기',danger:true}).then(ok=>{if(ok)go()});else go()}
  return}
 if(t.type==='stack'){
  if(kind==='pal'){if(ED.sid==='stage'&&!BL[bt].st){toast('무대에는 못 놓는 블록이에요');return}const hit=ED.hint&&ED.hint.blocks.has(bt);
   edit(pr=>{const s=scriptsOf(pr).find(x=>x.id===t.scr);if(!s)return;s.acts.splice(t.idx,0,mkBlock(bt,pr));ED.scr=s.id},'added');ED.help='';if(hit)mission('hint')}
  else if(kind==='act')edit(pr=>{const from=findBlock(pr,scr,bid);if(!from.s||from.i<0)return;const [blk]=from.s.acts.splice(from.i,1);const to=scriptsOf(pr).find(x=>x.id===t.scr);if(!to){from.s.acts.splice(from.i,0,blk);return}to.acts.splice(clamp(t.idx,0,to.acts.length),0,blk);ED.scr=to.id});
  return}
 if(t.type==='new'&&kind==='pal'){if(ED.sid==='stage'&&!BL[bt].st){toast('무대에는 못 놓는 블록이에요');return}const hit=ED.hint&&ED.hint.blocks.has(bt);
  edit(pr=>{const s={id:'s'+uid(),ev:mkBlock(bt,pr),acts:[]};scriptsOf(pr).push(s);ED.scr=s.id},'added');if(hit)mission('hint')}
}
document.addEventListener('pointerdown',e=>{
 if(view()!=='make'||ED.prop||e.button>0)return;
 const el=e.target.closest('[data-drag]');if(!el||el.disabled)return;
 if(e.target.closest('select,input,textarea,.bt2'))return;
 DG={el,kind:el.dataset.drag,t:el.dataset.t,bid:el.dataset.bid,scr:el.dataset.scr,x0:e.clientX,y0:e.clientY,pid:e.pointerId,touch:e.pointerType==='touch',on:false,timer:0};
 if(DG.touch){el.classList.add('pressing');DG.timer=setTimeout(()=>{if(DG&&!DG.on)dragStart()},330)}
});
document.addEventListener('pointermove',e=>{
 if(!DG||e.pointerId!==DG.pid)return;DG.lx=e.clientX;DG.ly=e.clientY;
 const dist=Math.hypot(e.clientX-DG.x0,e.clientY-DG.y0);
 if(!DG.on){if(DG.touch){if(dist>10){clearTimeout(DG.timer);DG.el.classList.remove('pressing');DG=null}return}if(dist<6)return;dragStart();return}
 e.preventDefault();dragMove(e.clientX,e.clientY)});
document.addEventListener('pointerup',e=>{if(!DG||e.pointerId!==DG.pid)return;clearTimeout(DG.timer);DG.el.classList.remove('pressing');const was=DG.on;if(was)dragEnd();DG=null});
document.addEventListener('pointercancel',e=>{if(!DG||e.pointerId!==DG.pid)return;clearTimeout(DG.timer);DG.el.classList.remove('pressing');if(DG.on){DG.target=null;clearMarks();trash.classList.remove('on');document.body.classList.remove('dragOn');DG.ghost&&DG.ghost.remove();DG.el.classList.remove('dragging');lastDragEnd=performance.now()}DG=null});
document.addEventListener('touchmove',e=>{if(DG&&DG.on)e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>{if(DG)e.preventDefault()});
document.addEventListener('click',e=>{if(performance.now()-lastDragEnd<350){e.stopPropagation();e.preventDefault()}},true);

/* ---------- events ---------- */
function findBlock(prog,scr,bid){const s=scriptsOf(prog).find(x=>x.id===scr);if(!s)return{};if(!bid)return{s,b:s.ev};const i=s.acts.findIndex(a=>a.id===bid);return{s,b:s.acts[i],i}}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]');if(!b)return;
 const a=b.dataset.act,m=b.closest('details.menu');if(m)m.removeAttribute('open');
 switch(a){
 case'go':if(b.dataset.v==='new'){W.title='';W.desc='';W.step=1;W.more=false;W.titled=false}location.hash=b.dataset.v;break;
 case'wPick':W.g=b.dataset.v;W.step=2;if(DEFBG[W.g])W.bg=DEFBG[W.g];if(!W.titled)W.title=autoTitle();render();window.scrollTo(0,0);break;
 case'wMore':W.more=true;render();break;
 case'wBack':W.step=1;render();window.scrollTo(0,0);break;
 case'open':S.cur=b.dataset.id;S.introDone=true;save();location.hash='make';break;
 case'wz':W[b.dataset.f]=b.dataset.v;W.moreOpen=b.dataset.f!=='hero';if(b.dataset.f==='hero'&&!W.titled)W.title=autoTitle();render();break;
 case'wName':{const t=ADJ[Math.floor(Math.random()*ADJ.length)]+' '+lookName(W.hero)+' '+SUF[Math.floor(Math.random()*SUF.length)];W.title=t;const el=$('#wTitle');if(el)el.value=t;break}
 case'wStart':{const prog=normProg(tpl(W.g,W.hero,W.color,W.bg));const p=newProject(prog,W.title.trim()||lookName(W.hero)+'의 '+GEN.find(g=>g.id===W.g).n,W.nick.trim(),W.g);S.projects.unshift(p);S.cur=p.id;S.introDone=true;touchP(p);location.hash='make';toast('블록이 미리 놓여 있어요. ▶ 시작으로 먼저 해 봐요!');break}
 case'wGen':wizGen();break;
 case'aiStop':if(ED.ctl)ED.ctl.abort();break;
 case'mapNew':edit(pr=>{pr.maps=[mapStart(pr)];ED.view='deco';ED.deco='map'});mpOpen(0);break;
 case'mapEdit':mpOpen(+b.dataset.i);break;
 case'mapAdd':{const n=(P().prog.maps||[]).length;if(n>=5)return;edit(pr=>{pr.maps=pr.maps||[];pr.maps.push(mapStart(pr))});mpOpen(n);break}
 case'mapDel':{if(!(await ask({title:'맵을 모두 없앨까요?',msg:'모든 레벨의 맵이 지워져요. 되돌리기로 살릴 수 있어요.',ok:'없애기',danger:true})))return;edit(pr=>{pr.maps=[]});toast('맵을 없앴어요','undo');break}
 case'sfxNew':sfOpen(null);break;
 case'sfxEdit':sfOpen(b.dataset.id);break;
 case'sfxPlay':{const x=(shown().sounds||[]).find(q=>q.id===b.dataset.id);if(x)VE.sfx(VE.ctx(),x);break}
 case'tuneNew':tuOpen(null);break;
 case'tuneEdit':tuOpen(b.dataset.id);break;
 case'tunePlay':{const x=(shown().tunes||[]).find(q=>q.id===b.dataset.id);if(x)tuPlay(x.notes,x.tempo,x.w,true);break}
 case'cat':ED.cat=b.dataset.v;renderMake();break;
 case'selS':ED.sid=b.dataset.sid;ED.scr=null;ED.help='';renderMake();break;
 case'selScr':{ED.scr=b.dataset.scr;const bk=e.target.closest('.blk[data-bid]');document.querySelectorAll('.blk.selB').forEach(x=>x.classList.remove('selB'));if(bk)bk.classList.add('selB');document.querySelectorAll('.stack').forEach(x=>x.classList.toggle('sel',x.dataset.scr===ED.scr));const s=scriptsOf(shown()).find(x=>x.id===ED.scr);const h=$('#helpT');if(h&&s&&!ED.help)h.textContent='말로 읽으면: '+readScript(s,shown());break}
 case'bHelp':{e.stopPropagation();document.querySelectorAll('.blk.selB').forEach(x=>x.classList.remove('selB'));{const bk=b.closest('.blk[data-bid]');if(bk)bk.classList.add('selB')}const t=b.dataset.t;ED.help='‘'+BL[t].x.replace(/\{\w+\}/g,'□')+'’ — '+BL[t].h;ED.scr=b.dataset.scr;const h=$('#helpT');if(h)h.textContent=ED.help;document.querySelectorAll('.stack').forEach(x=>x.classList.toggle('sel',x.dataset.scr===ED.scr));break}
 case'read':{const s=scriptsOf(shown()).find(x=>x.id===ED.scr);if(s){ED.help='';const h=$('#helpT');if(h)h.textContent='말로 읽으면: '+readScript(s,shown())}break}
 case'addHere':ED.scr=b.dataset.scr;if(ED.cat==='ev')ED.cat='mv';ED.help='';renderMake();toast('팔레트에서 넣을 블록을 눌러요');if(window.innerWidth<760)$('.pal')?.scrollIntoView({block:'start',behavior:'smooth'});break;
 case'pal':{const t=b.dataset.t,prog=P().prog;if(ED.sid==='stage'&&!BL[t].st){toast('이 블록은 친구에게만 쓸 수 있어요. 위에서 친구를 골라 주세요.');return}
  const hit=ED.hint&&ED.hint.blocks.has(t);
  if(BL[t].c==='ev')edit(pr=>{const s={id:'s'+uid(),ev:mkBlock(t,pr),acts:[]};scriptsOf(pr).push(s);ED.scr=s.id;ED.cat=ED.cat==='ev'?'mv':ED.cat},'added');
  else edit(pr=>{const arr=scriptsOf(pr);let s=arr.find(x=>x.id===ED.scr)||arr[arr.length-1];if(!s){s={id:'s'+uid(),ev:{t:'start'},acts:[]};arr.push(s)}s.acts.push(mkBlock(t,pr));ED.scr=s.id},'added');
  ED.help='';if(hit)mission('hint');break}
 case'bUp':case'bDn':edit(pr=>{const {s,i}=findBlock(pr,b.dataset.scr,b.dataset.bid);if(!s||i<0)return;const j=a==='bUp'?i-1:i+1;if(j<0||j>=s.acts.length)return;[s.acts[i],s.acts[j]]=[s.acts[j],s.acts[i]]});break;
 case'bDel':edit(pr=>{const {s,i}=findBlock(pr,b.dataset.scr,b.dataset.bid);if(s&&i>=0)s.acts.splice(i,1)});toast('블록을 지웠어요','undo');break;
 case'sDel':{e.stopPropagation();const prog=P().prog,s=scriptsOf(prog).find(x=>x.id===b.dataset.scr);if(s&&s.acts.length>2&&!(await ask({title:'이 묶음을 통째로 지울까요?',msg:'블록 '+(s.acts.length+1)+'개가 함께 지워져요.',ok:'지우기',danger:true})))return;
  edit(pr=>{const arr=scriptsOf(pr),i=arr.findIndex(x=>x.id===b.dataset.scr);if(i>=0)arr.splice(i,1)});toast('묶음을 지웠어요','undo');break}
 case'addS':{const g=$('#lookG');g.innerHTML=LOOKS.map(([k,n])=>`<button data-act="addLook" data-v="${k}"><img src="${thumb(k,'#ff9f1c')}" alt="">${n}</button>`).join('');try{$('#lookDlg').showModal()}catch(err){}break}
 case'draw':{const sp=curSprite(P().prog);if(sp)drOpen({sid:sp.id});break}
 case'drawNew':$('#lookDlg').close();drOpen({isNew:true});break;
 case'addLook':{$('#lookDlg').close();const k=b.dataset.v;let id='c'+uid();edit(pr=>{pr.sprites.push({id,name:lookName(k),look:k,color:k==='coin'||k==='star'?'#ffd23f':k==='rock'?'#8d8aa6':'#ff9f1c',size:56,pos:'center',start:true,scripts:[]});ED.sid=id;ED.scr=null;ED.cat='ev'},'added');toast(lookName(k)+'이(가) 들어왔어요. 이벤트 블록으로 할 일을 정해 줘요!');break}
 case'delS':{const sp=curSprite(P().prog);if(!sp)return;if(!(await ask({title:'‘'+sp.name+'’을(를) 지울까요?',msg:'이 친구의 블록과, 다른 친구가 이 친구를 부르던 블록도 함께 지워져요.',ok:'지우기',danger:true})))return;
  edit(pr=>{pr.sprites=pr.sprites.filter(s=>s.id!==sp.id);const fix=arr=>arr.filter(s=>!(s.ev.t==='touch'&&s.ev.target===sp.id)).map(s=>(s.acts=s.acts.filter(x=>!(x.t==='spawn'&&x.target===sp.id)),s));pr.stage.scripts=fix(pr.stage.scripts);pr.sprites.forEach(s=>s.scripts=fix(s.scripts));ED.sid='stage'});toast('친구를 지웠어요','undo');break}
 case'delP':{const p=P();if(!(await ask({title:'‘'+p.title+'’을(를) 지울까요?',msg:'블록, 그림, 소리가 함께 지워져요. 지운 게임은 되살릴 수 없어요.',ok:'지우기',danger:true})))return;
  removed.add(p.id);S.projects=S.projects.filter(x=>x.id!==p.id);if(!S.projects.length){const np=newProject(normProg(tpl('catch','cat','#ff9f1c','space')),'새 게임','', 'catch');S.projects.push(np)}S.cur=S.projects[0].id;ED.pid=null;save();location.hash='home';toast('게임을 지웠어요');break}
 case'undo':{const p=P();if(!ED.undo.length||ED.prop)return;p.prog=normProg(JSON.parse(ED.undo.pop()))||p.prog;touchP(p);renderMake();toast('되돌렸어요');break}
 case'playT':if(ENG.state==='play'){ENG.stop();syncStageBtns()}else{if(ED.prop)ENG.setProg(ED.prop.prog,P().title);ENG.play();CANVAS.focus?.()}break;
 case'mode':{const v=b.dataset.v;if(ED.view===v)return;ED.view=v;if(ENG.state==='play'&&v!=='play'&&v!=='blk')ENG.stop();renderMake();window.scrollTo(0,0);break}
 case'deco':ED.deco=b.dataset.v;renderMake();break;
 case'gotoSound':ED.view='deco';ED.deco='sound';renderMake();window.scrollTo(0,0);break;
 case'mute':{VE.muted=!VE.muted;try{localStorage.setItem('kumblock-muted',VE.muted?'1':'')}catch(_){}b.textContent=VE.muted?'소리 켜기':'소리 끄기';b.setAttribute('aria-pressed',VE.muted);toast(VE.muted?'소리를 껐어요':'소리를 켰어요');break}
 case'full':{try{await $('#stageBox').requestFullscreen()}catch(err){toast('이 화면에서는 크게 보기가 안 돼요')}break}
 case'aiMode':ED.mode=b.dataset.v;renderMake();break;
 case'aiChip':{ED.ask=b.dataset.v;const el=$('#aiIn');if(el){el.value=ED.ask;el.focus()}break}
 case'aiSend':aiSend();break;
 case'hintX':ED.hint=null;renderMake();break;
 case'pTry':{if(!$('#stageBox')||!$('#stageBox').offsetParent&&ED.view!=='play'){ED.view='play';renderMake()}ENG.setProg(ED.prop.prog,P().title);ENG.play();break}
 case'pOk':{const p=P(),pr=ED.prop;ED.undo.push(JSON.stringify(p.prog));addVer(p,'me','AI 제안 받기 전');p.prog=pr.prog;addVer(p,'ai',pr.ask);ED.prop=null;ED.ask='';ED.hint=null;touchP(p);mission('accepted');ENG.stop();renderMake();toast('받았어요! 이제 이 블록들도 내 게임이에요.');break}
 case'pNo':ED.prop=null;ENG.stop();renderMake();toast('안 받았어요. 내 게임은 그대로예요.');break;
 case'verSave':{const p=P();addVer(p,'me','내가 저장');touchP(p);renderMake();toast('세이브 포인트를 만들었어요');break}
 case'verLoad':{const p=P(),v=p.vers.find(x=>x.id===b.dataset.id);if(!v||ED.prop)return;if(!(await ask({title:'이 세이브 포인트로 돌아갈까요?',msg:(v.who==='ai'?'AI 제안: ':'')+v.note+' ('+v.date+')\n지금 블록은 되돌리기로 다시 살릴 수 있어요.',ok:'돌아가기'})))return;
  ED.undo.push(JSON.stringify(p.prog));p.prog=clone(v.prog);touchP(p);ENG.stop();renderMake();toast('세이브 포인트로 돌아왔어요');break}
 case'export':{const p=P(),html=exportHTML(p);if(DL){try{await DL.save({filename:fileName(p.title)+'.html',data:html});mission('saved');toast('저장했어요! 파일을 더블클릭하면 게임이 열려요.')}catch(err){toast('저장하지 않았어요')}}else if(await copyText(html,'게임 파일 내용을 복사했어요. 보호자에게 .html 파일로 저장해 달라고 해요.'))mission('saved');break}
 case'exp':{const data=JSON.stringify(S);if(DL){try{await DL.save({filename:'꿈블록-백업-'+today()+'.json',data})}catch(err){toast('저장하지 않았어요')}}else copyText(data,'백업 내용을 복사했어요.');break}
 case'imp':$('#impFile').click();break;
 }
});
document.addEventListener('change',e=>{
 const t=e.target,p=P();
 if(t.dataset.ch==='guardian'){S.guardian=t.checked;save();document.querySelectorAll('[data-ch="guardian"]').forEach(x=>x.checked=t.checked);return}
 if(t.dataset.bf){const f=t.dataset.bf,scr=t.dataset.scr,bid=t.dataset.bid;
  edit(pr=>{const {b}=findBlock(pr,scr,bid);if(!b)return;let v=t.value;
   if(f==='n'){const r=RANGE[b.t]||[-999,999];v=clamp(Math.round(num(v,b.n)*10)/10,r[0],r[1])}else if(f==='sec')v=clamp(Math.round(num(v,b.sec)*10)/10,.1,60);else if(f==='text')v=v.slice(0,30);
   b[f]=v},'tweak');return}
 if(t.dataset.sf){const f=t.dataset.sf;edit(pr=>{const sp=curSprite(pr);if(!sp)return;if(f==='start')sp.start=t.checked;else if(f==='size')sp.size=clamp(Math.round(num(t.value,sp.size)),16,180);else if(f==='name')sp.name=t.value.trim().slice(0,12)||sp.name;else sp[f]=t.value},'tweak');return}
 if(t.dataset.stf){const f=t.dataset.stf;edit(pr=>{if(f==='ground')pr.stage.ground=t.checked;else if(f==='lives')pr.lives=clamp(Math.round(num(t.value,3)),1,9);else if(f==='fx')pr.stage.fx=t.checked;else pr.stage.bg=t.value},'tweak');return}
 if(t.dataset.pf){p[t.dataset.pf]=t.value.trim().slice(0,t.dataset.pf==='title'?30:12)||(t.dataset.pf==='title'?'이름 없는 게임':'');touchP(p);if(ENG.state!=='play')ENG.setProg(shown(),p.title)}
});
document.addEventListener('toggle',e=>{const c=e.target.classList;if(!c)return;if(c.contains('tips'))ED.tipsOpen=e.target.open;if(c.contains('more2')&&e.target.closest('.decoCard'))ED.advOpen=e.target.open},true);
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.ai)ED.ask=t.value;else if(t.dataset.w){W[t.dataset.w]=t.value;if(t.dataset.w==='title')W.titled=true}});
document.addEventListener('keydown',e=>{
 const tag=(e.target.tagName||'').toLowerCase(),typing=tag==='input'||tag==='textarea'||tag==='select';
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'&&!typing&&view()==='make'){e.preventDefault();document.querySelector('[data-act="undo"]')?.click();return}
 if(e.key==='Enter'&&e.target.classList&&e.target.classList.contains('gcard')){e.target.click()}
});
document.addEventListener('click',e=>{const m=$('#pmenu');if(m&&m.open&&!m.contains(e.target))m.removeAttribute('open')});
$('#impFile').addEventListener('change',async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;try{const x=normState(JSON.parse(await f.text()));if(!x)throw 0;S.projects.forEach(p=>removed.add(p.id));S=x;S.projects.forEach(p=>{removed.delete(p.id);dirty.add(p.id)});ED.pid=null;save();render();toast('백업을 불러왔어요')}catch(err){toast('꿈블록 백업 파일이 아니에요')}e.target.value=''});
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});
render();

/* ---------- platform ---------- */
(async()=>{
 const c=window.claude;if(!c||typeof c.use!=='function'){sampleReady=true;if(['make','new'].includes(view()))render();return}
 c.use('downloads').then(d=>{if(d)DL=d}).catch(()=>{});
 c.use('sample').then(s=>{SAMPLEFN=s||null;sampleReady=true;if(['make','new'].includes(view())&&!ED.busy&&!W.busy)render()}).catch(()=>{sampleReady=true});
 try{
  const [db,u]=await Promise.all([c.use('db'),c.use('user')]);const id=u?await u.id():null;if(!db||!id)return;
  const meta=await Promise.race([db.doc('data/users/'+id+'/blocks-meta').get(),new Promise((_,j)=>setTimeout(()=>j(new Error('timeout')),10000))]);
  DB=db;UID=id;mode='cloud';
  let remote=null;
  if(meta.exists){try{const m=JSON.parse(meta.data().json);const ps=await Promise.all((m.projects||[]).map(x=>db.doc('data/users/'+id+'/bp-'+x.id).get().then(s=>s.exists?JSON.parse(s.data().json):null).catch(()=>null)));m.projects=ps.filter(Boolean);remote=normState(m)}catch(e){}}
  if(remote&&remote.at>=S.at){S=remote;try{localStorage.setItem(LK,JSON.stringify(S))}catch(e){}ED.pid=null;if(!ED.busy&&!W.busy&&!ED.prop)render()}
  else{S.projects.forEach(p=>dirty.add(p.id));if(!ED.busy&&!W.busy)render();flush()}
 }catch(e){status()}
})();
}

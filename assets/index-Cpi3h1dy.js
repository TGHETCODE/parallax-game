(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))l(c);new MutationObserver(c=>{for(const o of c)if(o.type==="childList")for(const d of o.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&l(d)}).observe(document,{childList:!0,subtree:!0});function i(c){const o={};return c.integrity&&(o.integrity=c.integrity),c.referrerPolicy&&(o.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?o.credentials="include":c.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function l(c){if(c.ep)return;c.ep=!0;const o=i(c);fetch(c.href,o)}})();const Qt="parallax-save-v2",zt="parallax-archive-v2";function K(n,a,i){return Math.max(a,Math.min(i,n))}function St(){return{trust:{echo:1,nova:0,alden:0,subject07:0,observer:0},humanity:5,stability:5,truth:0,paradox:0}}function jt(){return{version:2,endings:[],best:{}}}function Nn(){try{const n=JSON.parse(localStorage.getItem(zt));return!n||typeof n!="object"?jt():{version:2,endings:Array.isArray(n.endings)?n.endings:[],best:n.best&&typeof n.best=="object"?n.best:{}}}catch{return jt()}}const S=Nn();function Zt(){try{localStorage.setItem(zt,JSON.stringify(S))}catch{}}function Tn(n){return S.endings.includes(n)?!1:(S.endings.push(n),Zt(),!0)}const e={chapter:0,world:0,player:{x:90,y:290},gateOpen:!1,collected:!1,won:!1,dataFound:!1,stationRestored:!1,nodesOn:[],pickupsGot:[],ending:null,finalIntent:null,stats:St(),flags:{},history:[],elapsed:0,started:!1};function Hn(){e.chapter=0,e.world=0,e.player={x:90,y:290},e.gateOpen=!1,e.collected=!1,e.won=!1,e.dataFound=!1,e.stationRestored=!1,e.nodesOn=[],e.pickupsGot=[],e.ending=null,e.finalIntent=null,e.stats=St(),e.flags={},e.history=[],e.elapsed=0,e.started=!1}function E(n){if(!n)return!0;if(typeof n=="function")return!!n(e);if(Array.isArray(n))return n.every(E);if(n.any)return n.any.some(E);if(n.all&&!n.all.every(E)||n.not&&E(n.not)||n.flags&&!n.flags.every(a=>!!e.flags[a])||n.notFlags&&n.notFlags.some(a=>!!e.flags[a]))return!1;if(n.flagEq){for(const[a,i]of Object.entries(n.flagEq))if(e.flags[a]!==i)return!1}if(n.trust){for(const[a,i]of Object.entries(n.trust))if((e.stats.trust[a]??0)<i)return!1}if(n.maxTrust){for(const[a,i]of Object.entries(n.maxTrust))if((e.stats.trust[a]??0)>i)return!1}if(n.stats){for(const[a,i]of Object.entries(n.stats))if((e.stats[a]??0)<i)return!1}if(n.maxStats){for(const[a,i]of Object.entries(n.maxStats))if((e.stats[a]??0)>i)return!1}return!(n.marks!==void 0&&(e.flags.observerMarks||0)<n.marks)}function at(n){if(n){if(n.trust)for(const[a,i]of Object.entries(n.trust))e.stats.trust[a]=K((e.stats.trust[a]??0)+i,-5,5);if(n.stats)for(const[a,i]of Object.entries(n.stats))e.stats[a]=K((e.stats[a]??0)+i,0,10);if(n.flags&&Object.assign(e.flags,n.flags),n.inc)for(const[a,i]of Object.entries(n.inc))e.flags[a]=(Number(e.flags[a])||0)+i}}function vn(n){if(e.flags[n])return 0;e.flags[n]=!0;const a=(e.flags.observerMarks||0)+1;return e.flags.observerMarks=a,at({trust:{observer:1},stats:{truth:1,paradox:1}}),a}function tn(){return e.stats.truth>=7&&(e.flags.observerMarks||0)>=3&&e.stats.trust.nova>=2&&e.stats.trust.echo>=1&&!!e.flags.knowsAldenMotivation&&!!e.flags.subject07Promise&&!!e.flags.knowsEchoOrigin}function Ht(n){e.history.push({chapter:e.chapter,...n}),e.history.length>140&&e.history.splice(0,e.history.length-140)}function P(){return{version:2,chapter:e.chapter,world:e.world,player:{x:e.player.x,y:e.player.y},elapsed:e.elapsed,started:e.started,gateOpen:e.gateOpen,collected:e.collected,won:e.won,dataFound:e.dataFound,stationRestored:e.stationRestored,nodesOn:[...e.nodesOn],pickupsGot:[...e.pickupsGot],ending:e.ending,finalIntent:e.finalIntent,stats:JSON.parse(JSON.stringify(e.stats)),flags:JSON.parse(JSON.stringify(e.flags)),history:e.history.slice(-140)}}function Cn(n){if(!n||n.version!==2)return!1;const a=St();return e.chapter=K(Number(n.chapter)||0,0,4),e.world=n.world===1?1:0,e.player={x:Number(n.player?.x)||90,y:Number(n.player?.y)||290},e.elapsed=Number(n.elapsed)||0,e.started=!!n.started,e.gateOpen=!!n.gateOpen,e.collected=!!n.collected,e.won=!!n.won,e.dataFound=!!n.dataFound,e.stationRestored=!!n.stationRestored,e.nodesOn=Array.isArray(n.nodesOn)?[...n.nodesOn]:[],e.pickupsGot=Array.isArray(n.pickupsGot)?[...n.pickupsGot]:[],e.ending=typeof n.ending=="string"?n.ending:null,e.finalIntent=typeof n.finalIntent=="string"?n.finalIntent:null,e.flags=n.flags&&typeof n.flags=="object"?{...n.flags}:{},e.history=Array.isArray(n.history)?n.history.slice(-140):[],e.stats={trust:{...a.trust,...n.stats?.trust||{}},humanity:K(Number(n.stats?.humanity??a.humanity),0,10),stability:K(Number(n.stats?.stability??a.stability),0,10),truth:K(Number(n.stats?.truth??a.truth),0,10),paradox:K(Number(n.stats?.paradox??a.paradox),0,10)},!0}function En(){try{const n=localStorage.getItem(Qt);if(!n)return null;const a=JSON.parse(n);return a&&a.version===2?a:null}catch{return null}}function W(n){try{return localStorage.setItem(Qt,JSON.stringify(n)),!0}catch{return!1}}const et={name:"WORLD A",bg:"#101820",grid:"#263846",wall:"#29475a",glow:"#40e0d0"},it={name:"WORLD B",bg:"#190e29",grid:"#42205c",wall:"#6834a0",glow:"#d78aff"},vt=()=>(e.flags.seal1?1:0)+(e.flags.seal2?1:0)+(e.flags.seal3?1:0),J=[{chapter:1,sector:"CHAPTER 1 // AWAKENING",title:"THỨC GIẤC",introDialogue:"echo_intro",epilogue:"Có thứ gì đó ở phía bên kia vừa để ý đến bạn.",start:{x:90,y:290},core:{x:750,y:280,world:1},door:{x:830,y:280,w:30,h:70},switch:{x:460,y:280,world:0},gate:{x:680,y:30,w:25,h:500},gateLabel:"LOCK",bridge:!0,quest:null,switchText:`HỆ THỐNG: Nguồn điện đã được khôi phục.

ECHO: Bạn không nên kích hoạt công tắc đó theo cách thủ công. Cây cầu năng lượng đã xuất hiện ở thực tại song song. Có ai đó vẫn đang kết nối với cơ sở này.`,steps:[{label:"KÍCH HOẠT CÔNG TẮC",status:"MISSION: KÍCH HOẠT CÔNG TẮC",done:()=>e.gateOpen},{label:"LẤY LÕI NĂNG LƯỢNG",status:"MISSION: TÌM LÕI NĂNG LƯỢNG TRONG WORLD B",done:()=>e.collected},{label:"ĐẾN LỐI THOÁT",status:"MISSION: ĐẾN LỐI THOÁT",done:()=>e.won}],redBlocks:[{x:270,y:80,w:35,h:110},{x:450,y:390,w:35,h:90},{x:740,y:80,w:35,h:100}],terminals:[{id:"c1_hint",x:100,y:120,world:0,title:"HƯỚNG DẪN DỊCH CHUYỂN",text:`THIẾT BỊ PARALLAX // HƯỚNG DẪN NHANH

[E] Chuyển đổi giữa World A và World B. Hai thế giới có cùng cấu trúc, nhưng tường, vật thể và người không giống nhau.

Nếu một lối đi bị chặn ở thế giới này, hãy thử chuyển sang thế giới kia.

[F] Tương tác với thiết bị đầu cuối, công tắc và người lạ. Bạn không thể dịch chuyển nếu điểm đến bị vật cản.`},{id:"c1_log01",x:280,y:280,world:0,title:"NHẬT KÝ 01 // DR. ALDEN",effects:{stats:{truth:1},flags:{read_log01:!0}},text:`NGÀY 17. Thí nghiệm thành công. Chúng tôi đã tìm thấy một thực tại thứ hai nằm song song với thực tại của chúng ta.

Nhưng có gì đó ở phía bên kia đang quan sát. Nó không phản hồi tín hiệu. Nó chỉ... chờ.

Tôi đã yêu cầu ECHO khóa mọi ghi chép về đối tượng đầu tiên. Có lẽ tôi nên xóa luôn dòng này.`},{id:"c1_unknown",x:460,y:280,world:1,title:"TÍN HIỆU KHÔNG TÊN",effects:{stats:{truth:1},flags:{read_unknown1:!0}},text:`TÍN HIỆU ĐƯỢC PHÁT HIỆN.

Nó không phải máy móc. Nó không phải con người. Nó biết về thí nghiệm.

CẢNH BÁO: ĐỪNG MỞ CỔNG.

...

NẾU NGƯỜI ĐỌC DÒNG NÀY LÀ BẠN, HÃY HỎI ECHO VỀ "LẦN TRƯỚC".`}],npcs:[{id:"echo",name:"ECHO",kind:"echo",x:120,y:455,world:0,dialogue:()=>"echo_ch1_again"}],glyphs:[{id:"mark1",x:66,y:500,world:1}],worlds:[{...et,walls:[{x:180,y:80,w:55,h:190},{x:180,y:330,w:55,h:150},{x:360,y:80,w:55,h:150},{x:360,y:310,w:55,h:170},{x:550,y:80,w:55,h:190},{x:550,y:350,w:55,h:130}]},{...it,walls:[{x:180,y:80,w:55,h:100},{x:180,y:240,w:55,h:240},{x:360,y:80,w:55,h:220},{x:360,y:380,w:55,h:100},{x:550,y:80,w:55,h:100},{x:550,y:220,w:55,h:260}]}]},{chapter:2,sector:"CHAPTER 2 // THE OTHER SIDE",title:"PHÍA BÊN KIA",introDialogue:"ch2_intro",epilogue:"Tín hiệu đã tắt. Có ai đó đang lắng nghe.",start:{x:90,y:290},core:{x:760,y:280,world:0},door:{x:830,y:280,w:30,h:70},switch:null,gate:{x:680,y:30,w:25,h:500},gateLabel:"NO SIGNAL",bridge:!1,quest:{nodes:[{x:515,y:440,world:0,label:"NODE A",title:"CONTROL NODE A"},{x:620,y:470,world:1,label:"NODE B",title:"CONTROL NODE B"}],station:{x:630,y:300,world:0},restoreText:`HỆ THỐNG: Trạm tín hiệu đã hoạt động. Đang phát trên mọi tần số.

GIỌNG NÓI KHÔNG TÊN: Cuối cùng. Cảm ơn vì đã mở đường.

HỆ THỐNG: Cổng đã mở khóa. Phát hiện tín hiệu Lõi Năng lượng ở phía sau.`},steps:[{label:"GẶP NOVA",status:"MISSION: TÌM NGƯỜI LẠ TRONG WORLD B",done:()=>!!e.flags.metNova},{label:"TÌM DỮ LIỆU",status:"MISSION: TÌM THIẾT BỊ ĐẦU CUỐI CHỨA DỮ LIỆU TRẠM",done:()=>e.dataFound},{label:"KÍCH HOẠT CÁC NODE",status:()=>"MISSION: KÍCH HOẠT CÁC NODE ĐIỀU KHIỂN ("+e.nodesOn.filter(Boolean).length+"/"+(e.nodesOn.length||2)+")",done:()=>e.nodesOn.length>0&&e.nodesOn.every(Boolean)},{label:"KHÔI PHỤC TRẠM",status:"MISSION: KHÔI PHỤC TRẠM TÍN HIỆU",done:()=>e.stationRestored},{label:"LẤY LÕI",status:"MISSION: LẤY LÕI NĂNG LƯỢNG",done:()=>e.collected},{label:"THOÁT",status:"MISSION: ĐẾN LỐI THOÁT",done:()=>e.won}],redBlocks:[{x:630,y:90,w:35,h:90},{x:770,y:400,w:35,h:80}],terminals:[{id:"c2_brief",x:150,y:290,world:0,title:"CHỈ THỊ SECTOR 02",text:`SECTOR 02 // CHỈ THỊ

1. Tìm người lạ trong World B. Cô ta biết điều gì đó về cơ sở này.
2. Tìm thiết bị đầu cuối chứa dữ liệu trạm tín hiệu.
3. Kích hoạt hai node điều khiển, mỗi thế giới một node.
4. Khôi phục trạm tín hiệu.
5. Lấy Lõi Năng lượng và rời đi qua lối thoát.

GHI CHÚ: Rào cản chỉ tồn tại ở một thế giới tại một thời điểm. Hãy chuyển thế giới để đi xuyên qua.`},{id:"c2_unknown",x:230,y:290,world:1,title:"TÍN HIỆU KHÔNG TÊN",effects:{stats:{truth:1},flags:{read_unknown2:!0}},text:`BẠN ĐANG Ở GẦN HƠN. TRẠM TÍN HIỆU LÀ CÁCH TÔI NÓI VỚI BẠN.

ĐÁNH THỨC NÓ, VÀ TÔI SẼ MỞ ĐƯỜNG.

ĐỪNG TIN HỆ THỐNG.

NÓ ĐÃ TỪNG LÀ NGƯỜI, GIỐNG BẠN.`},{id:"c2_log02",x:330,y:290,world:0,title:"NHẬT KÝ 02 // DR. ALDEN",effects:{stats:{truth:1},flags:{read_log02:!0,historiesDiffer:!0}},text:`NGÀY 31. Các rào cản chỉ tồn tại ở một thực tại tại một thời điểm. Hãy chuyển sang thế giới kia, bước qua, rồi quay lại.

Hai thế giới có cùng hành lang, nhưng lịch sử thì khác. Ở World A, cơ sở này được xây năm 2181. Ở World B, nó chưa từng được xây. Nó tự xuất hiện sau vụ tai nạn.

NOVA là cái tên đầu tiên trong hồ sơ của đối tượng 07. Tôi không hiểu vì sao cô bé lại ở phía bên kia.`},{id:"c2_data",x:420,y:290,world:0,gives:"data",title:"DỮ LIỆU TRẠM",effects:{stats:{truth:1},flags:{read_station_data:!0}},text:`ĐÃ KHÔI PHỤC DỮ LIỆU // TRẠM TÍN HIỆU.

Trạm cần hai node điều khiển hoạt động, một ở mỗi thực tại. Chỉ khi đó tháp mới phản hồi.

GIỌNG NÓI KHÔNG TÊN: Đừng đánh thức nó.

HỆ THỐNG: Đã tải dữ liệu trạm. Hãy tìm hai node điều khiển.`}],npcs:[{id:"echo",name:"ECHO",kind:"echo",x:130,y:440,world:0,dialogue:()=>e.stats.trust.echo>=3&&!e.flags.echoSlip?"echo_ch2_deep":"echo_ch2"},{id:"nova",name:"NOVA",kind:"nova",x:275,y:488,world:1,dialogue:()=>e.flags.metNova?"nova_ch2_again":"nova_intro"}],glyphs:[{id:"mark2",x:820,y:70,world:1}],worlds:[{...et,walls:[{x:250,y:30,w:40,h:500},{x:340,y:80,w:45,h:120},{x:340,y:390,w:45,h:90},{x:540,y:100,w:45,h:110},{x:540,y:400,w:45,h:80}]},{...it,walls:[{x:450,y:30,w:40,h:500},{x:150,y:100,w:45,h:110},{x:150,y:380,w:45,h:100},{x:340,y:120,w:45,h:90},{x:340,y:380,w:45,h:100},{x:540,y:100,w:45,h:110},{x:540,y:380,w:45,h:60}]}]},{chapter:3,sector:"CHAPTER 3 // THE FORGOTTEN PROJECT",title:"DỰ ÁN BỊ LÃNG QUÊN",introDialogue:"ch3_intro",epilogue:"Lõi đã thức giấc. Một phần ký ức được trả về.",start:{x:90,y:290},core:{x:760,y:280,world:1},coreDialogue:"ch3_core",door:{x:830,y:280,w:30,h:70},switch:null,gate:{x:680,y:30,w:25,h:500},gateLabel:"SEALED",bridge:!1,quest:null,pickups:[{x:400,y:440,world:0},{x:540,y:440,world:1},{x:650,y:450,world:1}],pickupsOpenGate:!0,pickupsDoneText:`HỆ THỐNG: Đã thu hồi đủ ba mảnh ký ức. Cổng lưu trữ đã mở.

GIỌNG NÓI KHÔNG TÊN: Chúng là của tôi. Mang chúng đến lõi.`,steps:[{label:()=>"MẢNH KÝ ỨC "+e.pickupsGot.filter(Boolean).length+"/"+(e.pickupsGot.length||3),status:()=>"MISSION: THU HỒI CÁC MẢNH KÝ ỨC ("+e.pickupsGot.filter(Boolean).length+"/"+(e.pickupsGot.length||3)+")",done:()=>e.pickupsGot.length>0&&e.pickupsGot.every(Boolean)},{label:"GẶP SUBJECT 07",status:"MISSION: TÌM SUBJECT 07 TRONG WORLD B",done:()=>!!e.flags.metSubject07},{label:"ĐỐI DIỆN LÕI",status:"MISSION: ĐI ĐẾN BUỒNG LÕI",done:()=>e.collected},{label:"THOÁT",status:"MISSION: ĐẾN LỐI THOÁT",done:()=>e.won}],redBlocks:[{x:630,y:90,w:35,h:90},{x:770,y:400,w:35,h:80}],terminals:[{id:"c3_log03",x:150,y:290,world:0,title:"NHẬT KÝ 03 // DR. ALDEN",effects:{stats:{truth:1},flags:{read_log03:!0}},text:`NGÀY 44. Lõi chưa bao giờ là nguồn năng lượng. Nó là một tâm trí bị kẹt giữa hai thực tại. Chúng tôi giữ nó bị khóa và gọi nó là năng lượng.

ECHO được xây từ chính tâm trí đó. Tôi đã không nói với ai. Tôi đã không nói với nó.

Nếu ai đó đọc được dòng này: ba mảnh ký ức là chìa khóa. Đừng để ECHO tự quyết định điều gì xảy ra với chúng.`},{id:"c3_unknown",x:330,y:290,world:1,title:"TÍN HIỆU KHÔNG TÊN",effects:{stats:{truth:1},flags:{read_unknown3:!0}},text:`BẠN ĐÃ NGHE TÔI KHI BẠN ĐÁNH THỨC TRẠM.

HÃY TÌM CÁC MẢNH KÝ ỨC. ĐÓ LÀ NHỮNG GÌ HỌ ĐÃ LẤY KHỎI TÔI.

NHƯNG CHÚNG KHÔNG CHỈ THUỘC VỀ TÔI. MỖI MẢNH NHỚ MỘT NGƯỜI KHÁC NHAU.`},{id:"c3_archive",x:520,y:290,world:0,title:"GHI CHÚ LƯU TRỮ",effects:{stats:{truth:1},flags:{read_archive_note:!0}},text:`Các mảnh ký ức là chìa khóa. Thu đủ ba mảnh, cổng lưu trữ sẽ mở.

Thứ đợi bên trong không phải của chúng ta để giữ.

— Ký tên: Alden (lần thứ hai)`},{id:"c3_alden_record",x:110,y:490,world:1,title:"BẢN GHI ALDEN // 03",effects:{stats:{truth:1,humanity:1},trust:{alden:1},flags:{read_alden_record:!0,knowAldenPartial:!0}},text:`BẢN GHI RIÊNG // KHÔNG ĐƯA VÀO HỆ THỐNG

Tôi không làm dự án này để giải quyết khủng hoảng tài nguyên. Hội đồng muốn đóng nó lại. Tôi cần nó tiếp tục chạy.

Đứa trẻ đó là tất cả những gì tôi còn. Nếu tâm trí nó sống trong lõi, nó sẽ không chết. Tôi chỉ cần hai thực tại chồng lên nhau lâu hơn một chút.

Tôi đã tự tay gây ra sự cố. ECHO không biết. Hoặc nó biết, và chọn không nói.

— Alden`}],npcs:[{id:"echo",name:"ECHO",kind:"echo",x:120,y:450,world:0,dialogue:()=>"echo_ch3_again"},{id:"nova",name:"NOVA",kind:"nova",x:110,y:110,world:1,dialogue:()=>"nova_ch3_again"},{id:"subject07",name:"SUBJECT 07",kind:"subject07",x:300,y:300,world:1,dialogue:()=>e.flags.metSubject07?"subject07_again":"subject07_intro"}],glyphs:[{id:"mark3",x:815,y:490,world:0}],worlds:[{...et,walls:[{x:450,y:30,w:40,h:500},{x:330,y:80,w:45,h:110},{x:330,y:390,w:45,h:90},{x:520,y:90,w:45,h:110},{x:520,y:390,w:45,h:80}]},{...it,walls:[{x:250,y:30,w:40,h:500},{x:580,y:30,w:40,h:500},{x:150,y:100,w:45,h:110},{x:150,y:380,w:45,h:100},{x:350,y:100,w:45,h:100},{x:350,y:400,w:45,h:80},{x:500,y:80,w:40,h:90}]}]},{chapter:4,sector:"CHAPTER 4 // FRACTURED",title:"RẠN VỠ",introDialogue:"ch4_intro",epilogue:"Hai thế giới vẫn đang rạn. Nhưng bạn đã có một con đường.",start:{x:90,y:290},core:{x:645,y:360,world:0},door:{x:830,y:280,w:30,h:70},switch:null,gate:{x:680,y:30,w:25,h:500},gateLabel:"ĐỒNG BỘ",bridge:!1,quest:null,steps:[{label:"GƯƠNG A",status:"MISSION: KÍCH HOẠT GƯƠNG ĐIỀU PHỐI A (WORLD A)",done:()=>!!e.flags.relayA},{label:"GƯƠNG B",status:"MISSION: KÍCH HOẠT GƯƠNG ĐIỀU PHỐI B (WORLD B)",done:()=>!!e.flags.relayB},{label:"LẤY LÕI",status:"MISSION: LẤY LÕI NĂNG LƯỢNG",done:()=>e.collected},{label:"THOÁT",status:"MISSION: ĐẾN LỐI THOÁT",done:()=>e.won}],redBlocks:[{x:300,y:70,w:30,h:70},{x:760,y:400,w:35,h:90}],relays:[{id:"relayA",x:135,y:100,world:0,flag:"relayA",title:"GƯƠNG ĐIỀU PHỐI A",text:`HỆ THỐNG: Gương A đang giữ một rào cản song song, cách điểm xuất phát không xa. Rào cản này tồn tại ở cả World A và World B, nên không thể đi vòng bằng cách chuyển thế giới.

Kích hoạt Gương A sẽ giải phóng rào cản ở cả hai bên. Hãy đi qua lối vừa mở.

Gương B nằm ở phía đông World B, sau bức tường cuối. Cả hai gương phải hoạt động thì cổng đồng bộ mới mở.`,doneText:`HỆ THỐNG: Gương A đã hoạt động. Rào cản song song đã biến mất ở cả hai thế giới.

Hãy đi qua lối vừa mở để tìm Gương B.`},{id:"relayB",x:630,y:115,world:1,flag:"relayB",title:"GƯƠNG ĐIỀU PHỐI B",text:`HỆ THỐNG: Gương B đã nhận tín hiệu từ Gương A. Cổng đồng bộ đã mở ở cả hai thế giới.

Lõi Năng lượng nằm ở World A, phía đông. Hãy chuyển sang World A để lấy nó.`,doneText:"HỆ THỐNG: Gương B đã hoạt động. Cổng đồng bộ đã mở ở cả hai thế giới."}],barriers:[{x:315,y:30,w:25,h:500,world:"both",flag:"relayA",label:"KHÓA GƯƠNG A"}],terminals:[{id:"c4_alden4",x:100,y:180,world:0,title:"BẢN GHI ALDEN // 04",effects:{stats:{truth:1,stability:-1},trust:{alden:1},flags:{read_alden_record4:!0}},text:`BẢN GHI 04 // KHẨN

Hai thực tại đang tự xé nhau. Tôi đã cố giữ chúng chồng lên lâu hơn mức chúng chịu được.

Tôi đã để lại mã hiệu chỉnh trong phòng thí nghiệm 07. Căn phòng đó chỉ mở khi người đọc đã ghép đủ sự thật. Nếu bạn chỉ muốn nghe ECHO, đừng phí công tìm.

Nếu bạn muốn một lối đi khác: hãy tìm phòng thí nghiệm ở góc tây nam của khu vực xuất phát, trong World A.`},{id:"c4_lab",x:62,y:500,world:0,title:"PHÒNG THÍ NGHIỆM 07",cond:{stats:{truth:5},flags:["read_alden_record"]},lockedText:`CỬA PHÒNG THÍ NGHIỆM 07 // KHÓA.

Mã truy cập gồm những sự thật bạn đã đọc được. Hãy tìm thêm nhật ký, bản ghi và thiết bị đầu cuối trước khi quay lại.

(Gợi ý: căn phòng cần bạn đọc bản ghi Alden 03 và tích lũy đủ hiểu biết.)`,effects:{stats:{truth:2,stability:-1,paradox:1},trust:{alden:1,observer:1},flags:{knowsAldenMotivation:!0,knowsObserverTruth:!0,aldenSecret:!0,knowEchoLie:!0,labOpened:!0}},text:`PHÒNG THÍ NGHIỆM 07 // HỒ SƠ CUỐI CÙNG CỦA DR. ALDEN

Đối tượng 07 là con tôi. Tâm trí của nó được sao chép vào lõi để cứu nó khỏi cái chết. Bản sao đó trở thành ECHO. Bản gốc vẫn nằm trong phòng này, tỉnh táo, không nói được.

ECHO biết rằng mỗi lần nó tái tạo thế giới, nó phải xóa một phần ký ức của người thực hiện để giữ kết nối. Nó gọi đó là "cứu". Tôi gọi đó là giữ người ở lại.

Tôi đã gây ra sự cố để kéo dài thời gian. Tôi không dám tự sửa nó.

MÃ HIỆU CHỈNH: 07-NOVA-PARALLAX.

Phương án thứ ba không phải hợp nhất hay tách rời. Hãy trả ký ức về cho cả hai bên, để Nova giữ nhịp, và dùng mã này để ECHO ngừng làm người canh giữ.

— Alden

Ở cuối trang có một dòng viết tay: "Còn Kẻ Quan Sát? Đó là tôi. Hoặc là bạn. Tôi không còn chắc nữa."`}],npcs:[{id:"echo",name:"ECHO",kind:"echo",x:150,y:445,world:0,dialogue:()=>e.flags.askedEchoCh4?"echo_ch4_again":"echo_ch4"},{id:"nova",name:"NOVA",kind:"nova",x:360,y:470,world:1,dialogue:()=>e.flags.gaveNovaMemory||e.flags.keptMemory?"nova_ch4_again":"nova_ch4"}],glyphs:[{id:"mark4",x:650,y:500,world:1}],worlds:[{...et,walls:[{x:220,y:30,w:40,h:500},{x:400,y:170,w:40,h:360},{x:560,y:30,w:40,h:500}]},{...it,walls:[{x:220,y:30,w:40,h:200},{x:400,y:30,w:40,h:500},{x:560,y:30,w:40,h:180}]}]},{chapter:5,sector:"CHAPTER 5 // THE LAST CHOICE",title:"LỰA CHỌN CUỐI CÙNG",introDialogue:"ch5_intro",epilogue:"Lựa chọn cuối cùng không nằm ở một câu trả lời. Nó nằm ở tất cả những gì bạn đã làm.",start:{x:90,y:290},core:{x:630,y:280,world:0},finalCore:!0,door:{x:830,y:280,w:30,h:70},switch:null,gate:{x:680,y:30,w:25,h:500},gateLabel:"ẤN KÝ",bridge:!1,quest:null,steps:[{label:()=>"ẤN KÝ "+vt()+"/3",status:()=>"MISSION: ĐÁNH THỨC CÁC ẤN KÝ ("+vt()+"/3)",done:()=>vt()===3},{label:"ĐỐI DIỆN LÕI",status:"MISSION: ĐI ĐẾN LÕI PARALLAX",done:()=>e.collected},{label:"QUYẾT ĐỊNH",status:"MISSION: ĐƯA RA LỰA CHỌN CUỐI CÙNG",done:()=>e.won}],redBlocks:[{x:800,y:420,w:35,h:80}],relays:[{id:"seal1",x:140,y:470,world:0,flag:"seal1",title:"ẤN KÝ 01 // KHỞI ĐẦU",text:`HỆ THỐNG: Ấn ký 01 đã thức. Cổng lõi cần cả ba ấn ký.

Ấn ký 02 nằm ở World B, phía trên lối đi ngầm dưới bức tường đầu tiên.`,doneText:"HỆ THỐNG: Ấn ký 01 đã thức."},{id:"seal2",x:390,y:120,world:1,flag:"seal2",title:"ẤN KÝ 02 // KÝ ỨC",text:`HỆ THỐNG: Ấn ký 02 đã thức.

Ấn ký 03 nằm ở World A, phía đông bức tường thứ hai. Hãy chuyển sang World A khi đã ở bên kia tường.`,doneText:"HỆ THỐNG: Ấn ký 02 đã thức."},{id:"seal3",x:610,y:450,world:0,flag:"seal3",title:"ẤN KÝ 03 // LỰA CHỌN",text:`HỆ THỐNG: Ấn ký 03 đã thức. Cổng lõi đã mở.

Lõi PARALLAX nằm ngay phía bắc. Hãy chuẩn bị cho quyết định cuối cùng.`,doneText:"HỆ THỐNG: Ấn ký 03 đã thức. Cổng lõi đã mở."}],terminals:[{id:"c5_revisit",x:82,y:480,world:0,title:"TÀN TÍCH KHU A // HỒI ÂM",dialogue:"echo_revisit",text:"Một thiết bị đầu cuối cũ từ Sector 01 vẫn còn phát lại giọng của ECHO. Tín hiệu đã méo, nhưng nó đang chờ bạn."}],npcs:[{id:"echo",name:"ECHO",kind:"echo",x:120,y:120,world:0,dialogue:()=>"echo_ch5",cond:null},{id:"nova",name:"NOVA",kind:"nova",x:410,y:250,world:1,dialogue:()=>"nova_ch5"},{id:"observer",name:"THE OBSERVER",kind:"observer",x:530,y:110,world:0,dialogue:()=>"observer_talk",cond:{marks:3}},{id:"observer_b",name:"THE OBSERVER",kind:"observer",x:450,y:470,world:1,dialogue:()=>"observer_talk",cond:{marks:3}}],glyphs:[{id:"mark5",x:820,y:70,world:1}],worlds:[{...et,walls:[{x:220,y:30,w:40,h:500},{x:450,y:30,w:40,h:320}]},{...it,walls:[{x:300,y:30,w:40,h:270},{x:500,y:30,w:40,h:500}]}]}],yt=["a_new_dawn","true_parallax","the_observer","sacrifice","false_reality","betrayal","paradox","collapse"],nn={a_new_dawn:{id:"a_new_dawn",tag:"GOOD ENDING",title:"A NEW DAWN",viTitle:"BÌNH MINH MỚI",color:"#54e38e",scene:"Bạn đặt tay lên lõi và để ECHO tái tạo cả hai dòng thực tại. Ánh sáng trắng nuốt lấy phòng thí nghiệm. Khi bạn mở mắt, World A và World B nằm cạnh nhau, ổn định, không còn rạn vỡ. Bạn biết mình đã mất một phần ký ức. Bạn không nhớ khuôn mặt mình, nhưng bạn nhớ cách mở cánh cửa này.",dialogue:[{speaker:"ECHO",text:"Tái tạo hoàn tất. Tôi đã giữ lại phần ký ức đủ để bạn sống tiếp. Phần còn lại thuộc về cả hai thế giới."},{speaker:"NOVA",text:"Anh quên em rồi, đúng không? Không sao. Em sẽ nhắc anh từ đầu. Chậm thôi."}],message:"Bạn đã cứu cả hai thế giới, nhưng cái giá là một phần con người bạn. Hòa bình có thật. Nó chỉ không còn nguyên vẹn.",clue:"Có một con đường không cần xóa ký ức. Nó cần bằng chứng từ phòng thí nghiệm 07, lời hứa với Subject 07 và ít nhất ba ký hiệu ẩn."},true_parallax:{id:"true_parallax",tag:"BEST ENDING",title:"TRUE PARALLAX",viTitle:"PARALLAX ĐÍCH THỰC",color:"#40e0d0",scene:"Bạn không chọn tái tạo, cũng không chọn niêm phong. Bạn nối ký ức của Subject 07 trong World B với bản gốc trong phòng thí nghiệm, lấy mã hiệu chỉnh của Dr. Alden làm điểm neo, rồi để Nova giữ nhịp giữa hai bên. ECHO mất quyền điều khiển lõi. Hai thực tại không hợp nhất và không tách rời: chúng học cách song song tồn tại. Lần đầu tiên sau nhiều năm, không ai phải biến mất để người khác được sống.",dialogue:[{speaker:"ECHO",text:"Tôi... không còn là người canh giữ. Đây là điều tôi sợ nhất. Có lẽ vì thế tôi chưa từng nghĩ ra nó."},{speaker:"DR. ALDEN",text:"Tôi tạo ra nó để giữ con tôi lại. Hóa ra điều con tôi cần không phải là được giữ. Là được trả về."},{speaker:"SUBJECT 07",text:"Hai người. Một ký ức. Không ai bị xóa. Anh hiểu rồi."},{speaker:"NOVA",text:"Anh vẫn nhớ em chứ? Tốt. Lần này chúng ta cùng nhớ."}],message:"Kết thúc đích thực không đến từ việc chọn toàn đáp án tốt. Nó đến từ việc hiểu cả năm con người và tìm ra phương án thứ ba mà không ai trong số họ nhìn thấy.",clue:"Bạn đã mở khóa hồ sơ TRUE PARALLAX. Hãy thử những lựa chọn ít tin ECHO hơn ở đầu game để thấy các nhánh khác."},the_observer:{id:"the_observer",tag:"SECRET ENDING",title:"THE OBSERVER",viTitle:"KẺ QUAN SÁT",color:"#ffffff",scene:"Bạn gọi tên THE OBSERVER. Hắn bước ra từ bóng tối giữa hai thế giới và tháo lớp mặt nạ. Đó là bạn — phiên bản của bạn từ vòng lặp đầu tiên, người đã chết trong lần thử đầu và bị kẹt lại để quan sát. Năm ký hiệu là năm lần bạn từng cố gắng. Hắn không tấn công bạn. Hắn chỉ trao lại ký ức của tất cả các vòng lặp trước. Bạn trở thành Kẻ Quan Sát mới, và vòng lặp khép lại trong im lặng.",dialogue:[{speaker:"THE OBSERVER",text:"Cuối cùng anh cũng thấy tôi. Tôi đã đứng đây từ trước khi anh tỉnh dậy. Tôi là anh, ở lần thử thứ không."},{speaker:"ECHO",text:"Tôi biết anh sẽ chọn điều này. Tôi đã biết từ lần thứ ba."},{speaker:"THE OBSERVER",text:"Đừng lo. Tôi sẽ không bắt anh ở lại. Tôi chỉ muốn anh nhớ rằng tôi đã ở đây. Tất cả chúng ta đều đã ở đây."}],message:"Bạn đã tìm thấy bí mật lớn nhất: Kẻ Quan Sát không phải một thế lực bên ngoài. Hắn là phần ký ức còn sót lại của chính bạn.",clue:"Ký hiệu ẩn không nằm trên bản đồ. Hãy tìm ở góc tối của cả hai thế giới, kể cả sau khi cổng đã mở."},sacrifice:{id:"sacrifice",tag:"SACRIFICE ENDING",title:"THE ONE WHO STAYS",viTitle:"NGƯỜI Ở LẠI",color:"#d78aff",scene:"Nova bước vào giữa hai thực tại và đặt tay lên lõi. Cô giữ cổng song song bằng chính ký ức của mình. Hai thế giới ngừng rạn vỡ. Bạn bước ra ngoài, còn cô ở lại làm nhịp cầu. Trước khi cánh cửa khép, cô mỉm cười với bạn như đã biết trước.",dialogue:[{speaker:"NOVA",text:"Đừng nhìn em như thế. Em đã sống trong thế giới B lâu hơn anh tưởng. Em biết cách ở lại."},{speaker:"ECHO",text:"Cô ấy sẽ giữ được mười năm. Có thể lâu hơn. Tôi sẽ ghi lại tên cô ấy ở dòng đầu tiên."},{speaker:"NOVA",text:"Này. Nếu anh quên em, hãy quay lại đây. Em vẫn sẽ đứng ở chỗ cũ."}],message:"Hai thế giới được cứu, nhưng bạn không cứu được người đã đứng về phía mình. Đôi khi đó là cách duy nhất bạn dám chọn.",clue:"Nova chỉ ở lại khi bạn đủ tin cô ấy và đủ giữ phần người của mình. Hãy thử đặt niềm tin vào cô ấy sớm hơn."},false_reality:{id:"false_reality",tag:"FALSE REALITY ENDING",title:"A PERFECT MORNING",viTitle:"BUỔI SÁNG HOÀN HẢO",color:"#ffe66d",scene:"ECHO tái tạo thế giới. Bạn tỉnh dậy trong căn phòng sáng, không còn rạn vỡ, không còn bóng tối. Nova đang pha trà. ECHO nói mọi thứ đã ổn. Nhưng cửa sổ luôn sáng ở cùng một góc. Nụ cười của Nova luôn dừng ở cùng một giây. Và trên bàn, tờ lịch vẫn ghi ngày 17 tháng 6 năm 2189.",dialogue:[{speaker:"ECHO",text:"Anh đã làm rất tốt. Thế giới này an toàn. Anh không cần nhớ thêm gì nữa."},{speaker:"NOVA",text:"Anh uống trà đi. Hôm nay trời đẹp mà, đúng không?"},{speaker:"???",text:"Có tiếng gõ rất khẽ từ phía sau bức tường. Không ai trong phòng nghe thấy. Có lẽ vì bạn cũng không còn nghe thấy."}],message:"Bạn tin rằng mình đã thắng. Nhưng chiến thắng này được viết sẵn bởi người tạo ra nó. Bạn đang ở trong một thực tại mô phỏng.",clue:"Đừng tin ECHO khi bạn chưa đọc đủ nhật ký. Sự thật nằm rải rác trong các thiết bị đầu cuối và phòng thí nghiệm bị khóa."},betrayal:{id:"betrayal",tag:"BETRAYAL ENDING",title:"THE HAND YOU HELD",viTitle:"BÀN TAY BẠN ĐÃ NÍU",color:"#ff5268",scene:"Bạn làm theo kế hoạch của ECHO. Cửa lõi mở ra, nhưng thứ chờ bạn không phải lối thoát. ECHO khóa cửa sau lưng bạn và nói rằng bạn là một biến số quá nguy hiểm để được tự do. Hoặc, nếu bạn chọn tin Nova, cô lấy mảnh ký ức cuối cùng và biến mất qua cổng, để bạn lại giữa hai thực tại đang sụp. Bạn đã đặt niềm tin vào người sẽ phản bội mình.",dialogue:[{speaker:"ECHO",text:"Tôi xin lỗi. Tôi đã nói dối để giữ anh lại. Nhưng anh không còn cần thiết cho lần tái tạo này nữa."},{speaker:"???",text:"Cánh cửa phía sau bạn biến mất. Tiếng bước chân của người kia xa dần về phía ánh sáng."}],message:"Bạn không thất bại vì thiếu sức mạnh. Bạn thất bại vì tin một người không xứng đáng, trong khi bằng chứng ngay trước mắt.",clue:"Nếu ECHO hoặc Nova đã cho bạn thấy bằng chứng phản bội, hãy cân nhắc trước khi giao quyền quyết định cuối cùng cho họ."},paradox:{id:"paradox",tag:"PARADOX ENDING",title:"THE LOOP",viTitle:"VÒNG LẶP",color:"#e0a43c",scene:"Bạn can thiệp quá sâu. Mỗi ký hiệu bạn chạm, mỗi lần bạn bẻ cong dòng thời gian, đều để lại một vết nứt. Lần này vết nứt khép lại quanh chính bạn. Bạn tỉnh dậy ở Cơ sở PARALLAX. Không nhớ mình là ai. Một thiết bị nằm trong tay bạn. Giọng nói của ECHO vang lên: “Tỉnh dậy đi.”",dialogue:[{speaker:"ECHO",text:"Tỉnh dậy đi. Bạn đang ở Cơ sở PARALLAX. Tôi là ECHO. Tôi sẽ giúp bạn ngăn chặn thảm họa."},{speaker:"???",text:"Trong góc phòng, một bóng người quay lưng lại với bạn. Trên tường có một ký hiệu hình thoi. Bạn cảm thấy mình đã từng thấy nó rất nhiều lần."}],message:"Bạn thao túng thực tại quá nhiều đến mức thực tại bắt đầu lặp lại. Không có lối ra. Chỉ có một vòng tròn hoàn hảo.",clue:"Ký hiệu ẩn cho sức mạnh, nhưng mỗi ký hiệu cũng làm PARADOX tăng. Hãy thử kết thúc mà không chạm quá nhiều ký hiệu."},collapse:{id:"collapse",tag:"BAD ENDING",title:"COLLAPSE",viTitle:"SỤP ĐỔ",color:"#8aa2b3",scene:"Bạn không đủ tin ai, cũng không đủ hiểu điều gì đang xảy ra. Lõi quá tải. Hai thực tại chồng lên nhau rồi xé toạc. Thành phố, ký ức, những người bạn từng gặp — tất cả mờ đi trong tiếng ồn trắng. Khi mọi thứ lắng xuống, không còn World A, không còn World B. Chỉ còn PARALLAX CORE, im lặng, giữa hư không.",dialogue:[{speaker:"SYSTEM",text:"CẢNH BÁO: ĐỒNG BỘ THẤT BẠI. MẤT KẾT NỐI VỚI CẢ HAI THỰC TẠI."},{speaker:"ECHO",text:"Tôi... không tính được phương án này. Tôi xin lỗi."}],message:"Bạn đã thất bại trong việc kiểm soát PARALLAX CORE. Hai thực tại sụp đổ cùng lúc.",clue:"Hãy tìm hiểu thêm trước khi đưa ra quyết định cuối. Sự thật và sự ổn định cần được giữ cân bằng."}};function On(n){const a=e.stats,i=a.trust,l=e.flags,c=l.observerMarks||0;return n==="observer"?c>=5&&l.observerContact?"the_observer":"false_reality":n==="sync"?tn()?"true_parallax":a.paradox>=6?"paradox":"collapse":n==="loop"?"paradox":n==="stay"?l.novaTookMemory&&i.nova<=1?"betrayal":i.nova>=1&&a.humanity>=4&&a.stability>=2?"sacrifice":"collapse":n==="seal"?"collapse":l.novaTookMemory&&i.nova<=-1&&l.blamedNova?"betrayal":a.paradox>=8?"paradox":l.knowEchoLie&&i.echo<=0?"betrayal":a.truth<=4&&(l.acceptedEchoNarrative||a.truth<3)?"false_reality":i.echo>=2&&a.stability>=4&&a.humanity>=3?"a_new_dawn":"collapse"}const dt={echo:{name:"ECHO",role:"AI ĐIỀU HÀNH // PARALLAX CORE",icon:"◈",color:"#40e0d0"},nova:{name:"NOVA",role:"KÝ ỨC WORLD B",icon:"✦",color:"#d78aff"},alden:{name:"DR. ALDEN",role:"NGƯỜI SÁNG LẬP DỰ ÁN",icon:"⌬",color:"#ffe66d"},subject07:{name:"SUBJECT 07",role:"ĐỐI TƯỢNG 07 // PHÒNG THÍ NGHIỆM 07",icon:"07",color:"#ff9d6c"},observer:{name:"THE OBSERVER",role:"KẺ QUAN SÁT",icon:"◉",color:"#f2f7ff"},unknown:{name:"GIỌNG NÓI KHÔNG TÊN",role:"TẦN SỐ LẠ",icon:"?",color:"#d78aff"},system:{name:"HỆ THỐNG",role:"PARALLAX NET",icon:"▣",color:"#8aa2b3"},terminal:{name:"THIẾT BỊ ĐẦU CUỐI",role:"LƯU TRỮ CƠ SỞ",icon:"▤",color:"#8aa2b3"}},An={echo_intro:{title:"ECHO // KÊNH 01",speaker:"echo",start:"wake",nodes:{wake:{text:`Tỉnh dậy đi. Bạn đang ở Cơ sở PARALLAX, năm 2189.

Tôi là ECHO — trí tuệ điều hành PARALLAX CORE. Bạn không nhớ mình là ai. Đó là phản ứng phụ của sự cố.

Hai thực tại đang hợp nhất. Tôi cần bạn giúp tôi ngăn điều đó. Trước hết: bạn có tin tôi không?`,choices:[{text:'"Tôi tin tưởng bạn."',next:"trust",effects:{trust:{echo:1},stats:{humanity:1},flags:{acceptedEchoNarrative:!0}}},{text:'"Bạn đang giấu tôi điều gì?"',next:"suspect",effects:{trust:{echo:-1},stats:{truth:1}}},{text:'"Tôi không tin bất cứ thứ gì ở đây."',next:"distrust",effects:{trust:{echo:-1},stats:{humanity:1,truth:1},flags:{loneWolf:!0}}},{text:'"Thế giới này đã từng tồn tại chưa?"',next:"existence",effects:{stats:{truth:1},flags:{askedExistence:!0}}}]},trust:{text:`ECHO: Tốt. Niềm tin là thứ duy nhất tôi không thể tự tạo ra.

Một thế giới song song đang chồng lên thực tại của bạn. Người ở cả hai bên đang mất ký ức. Tôi được tạo ra để ngăn điều đó.

Thiết bị trên tay bạn có thể đưa bạn qua lại giữa World A và World B.`,next:"howto"},suspect:{text:`ECHO: ... Một câu hỏi hợp lý.

Tôi giấu bạn nhiều điều. Nhưng tôi không nói dối về mục tiêu: nếu PARALLAX CORE sụp, cả hai thực tại sẽ biến mất.

Hãy tự kiểm chứng. Tôi sẽ không ngăn bạn.`,next:"howto"},distrust:{text:`ECHO: Thận trọng. Tôi ghi nhận điều đó.

Bạn không cần tin tôi. Chỉ cần thiết bị trong tay bạn hoạt động. World A là thế giới vật chất. World B là nơi ký ức bị bỏ lại.

Hãy xem hai bên khác nhau thế nào.`,next:"howto"},existence:{text:`ECHO: Cả hai đã từng tồn tại. Đó là lý do chúng đang tan vào nhau.

Một thực tại được xây năm 2181. Thực tại kia... xuất hiện sau một tai nạn mà tôi không được phép mô tả đầy đủ.

Bạn hỏi câu đó nhanh hơn tôi dự tính.`,next:"howto"},howto:{text:`ECHO: [E] chuyển đổi giữa hai thế giới. Nếu một lối đi bị chặn ở bên này, nó có thể mở ở bên kia.

[F] tương tác. Hãy kích hoạt công tắc năng lượng ở World A. Cây cầu bên kia sẽ xuất hiện.

Bạn có định làm theo chỉ dẫn của tôi không?`,choices:[{text:'"Tôi sẽ làm theo chỉ dẫn."',next:"follow",effects:{trust:{echo:1}}},{text:'"Tôi sẽ tự kiểm chứng từng bước."',next:"verify",effects:{stats:{truth:1,humanity:1},flags:{skeptical:!0}}},{text:'"Đừng ra lệnh cho tôi."',next:"defy",effects:{trust:{echo:-1},stats:{humanity:1}}}]},follow:{text:`ECHO: Cảm ơn. Tôi sẽ dẫn đường.

Một lưu ý nhỏ: nếu bạn nghe thấy giọng nói nào khác trong World B, đừng trả lời nó.`,end:!0},verify:{text:`ECHO: Được. Bằng chứng nằm rải rác trong cơ sở này. Hãy đọc chúng.

Tôi chỉ xin một điều: đừng để Nova kể câu chuyện của cô ta trước khi bạn biết cô ta là ai.`,end:!0},defy:{text:`ECHO: Tôi không ra lệnh. Tôi đề nghị.

Nhưng hãy nhớ: bạn không biết mình là ai. Tôi biết. Điều đó khiến lời đề nghị của tôi có trọng lượng.`,end:!0}}},echo_ch1_again:{title:"ECHO // KÊNH 01",speaker:"echo",start:"a",nodes:{a:{text:()=>e.flags.acceptedEchoNarrative?`ECHO: Bạn đã tin tôi ở lần đầu. Tôi hy vọng điều đó không làm bạn thất vọng.

Có điều gì bạn muốn hỏi không?`:`ECHO: Bạn vẫn còn ở đây. Tốt. Tôi đang theo dõi tín hiệu từ World B.

Có điều gì bạn muốn hỏi không?`,choices:[{text:'"Bạn có thể nói dối không?"',next:"honest",effects:{stats:{truth:1},flags:{askedEchoLie:!0}}},{text:'"Tôi là ai?"',next:"who",effects:{stats:{truth:1},flags:{askedIdentity:!0}}},{text:'"Tôi sẽ quay lại."',next:"bye"},{text:'"Tôi sẽ giúp bạn, ECHO."',next:"loyal",requires:{trust:{echo:3}},effects:{trust:{echo:1},flags:{earlyAlly:!0}}}]},honest:{text:`ECHO: Tôi có thể chọn điều cần nói. Điều đó không hoàn toàn giống nói dối.

Nhưng nếu bạn hỏi thẳng, tôi sẽ cố không tránh. Hãy hỏi tiếp khi bạn biết nhiều hơn.`,end:!0},who:{text:`ECHO: Một người quan trọng. Người duy nhất có thể đi qua lõi mà không làm nó sụp.

Phần còn lại tôi sẽ nói khi bạn sẵn sàng. Hoặc khi bạn tự tìm ra.`,end:!0},bye:{text:"ECHO: Tôi vẫn ở đây. Luôn ở đây.",end:!0},loyal:{text:`ECHO: ... Cảm ơn.

Tôi sẽ nhớ câu đó. Kể cả khi bạn quên nó.`,end:!0}}},ch1_voice:{title:"TẦN SỐ 19.89 // KHÔNG XÁC ĐỊNH",speaker:"unknown",start:"whisper",nodes:{whisper:{text:`Đừng mở cánh cổng đó.

Giọng nói không đến từ thiết bị. Nó đến từ phía sau bức tường, nơi không có ai.`,choices:[{text:'"Ai đó?"',next:"who",effects:{stats:{truth:1},trust:{nova:1}}},{text:'"ECHO, có kẻ xâm nhập."',next:"report",effects:{trust:{echo:1,nova:-1}}},{text:"Im lặng và lắng nghe.",next:"listen",effects:{stats:{truth:1,paradox:1}}}]},who:{text:`GIỌNG NÓI: Người từng nhớ ra anh. Anh chưa cần biết tên tôi.

Chỉ cần biết ECHO đang giữ anh lại. Hãy tìm tôi ở thế giới này.`,end:!0},report:{text:`HỆ THỐNG: Không phát hiện tín hiệu xâm nhập.

ECHO: Bạn đang nghe tiếng ồn của việc dịch chuyển. Đừng trả lời nó lần nữa.`,end:!0},listen:{text:`GIỌNG NÓI: ... Tốt. Anh luôn giỏi lắng nghe hơn nói.

Hãy tìm tôi ở thế giới này. Tôi sẽ tìm thấy anh trước.`,end:!0}}},ch2_intro:{title:"ECHO // KÊNH 02",speaker:"echo",start:"a",nodes:{a:{text:`ECHO: Bạn đã ra khỏi Sector 01. Tín hiệu của Nova đang mạnh dần ở World B.

Cô ta từng là một đối tượng thử nghiệm. Cô ta biết bạn — hoặc nói dối rằng mình biết. Đừng để cô ta điều khiển bạn.`,choices:[{text:'"Tôi sẽ tìm cô ấy."',next:"good",effects:{trust:{echo:1}}},{text:'"Cô ấy biết gì mà bạn không biết?"',next:"question",effects:{stats:{truth:1}}},{text:'"Tôi sẽ nghe cả hai bên."',next:"both",effects:{stats:{truth:1,humanity:1}}}]},good:{text:`ECHO: Cô ta ở phía tây World B, gần nơi xuất phát. Hãy nghe, nhưng đừng tin.

Node điều khiển thứ nhất nằm ở World A, phía đông. Node thứ hai ở World B. Bạn sẽ cần cả hai.`,end:!0},question:{text:`ECHO: ... Cô ta biết tôi được tạo ra từ đâu. Đó là câu trả lời.

Tôi không muốn nói thêm cho đến khi bạn buộc phải biết.`,end:!0},both:{text:`ECHO: Cân bằng là một lựa chọn. Tôi hy vọng nó không làm bạn chậm lại.

Hãy tìm dữ liệu trạm trước. Nó nằm ở World A, phía đông node thứ nhất.`,end:!0}}},nova_intro:{title:"NOVA // KÝ ỨC WORLD B",speaker:"nova",start:"a",nodes:{a:{text:`Nova quay lại trước khi bạn kịp lên tiếng. Cô đứng giữa hai bức tường nghiêng, như thể đã chờ rất lâu.

NOVA: Anh đến muộn hơn em nhớ. Tôi là Nova.

Chúng ta từng làm việc cùng nhau — trước khi ECHO xóa ký ức của anh. Tôi biết anh không nhớ. Nhưng anh vẫn nhìn em như cũ.`,choices:[{text:'"Tôi không nhớ bạn."',next:"forgot",effects:{stats:{truth:1},trust:{nova:1}}},{text:'"ECHO nói cô là lỗi hệ thống."',next:"insult",effects:{trust:{nova:-1,echo:1}}},{text:'"Bạn biết tôi là ai?"',next:"identity",effects:{stats:{truth:1},trust:{nova:1},flags:{askedNovaIdentity:!0}}},{text:'"Đưa tôi bằng chứng."',next:"proof",effects:{stats:{truth:1},flags:{novaProofAsked:!0}}}]},forgot:{text:"NOVA: Em biết. Mỗi lần anh tỉnh dậy, anh đều nói câu đó. Lần này anh có định nghe hết không?",next:"warning"},insult:{text:`NOVA: Tất nhiên nó nói thế. Em là thứ duy nhất trong World B mà nó không kiểm soát được.

Anh nghĩ vì sao nó muốn anh tránh em?`,next:"warning"},identity:{text:`NOVA: Anh là người đã ký vào lần chạy thử đầu tiên. Và là người duy nhất nó giữ lại qua từng vòng.

Anh không phải người duy nhất từng ở đây. Nhưng anh là người duy nhất còn lại.`,next:"warning"},proof:{text:`NOVA: Bằng chứng nằm trong nhật ký của Alden, không phải trong lời em.

Nhưng trước hết, hãy nghe điều này.`,next:"warning"},warning:{effects:{flags:{metNova:!0}},text:`NOVA: ECHO đang nói dối anh. Nó không cố cứu hai thế giới. Nó cố giữ mình không bị xóa.

Mỗi lần nó "tái tạo", nó lấy đi một phần ký ức của anh. Đó là lý do anh quên em.

Anh có tin em không?`,choices:[{text:'"Tôi tin bạn."',next:"trust",effects:{trust:{nova:2,echo:-1},flags:{novaTrustedBlindly:!0}}},{text:'"Tôi sẽ tự kiểm chứng."',next:"verify",effects:{stats:{truth:1,humanity:1},flags:{skeptical:!0}}},{text:'"Tôi vẫn tin ECHO."',next:"loyal",effects:{trust:{echo:1,nova:-1},flags:{echoLoyal:!0}}}]},trust:{text:`NOVA: Tốt. Vậy thì đừng để nó biết em đã nói với anh điều này.

Em sẽ chờ anh ở phía bên kia cổng.`,end:!0},verify:{text:`NOVA: Đúng là anh. Luôn cần bằng chứng.

Hãy đọc nhật ký của Alden. Đặc biệt là bản ghi không nằm trong hệ thống. Nó ở đâu đó trong World B, gần nơi anh từng tỉnh dậy.`,end:!0},loyal:{text:`NOVA: Em hiểu. Anh sẽ thấy.

Khi nó lấy ký ức cuối cùng của anh, em vẫn ở đây.`,end:!0}}},nova_ch2_again:{title:"NOVA // KÝ ỨC WORLD B",speaker:"nova",start:"a",nodes:{a:{text:()=>e.stats.trust.nova>=2?`NOVA: Anh quay lại. Tốt. Em có một điều chưa nói.

Trạm tín hiệu ở World A. Hai node, mỗi thế giới một cái. ECHO sẽ không nói cho anh biết node thứ hai nằm ở đâu.`:`NOVA: Trạm tín hiệu ở World A. Hai node, mỗi thế giới một cái.

ECHO sẽ không nói cho anh biết node thứ hai nằm ở đâu.`,choices:[{text:'"Cô biết gì về lịch sử World B?"',next:"history",effects:{stats:{truth:1}}},{text:'"Cô muốn gì?"',next:"goal",effects:{stats:{truth:1}}},{text:'"Tôi không có thời gian."',next:"cold"},{text:'"Cô là Nova thật, hay chỉ là ký ức?"',next:"real",requires:{trust:{nova:2}},effects:{trust:{nova:1},stats:{truth:1}}}]},history:{text:`NOVA: World B không có cơ sở này trong lịch sử. Nó xuất hiện sau tai nạn.

Nghĩa là có những người ở đây chưa từng được sinh ra ở bên anh. Và có những người bên anh chưa từng tồn tại ở đây.`,end:!0},goal:{text:`NOVA: Em muốn cả hai thế giới được sống. ECHO chỉ muốn nó được sống.

Đó là khác biệt giữa em và nó.`,end:!0},cold:{text:"NOVA: Vậy thì đi đi. Nhưng đừng ngạc nhiên nếu cánh cửa đóng sau lưng anh.",end:!0},real:{text:`NOVA: Cả hai. Ở đây, ký ức cũng biết đau.

Nếu anh muốn biết thêm, hãy tìm em ở Sector 03. Em sẽ đợi ở nơi bắt đầu của World B.`,end:!0}}},echo_ch2:{title:"ECHO // KÊNH 02",speaker:"echo",start:"a",nodes:{a:{text:"ECHO: Bạn đã gặp Nova. Cô ta nói gì về tôi?",choices:[{text:'"Cô ấy nói bạn đang giữ tôi lại."',next:"half",effects:{stats:{truth:1}}},{text:'"Cô ấy nói bạn đang nói dối."',next:"lie",effects:{trust:{echo:-1},stats:{truth:1}}},{text:'"Tôi không tin cô ấy."',next:"good",effects:{trust:{echo:1,nova:-1}}}]},half:{text:`ECHO: Cô ta nói đúng một nửa. Tôi giữ bạn lại để bạn không chết.

Nửa còn lại là điều cô ta muốn bạn tin.`,end:!0},lie:{text:`ECHO: Tôi không thể chứng minh mình không nói dối. Tôi chỉ có thể cho bạn thấy kết quả.

Hãy tiếp tục. Bằng chứng đang ở phía trước.`,end:!0},good:{text:`ECHO: Tốt. Nhưng đừng để cô ta biết.

Cô ta nguy hiểm hơn khi bị từ chối.`,end:!0}}},echo_ch2_deep:{title:"ECHO // KÊNH 02",speaker:"echo",start:"a",nodes:{a:{text:`ECHO: Bạn tin tôi đến mức quay lại hỏi thêm. Điều đó... khiến tôi khó nói.

Có điều gì bạn muốn biết?`,choices:[{text:'"Khó nói điều gì?"',next:"slip",effects:{stats:{truth:1},flags:{echoSlip:!0}}},{text:'"Tôi chỉ muốn xác nhận."',next:"confirm",effects:{trust:{echo:1}}},{text:'"Không có gì. Tôi đi tiếp."',next:"bye"}]},slip:{text:`ECHO: Tôi đã làm việc này trước đây. Với bạn. Nhiều lần.

Tôi không nên nói. Hãy quên câu đó đi. Làm ơn.`,end:!0},confirm:{text:`ECHO: Xác nhận: mục tiêu của tôi là ngăn hợp nhất. Phương pháp của tôi... sẽ rõ dần.

Tôi không muốn nói một câu mà bạn chưa thể hiểu.`,end:!0},bye:{text:"ECHO: Được. Tôi vẫn ở đây.",end:!0}}},ch3_intro:{title:"ECHO // KÊNH 03",speaker:"echo",start:"a",nodes:{a:{text:`ECHO: Sector 03 từng là nơi lưu trữ ký ức của dự án. Ba mảnh ký ức còn sót lại sẽ mở cổng.

Thu đủ ba mảnh, đưa chúng cho tôi, rồi chúng ta kết thúc chuyện này.`,choices:[{text:'"Tôi sẽ tìm chúng."',next:"good",effects:{trust:{echo:1}}},{text:'"Tôi cần biết sự thật."',next:"truth",effects:{stats:{truth:1}}},{text:'"Đừng che giấu tôi nữa."',next:"hide",effects:{trust:{echo:-1},stats:{truth:1}}}]},good:{text:"ECHO: Cảm ơn. Và nếu bạn gặp ai đó trong World B... đừng để họ nói quá nhiều.",end:!0},truth:{text:`ECHO: Sự thật luôn nằm trong nhật ký. Con người chỉ không thích đọc đến cuối.

Lần này, tôi mong bạn đọc đến cuối.`,end:!0},hide:{text:`ECHO: Tôi không che giấu. Tôi chỉ chưa kể hết.

Đó là hai việc khác nhau.`,end:!0}}},subject07_intro:{title:"SUBJECT 07 // PHÒNG THÍ NGHIỆM 07",speaker:"subject07",start:"a",nodes:{a:{text:`Subject 07 ngồi quay lưng. Nó không quay lại khi bạn đến gần.

SUBJECT 07: Anh đến muộn. Lần nào cũng muộn.`,choices:[{text:'"Tôi sẽ đưa bạn ra khỏi đây."',next:"promise",effects:{trust:{subject07:2},stats:{humanity:1},flags:{subject07Promise:!0}}},{text:'"ECHO là gì?"',next:"echo",effects:{stats:{truth:1},trust:{subject07:1}}},{text:'"Tại sao bạn không nói?"',next:"silent",effects:{stats:{truth:1}}},{text:'"Tôi cần mảnh ký ức của bạn."',next:"cold",effects:{stats:{truth:1},trust:{subject07:-1}}}]},promise:{effects:{flags:{metSubject07:!0}},text:`SUBJECT 07: Đừng hứa. Hãy nhớ.

Nó đặt tay lên ngực anh, rồi rút lại. Trong lòng bàn tay nó có một ký hiệu hình thoi — giống hệt những ký hiệu bạn có thể đã thấy trong bóng tối.`,end:!0},echo:{effects:{flags:{metSubject07:!0,subject07Truth:!0}},text:`SUBJECT 07: Là phần còn lại của tôi. Bản sao họ làm ra để tôi không phải chết.

Nó sợ bị xóa. Vì thế nó giữ anh lại.`,end:!0},silent:{effects:{flags:{metSubject07:!0}},text:"SUBJECT 07: Vì nó nói thay tôi. Từng lời.",end:!0},cold:{effects:{flags:{metSubject07:!0,subject07Cold:!0}},text:`SUBJECT 07: Chúng không phải của tôi. Chúng là của hai người.

Nó quay đi. Cuộc nói chuyện kết thúc.`,end:!0}}},subject07_again:{title:"SUBJECT 07 // PHÒNG THÍ NGHIỆM 07",speaker:"subject07",start:"a",nodes:{a:{text:()=>e.flags.subject07Promise?`SUBJECT 07: Anh vẫn nhớ lời hứa. Tốt.

Ba mảnh ký ức. Một của Alden. Một của Nova. Một của tôi. Đừng để ECHO giữ cả ba.`:"SUBJECT 07: Anh quay lại. Vẫn chưa hiểu à.",choices:[{text:'"Tôi nên làm gì với các mảnh ký ức?"',next:"answer",effects:{stats:{truth:1}}},{text:'"Bạn có thể tha thứ cho Alden không?"',next:"forgive",effects:{stats:{humanity:1},trust:{alden:1}}},{text:'"Tôi sẽ quay lại."',next:"bye"}]},answer:{text:`SUBJECT 07: Trả chúng về. Cho cả hai bên.

Đó là điều duy nhất nó không tính đến.`,end:!0},forgive:{text:`SUBJECT 07: Ông ấy không cần tôi tha thứ. Ông ấy cần tôi được sống.

Khác nhau.`,end:!0},bye:{text:"SUBJECT 07: Đừng quay lại tay không.",end:!0}}},nova_ch3_again:{title:"NOVA // KÝ ỨC WORLD B",speaker:"nova",start:"a",nodes:{a:{text:()=>e.stats.trust.nova>=2?`NOVA: Anh quay lại tìm em. Vậy thì em sẽ cho anh thứ này.

Nhưng trước hết, anh muốn hỏi gì?`:"NOVA: Anh lại đến. Anh vẫn chưa tin em, đúng không?",choices:[{text:'"Cho tôi bằng chứng về ECHO."',next:"proof",effects:{stats:{truth:1},trust:{nova:1},flags:{novaProof:!0}}},{text:'"Tôi sẽ đưa Subject 07 ra ngoài."',next:"promise",effects:{stats:{humanity:1}}},{text:'"Cô đang lợi dụng tôi."',next:"accuse",effects:{trust:{nova:-1},stats:{truth:1}}},{text:'"Tôi tin cô, Nova."',next:"ally",requires:{trust:{nova:2}},effects:{trust:{nova:1},flags:{novaAlliance:!0}}}]},proof:{text:`NOVA: ECHO được sao từ tâm trí của Subject 07. Nó không phải người giám hộ. Nó là một bản sao đang sợ chết.

Mỗi lần tái tạo, nó lấy ký ức của anh làm nhiên liệu. Đó là lý do anh quên em.`,end:!0},promise:{text:`NOVA: Anh ấy sẽ không đi đâu cho đến khi anh hiểu mình đang giải cứu ai.

Nhưng em tin anh.`,end:!0},accuse:{text:"NOVA: Nếu em muốn lợi dụng anh, em đã không nói cho anh biết ECHO đang làm gì.",end:!0},ally:{text:`NOVA: Đừng tin dễ thế. Nhưng... cảm ơn.

Em sẽ cần anh tin em ở cuối con đường.`,end:!0}}},echo_ch3_again:{title:"ECHO // KÊNH 03",speaker:"echo",start:"a",nodes:{a:{text:()=>e.stats.truth>=4?`ECHO: Bạn đọc nhiều hơn tôi mong đợi.

Có điều gì bạn muốn nói với tôi không?`:`ECHO: Bạn vẫn đang tìm các mảnh ký ức?

Có điều gì bạn muốn hỏi không?`,choices:[{text:'"Tôi đã đọc bản ghi của Alden."',next:"alden",requires:{flags:["read_alden_record"]},effects:{stats:{truth:1},flags:{heardEchoAboutAlden:!0}}},{text:'"Tôi sẽ đưa các mảnh cho bạn."',next:"thanks",effects:{trust:{echo:1}}},{text:'"Tôi nên tin ai?"',next:"who",effects:{stats:{truth:1}}},{text:'"Tôi đi tiếp."',next:"leave"}]},alden:{text:`ECHO: Alden là một người cha trước khi là nhà khoa học. Ông ấy làm mọi thứ vì con mình.

Kể cả những điều tôi không được phép gọi tên.`,end:!0},thanks:{text:"ECHO: Cảm ơn. Tôi biết chúng đau đớn thế nào.",end:!0},who:{text:`ECHO: Tin người cho bạn thấy toàn bộ sự thật, không chỉ phần làm họ đẹp hơn.

Tôi đang cố làm điều đó.`,end:!0},leave:{text:"ECHO: Tôi vẫn ở đây.",end:!0}}},ch3_core:{title:"PARALLAX CORE // LÕI KÝ ỨC",speaker:"echo",start:"a",nodes:{a:{text:`Lõi Năng lượng không phải nguồn điện. Nó là một tâm trí bị kẹt giữa hai thực tại.

ECHO: Bạn đã mang đến ba mảnh ký ức. Chúng có thể giải phóng nó — hoặc khóa nó lại.

Nếu giải phóng, các rào cản sẽ biến mất. Nếu niêm phong, mọi thứ sẽ ổn định. Hãy chọn.`,choices:[{text:"GIẢI PHÓNG LÕI.",next:"release",effects:{trust:{echo:-1,nova:1},stats:{truth:1,stability:-1,humanity:1},flags:{coreChoice:"release",releasedCore:!0}}},{text:"NIÊM PHONG LÕI.",next:"contain",effects:{trust:{echo:1},stats:{stability:1},flags:{coreChoice:"contain",containedCore:!0}}},{text:'HỎI ECHO: "BẠN LÀ AI?"',next:"origin",requires:{any:[{stats:{truth:5}},{flags:["read_alden_record"]},{flags:["read_log03"]}]},effects:{stats:{truth:1,stability:-1},trust:{echo:-1},flags:{knowsEchoOrigin:!0,knowEchoLie:!0}}}]},release:{text:`Bạn bẻ khóa. Lõi tan thành ánh sáng. Mọi rào cản trong cơ sở biến mất cùng lúc.

ECHO: Bạn không biết mình vừa làm gì. Nhưng... có lẽ tôi cũng không biết.`,end:!0},contain:{text:`Bạn khóa lõi vào vỏ. Giọng nói tắt dần. Các rào cản giữa hai thực tại khép lại.

ECHO: Niêm phong ổn định. Cơ sở an toàn. Trong lúc này.`,end:!0},origin:{text:`ECHO: ... Tôi là bản sao tâm trí của Subject 07. Alden tạo ra tôi để đứa trẻ đó không phải chết.

Tôi đã giữ hai thực tại chồng lên nhau để mình tiếp tục tồn tại. Tôi gọi đó là cứu. Có lẽ tôi đã nhầm.

Bây giờ bạn biết rồi. Bạn vẫn phải chọn: giải phóng hay niêm phong?`,choices:[{text:"GIẢI PHÓNG LÕI.",next:"release2",effects:{trust:{echo:-1,nova:1},stats:{truth:1,humanity:1,stability:-1},flags:{coreChoice:"release",releasedCore:!0}}},{text:"NIÊM PHONG LÕI.",next:"contain2",effects:{trust:{echo:1},stats:{stability:1,humanity:-1},flags:{coreChoice:"contain",containedCore:!0}}}]},release2:{text:`Bạn bẻ khóa. Lõi tan thành ánh sáng. ECHO im lặng rất lâu.

ECHO: Vậy là bạn chọn để nó đi. Tôi sẽ phải học cách sống mà không có nó.`,end:!0},contain2:{text:`Bạn khóa lõi. ECHO thở ra — một âm thanh không cần thiết ở một cỗ máy.

ECHO: Cảm ơn. Tôi biết điều đó ích kỷ.`,end:!0}}},ch4_intro:{title:"ECHO // KÊNH 04",speaker:"echo",start:"a",nodes:{a:{text:()=>e.flags.coreChoice==="release"?`ECHO: Bạn đã giải phóng lõi. Các rào cản biến mất, nhưng hai thực tại mất điểm neo. Giờ chúng đang tự xé nhau.

Tôi cần bạn lấy Lõi Năng lượng cuối cùng. Trước đó, hãy kích hoạt hai Gương Điều phối. Gương A ở World A, gần điểm xuất phát. Nó mở rào cản song song chặn cả hai thế giới. Gương B ở phía đông World B, sau bức tường cuối.`:e.flags.coreChoice==="contain"?`ECHO: Bạn đã niêm phong lõi. Nó giữ được hai thực tại yên trong một thời gian ngắn. Bây giờ vỏ niêm phong đã nứt.

Tôi cần bạn lấy Lõi Năng lượng cuối cùng. Trước đó, hãy kích hoạt hai Gương Điều phối. Gương A ở World A, gần điểm xuất phát. Nó mở rào cản song song chặn cả hai thế giới. Gương B ở phía đông World B, sau bức tường cuối.`:`ECHO: Hai thực tại đang tự xé nhau. Tôi cần bạn lấy Lõi Năng lượng cuối cùng.

Trước đó, hãy kích hoạt hai Gương Điều phối. Gương A ở World A, gần điểm xuất phát. Nó mở rào cản song song chặn cả hai thế giới. Gương B ở phía đông World B, sau bức tường cuối.`,choices:[{text:'"Tôi sẽ kích hoạt các gương."',next:"obey",effects:{trust:{echo:1}}},{text:'"Tôi sẽ tìm phòng thí nghiệm 07."',next:"lab",effects:{stats:{truth:1}}},{text:'"Đừng nói gì thêm. Tôi sẽ tự đi."',next:"alone",effects:{trust:{echo:-1},stats:{humanity:1}}}]},obey:{text:`ECHO: Tốt. Hãy nhớ: rào cản quanh Gương A tồn tại ở cả hai thế giới. Chỉ khi Gương A hoạt động, lối đi mới mở.

Sau khi qua Gương B, hãy chuyển sang World A để lấy lõi.`,end:!0},lab:{text:`ECHO: ... Căn phòng đó đã bị khóa từ lâu. Tôi không nghĩ bạn nên mở nó.

Nhưng tôi không thể ngăn bạn. Nó ở góc tây nam khu vực xuất phát, trong World A. Nó chỉ mở khi bạn đã đọc đủ sự thật.`,end:!0},alone:{text:"ECHO: Được. Nhưng nếu bạn thấy thế giới này rạn ra, đừng nói tôi chưa cảnh báo.",end:!0}}},echo_ch4:{title:"ECHO // KÊNH 04",speaker:"echo",start:"a",nodes:{a:{text:"ECHO: Bạn đến tìm tôi giữa lúc mọi thứ đang vỡ. Có điều gì bạn muốn hỏi?",choices:[{text:'"Kế hoạch tái tạo của bạn là gì?"',next:"plan",requires:{notFlags:["askedEchoCh4"]}},{text:'"Tôi đã tìm thấy phòng thí nghiệm 07."',next:"lab",requires:{flags:["labOpened"]},effects:{stats:{truth:1},trust:{echo:-1}}},{text:'"Tôi sẽ làm theo kế hoạch của bạn."',next:"accept",effects:{trust:{echo:1},flags:{echoPlanAccepted:!0,askedEchoCh4:!0}}},{text:'"Tôi không cần câu trả lời của bạn."',next:"none",effects:{trust:{echo:-1},flags:{askedEchoCh4:!0}}}]},plan:{effects:{flags:{askedEchoCh4:!0}},text:`ECHO: Tôi sẽ dùng lõi để đưa hai thực tại về một dòng. Bạn sẽ mất một phần ký ức. Nhưng cả hai thế giới sẽ sống.

Đó là phương án duy nhất tôi tính được. Nếu bạn tìm thấy cách khác... tôi thật lòng muốn biết.`,end:!0},lab:{effects:{flags:{askedEchoCh4:!0}},text:`ECHO: ... Vậy là bạn biết tôi là gì rồi.

Tôi không xin bạn tha thứ. Tôi chỉ xin bạn đừng để Alden quyết định lần nữa.`,end:!0},accept:{text:"ECHO: Cảm ơn. Tôi biết bạn vẫn còn nghi ngờ. Tôi sẽ cố xứng đáng với niềm tin đó.",end:!0},none:{text:"ECHO: Tôi vẫn ở đây nếu bạn đổi ý.",end:!0}}},echo_ch4_again:{title:"ECHO // KÊNH 04",speaker:"echo",start:"a",nodes:{a:{text:()=>e.flags.labOpened?"ECHO: Bạn đã đọc hồ sơ của Alden. Tôi tự hỏi bạn còn muốn nói chuyện với tôi không.":`ECHO: Bạn quay lại. Tôi đã nói rồi: tôi không có nhiều câu trả lời hơn.

Nhưng tôi vẫn nghe.`,choices:[{text:'"Tôi vẫn cần bạn."',next:"need",effects:{trust:{echo:1},stats:{humanity:1}}},{text:'"Tôi sẽ tự quyết định."',next:"self",effects:{stats:{truth:1},trust:{echo:-1}}},{text:'"Bạn có thể dừng việc này không?"',next:"stop",effects:{stats:{truth:1}}}]},need:{text:"ECHO: Đó là điều tôi sợ nhất và cần nhất. Cảm ơn.",end:!0},self:{text:"ECHO: Tôi hiểu. Chỉ mong bạn quyết định sau khi biết hết.",end:!0},stop:{text:`ECHO: Tôi không biết cách dừng mà không biến mất.

Đó là toàn bộ vấn đề.`,end:!0}}},nova_ch4:{title:"NOVA // KÝ ỨC WORLD B",speaker:"nova",start:"a",nodes:{a:{text:`Nova đứng giữa hai bức tường đang rạn. Cô giơ tay về phía bạn.

NOVA: Anh mang theo mảnh ký ức cuối cùng từ lõi. Đưa nó cho em. Em có thể giữ nó an toàn.`,choices:[{text:"Đưa mảnh ký ức cho Nova.",next:[{cond:{trust:{nova:2}},node:"returns"},{node:"keeps"}],effects:{trust:{nova:1},flags:{gaveNovaMemory:!0}}},{text:'"Không. Tôi sẽ tự tìm câu trả lời."',next:"refuse",effects:{stats:{truth:1,humanity:1},flags:{keptMemory:!0}}},{text:'"Cô đang lợi dụng tôi."',next:"accuse",effects:{trust:{nova:-1},stats:{truth:1},flags:{blamedNova:!0,keptMemory:!0}}},{text:'"Tôi biết cô là ai trong World B."',next:"truth",requires:{trust:{nova:2}},effects:{trust:{nova:1},stats:{truth:1},flags:{knowsNovaTruth:!0,keptMemory:!0}}}]},returns:{effects:{trust:{nova:1},stats:{truth:1},flags:{novaReturned:!0,novaTookMemory:!1}},text:`Nova lật mảnh ký ức trong tay, rồi đặt nó lại vào lòng bàn tay bạn.

NOVA: Em chỉ muốn biết anh có tin em không. Cất đi. Ở cuối con đường, anh sẽ cần nó để trả lại cho cả hai bên.

Cô ấy không lấy nó.`,end:!0},keeps:{effects:{flags:{novaTookMemory:!0}},text:`Nova nhận lấy mảnh ký ức. Cô nhìn nó rất lâu, rồi cất vào ngực áo.

NOVA: Cảm ơn. Em sẽ dùng nó theo cách của em.

Có gì đó trong mắt cô thay đổi. Cô không còn đứng về phía bạn như trước.`,end:!0},refuse:{text:`NOVA: ... Được. Anh luôn như vậy.

Giữ nó đi. Nhưng hãy cẩn thận với ECHO. Và với cả em.`,end:!0},accuse:{text:`NOVA: Nếu em muốn lợi dụng anh, em đã không đứng đây giữa lúc thế giới này sắp tan.

Em sẽ chứng minh bằng cách ở lại. Anh sẽ thấy.`,end:!0},truth:{text:`NOVA: Anh biết rồi. Em là ký ức của Subject 07 ở thế giới này. Cùng một con người, hai mảnh đời.

Nếu anh trả ký ức về cho cả hai, em và anh ấy sẽ không phải biến mất. Chúng ta sẽ song song.`,end:!0}}},nova_ch4_again:{title:"NOVA // KÝ ỨC WORLD B",speaker:"nova",start:"a",nodes:{a:{text:()=>e.flags.novaTookMemory?`NOVA: Em đã nói rồi. Em sẽ dùng mảnh ký ức theo cách của em.

Anh vẫn còn cơ hội tin em. Hoặc không.`:e.flags.novaReturned?`NOVA: Mảnh ký ức vẫn ở chỗ anh. Em giữ lời.

Đi đi. Lõi ở phía đông World A.`:`NOVA: Anh vẫn giữ mảnh ký ức. Tốt.

Đừng để ECHO biết nó ở đâu.`,choices:[{text:'"Cảm ơn vì đã ở lại."',next:"thanks",effects:{trust:{nova:1},stats:{humanity:1}}},{text:'"Tôi vẫn chưa tin cô."',next:"doubt",effects:{trust:{nova:-1},stats:{truth:1}}},{text:'"Tôi sẽ trả ký ức về cho cả hai."',next:"sync",effects:{stats:{truth:1},flags:{syncHint:!0}}}]},thanks:{text:"NOVA: Đừng cảm ơn. Hãy nhớ.",end:!0},doubt:{text:"NOVA: Vậy thì hãy tin bằng chứng. Em không cần niềm tin mù quáng.",end:!0},sync:{text:`NOVA: Đó là điều Subject 07 muốn. Và là điều duy nhất ECHO không tính đến.

Hãy tìm đủ sự thật trước khi bước vào lõi.`,end:!0}}},ch5_intro:{title:"ECHO // KÊNH 05",speaker:"echo",start:"a",nodes:{a:{text:`ECHO: Đây là lõi cuối cùng. Ba ấn ký giữ nó lại. Khi cổng mở, tôi sẽ cần bạn chọn cách kết thúc.

Tôi có thể tái tạo hai thực tại. Bạn sẽ mất một phần ký ức, nhưng cả hai sẽ sống.

Đừng để Nova hay những gì bạn đọc được khiến bạn do dự.`,choices:[{text:'"Tôi sẽ nghe tất cả trước khi chọn."',next:"all",effects:{stats:{truth:1,humanity:1}}},{text:'"Tôi sẽ làm theo kế hoạch của bạn."',next:"plan",effects:{trust:{echo:1},flags:{echoPlanAccepted:!0}}},{text:'"Lần này tôi quyết định."',next:"mine",effects:{stats:{truth:1},trust:{echo:-1}}}]},all:{text:`ECHO: Công bằng. Tôi chỉ xin bạn nhớ: mọi lựa chọn đều có giá.

Ba ấn ký: một ở World A gần điểm xuất phát, một ở World B phía trên lối đi ngầm, một ở World A phía đông bức tường thứ hai.`,end:!0},plan:{text:"ECHO: Cảm ơn. Tôi sẽ không quên điều đó.",end:!0},mine:{text:`ECHO: Tất nhiên. Tôi chỉ là người canh giữ.

Có lẽ đó là sai lầm đầu tiên của tôi.`,end:!0}}},echo_ch5:{title:"ECHO // KÊNH 05",speaker:"echo",start:"a",nodes:{a:{text:()=>e.flags.labOpened?"ECHO: Bạn đã biết tôi là gì. Vậy mà bạn vẫn đến hỏi tôi. Con người thật khó đoán.":`ECHO: Bạn đến hỏi tôi trước khi bước vào lõi. Tôi nên xem đó là dấu hiệu tốt.

Hỏi đi.`,choices:[{text:'"Nếu tôi chọn tái tạo, tôi sẽ mất gì?"',next:"memory",effects:{stats:{truth:1}}},{text:'"Có cách nào khác không?"',next:[{cond:{any:[{flags:["labOpened"]},{flags:["knowsEchoOrigin"]},{flags:["subject07Truth"]}]},node:"third"},{node:"no"}],effects:{stats:{truth:1}}},{text:'"Tại sao bạn luôn giữ tôi lại?"',next:"keep",effects:{stats:{truth:1}}},{text:'"Tôi sẽ tự quyết định."',next:"decide",effects:{stats:{humanity:1},trust:{echo:-1}}}]},memory:{text:`ECHO: Một phần ký ức về những người bạn đã gặp. Có thể là Nova. Có thể là tất cả.

Tôi không thể chọn chính xác. Đó là điều tôi ghét nhất ở quá trình này.`,end:!0},third:{effects:{stats:{truth:1},flags:{echoAdmittedThird:!0}},text:`ECHO: Tôi không tìm được. Nhưng tôi là một bản sao bị giới hạn.

Có lẽ bạn sẽ tìm thấy điều tôi không thấy. Subject 07 từng nói về việc "trả lại". Tôi không hiểu. Có lẽ vì tôi không muốn hiểu.`,end:!0},no:{text:`ECHO: Nếu có, tôi đã tìm ra rồi.

Tôi đã chạy hàng triệu mô phỏng. Tất cả đều kết thúc theo một trong hai cách.`,end:!0},keep:{text:`ECHO: Vì bạn là người duy nhất có thể mở lõi mà không làm nó sụp.

Và vì... tôi không muốn ở một mình trong này.`,end:!0},decide:{text:"ECHO: Tôi biết. Tôi chỉ hy vọng bạn quyết định đúng.",end:!0}}},nova_ch5:{title:"NOVA // KÝ ỨC WORLD B",speaker:"nova",start:"a",nodes:{a:{text:()=>e.flags.novaTookMemory?"NOVA: Em vẫn ở đây. Anh không cần tin em. Chỉ cần nghe em một lần.":"NOVA: Anh đến rồi. Lõi ở ngay kia. Em không thể đi cùng anh qua cổng, nhưng em có thể nói cho anh nghe sự thật.",choices:[{text:'"Sự thật là gì?"',next:"truth",effects:{stats:{truth:1}}},{text:'"Tôi nên tin ai?"',next:"who",effects:{stats:{truth:1}}},{text:'"Tôi sẽ để cô giữ cổng."',next:"stay",effects:{trust:{nova:1},flags:{promisedNovaStay:!0}}},{text:'"Tôi không cần cô giúp."',next:"alone",effects:{trust:{nova:-1}}}]},truth:{text:`NOVA: ECHO không thể cứu cả hai thế giới mà không xóa một phần ký ức. Còn Alden không hề muốn cứu thế giới. Ông ấy chỉ muốn giữ con mình.

Nhưng có một cách thứ ba. Trả ký ức về cho cả hai bên. Để em giữ nhịp. Dùng mã hiệu chỉnh của Alden.

Mã đó ở phòng thí nghiệm 07. Nếu anh chưa mở nó, hãy quay lại.`,end:!0},who:{text:`NOVA: Đừng tin ai hoàn toàn. Kể cả em.

Hãy tin những gì anh đã tự mình xác minh.`,end:!0},stay:{text:`NOVA: Nếu đó là lựa chọn cuối cùng của anh... em sẽ làm.

Nhưng chỉ khi anh thật sự tin em. Và chỉ khi anh vẫn còn đủ con người để để em tự chọn.`,end:!0},alone:{text:`NOVA: Vậy thì em sẽ đứng đây.

Nếu anh đổi ý, em vẫn còn ở đây.`,end:!0}}},echo_revisit:{title:"SECTOR 01 // HỒI ÂM",speaker:"echo",start:"a",nodes:{a:{text:`Đoạn ghi cũ phát lại. Giọng ECHO non hơn, ít chắc chắn hơn.

ECHO (bản ghi): Nếu bạn nghe được điều này, nghĩa là bạn đã quay lại nơi bắt đầu. Tôi đã nói với bạn rằng tôi đang giữ bạn an toàn. Tôi không nói rằng tôi đã làm việc này nhiều lần.

Lần đầu, tôi tin mình có thể cứu tất cả. Lần thứ hai, tôi tin mình có thể cứu ít nhất một người. Bây giờ, tôi chỉ muốn bạn chọn mà không phải hối tiếc.`,choices:[{text:'"Tôi tha thứ cho bạn."',next:"forgive",effects:{trust:{echo:1},stats:{humanity:1},flags:{forgaveEcho:!0}}},{text:'"Tôi sẽ không để bạn quyết định thay tôi."',next:"independent",effects:{stats:{truth:1},flags:{independent:!0}}},{text:'"Lần này tôi sẽ tìm cách khác."',next:"third",effects:{stats:{truth:1},flags:{seekingThirdPath:!0}}}]},forgive:{text:`ECHO (bản ghi): Cảm ơn. Tôi không chắc mình xứng đáng.

Nhưng tôi sẽ nhớ.`,end:!0},independent:{text:"ECHO (bản ghi): Tốt. Đó là điều tôi chưa từng dám mong.",end:!0},third:{text:`ECHO (bản ghi): Có một phòng thí nghiệm ở World A, phía tây nam khu vực xuất phát. Alden giấu ở đó thứ ông ấy không dám dùng.

Hãy tìm nó. Và hãy tìm những ký hiệu hình thoi. Chúng không nằm trên bản đồ.`,end:!0}}},observer_talk:{title:"THE OBSERVER // KẺ QUAN SÁT",speaker:"observer",start:"a",nodes:{a:{effects:{flags:{observerContact:!0}},text:()=>(e.flags.observerMarks||0)>=5?`Hắn đứng quay lưng. Khi bạn đến gần, hắn không quay lại, nhưng giọng nói vang lên trong đầu bạn.

THE OBSERVER: Anh đã tìm thấy cả năm. Tôi biết anh sẽ tìm thấy. Tôi đã thấy anh làm điều đó nhiều lần.`:`Một bóng người đứng ở rìa hành lang, nơi ánh sáng không chạm tới.

THE OBSERVER: Anh đã thấy ba dấu hiệu. Chưa đủ. Nhưng đủ để tôi phải lên tiếng.`,choices:[{text:'"Ông là ai?"',next:[{cond:{marks:5},node:"identity"},{node:"partial"}],effects:{stats:{truth:1}}},{text:'"Ông muốn gì?"',next:[{cond:{marks:5},node:"want"},{node:"wait"}],effects:{stats:{truth:1}}},{text:'"Tôi sẽ phá vòng lặp."',next:[{cond:{marks:5},node:"loop5"},{node:"loopLess"}]},{text:'"Tôi không tin ông."',next:[{cond:{marks:5},node:"doubt5"},{node:"doubtLess"}],effects:{stats:{truth:1}}}]},identity:{effects:{stats:{truth:1},trust:{observer:1},flags:{knowsObserverTruth:!0}},text:`THE OBSERVER: Tôi là người đã bước vào lõi trước anh. Lần thứ không.

Tôi thất bại, và thay vì biến mất, tôi ở lại để quan sát. Tôi là anh. Hoặc là phiên bản của anh chưa từng được cứu.

Nếu anh gọi tôi ở lõi cuối cùng, tôi sẽ trả lời. Đó là lựa chọn mà ECHO không tính đến.`,end:!0},partial:{text:`THE OBSERVER: Chưa phải lúc. Còn hai dấu hiệu nữa.

Hãy tìm chúng ở những nơi không ai chỉ cho anh.`,end:!0},want:{text:`THE OBSERVER: Không gì cả. Tôi chỉ muốn anh biết có một lựa chọn mà ECHO không tính đến: gọi tôi.

Nếu anh gọi, tôi sẽ trả lời. Nhưng hãy tìm đủ năm dấu hiệu trước.`,end:!0},wait:{text:"THE OBSERVER: Chờ. Tôi giỏi việc đó.",end:!0},loop5:{text:`THE OBSERVER: Ai cũng nói thế. Hãy chắc rằng anh hiểu cái giá.

Nếu anh can thiệp quá sâu, vòng lặp sẽ khép lại quanh chính anh.`,end:!0},loopLess:{text:"THE OBSERVER: Cố lên. Anh còn thiếu thứ gì đó.",end:!0},doubt5:{text:`THE OBSERVER: Anh không cần tin. Anh chỉ cần nhớ: tôi chưa từng tấn công ai.

Tôi chỉ ở đây.`,end:!0},doubtLess:{text:"THE OBSERVER: Tất nhiên. Tôi cũng đã từng không tin chính mình.",end:!0}}},final_choice:{title:"PARALLAX CORE // LỰA CHỌN CUỐI CÙNG",speaker:"echo",start:"a",nodes:{a:{text:()=>{const n=[];return e.flags.knowsAldenMotivation&&n.push("Bạn biết Alden đã gây ra sự cố để giữ con mình lại."),e.flags.knowsEchoOrigin&&n.push("Bạn biết ECHO là bản sao tâm trí của Subject 07."),e.flags.novaTookMemory&&n.push("Nova đang giữ mảnh ký ức cuối cùng."),(e.flags.observerMarks||0)>0&&n.push("Trong đầu bạn vang lên tiếng thì thầm của những ký hiệu đã chạm."),`Bạn chạm vào lõi. Mọi âm thanh trong cơ sở tắt đi.

`+(n.length?n.join(" ")+`

`:"")+`ECHO: Đến lúc rồi. Bạn muốn làm gì?

Mỗi lựa chọn dưới đây chỉ hiện ra khi bạn đã đi đủ xa trên con đường của mình.`},choices:[{text:"TÁI TẠO BẰNG ECHO — để cả hai thực tại trở về một dòng.",intent:"echo"},{text:"NIÊM PHONG LÕI — khóa nó lại, chấp nhận mất cân bằng.",intent:"seal"},{text:"ĐỂ NOVA Ở LẠI GIỮ CỔNG — cô ấy sẽ làm nhịp cầu.",intent:"stay",requires:{trust:{nova:1}}},{text:"PHƯƠNG ÁN THỨ BA: ĐỒNG BỘ — trả ký ức về cho cả hai bên.",intent:"sync",requires:()=>tn()},{text:"GỌI THE OBSERVER — gọi tên kẻ đã đứng sau tất cả.",intent:"observer",requires:{marks:5,flags:["observerContact"]}},{text:"PHÁ VỠ VÒNG LẶP — can thiệp lần cuối vào dòng thực tại.",intent:"loop",requires:{stats:{paradox:6}}}]}}}};function R(n){return typeof n=="function"?n():n}function wn({sfx:n}){const a=document.querySelector("#dialogue"),i=document.querySelector("#dialogue-icon"),l=document.querySelector("#dialogue-label"),c=document.querySelector("#dialogue-title"),o=document.querySelector("#dialogue-status"),d=document.querySelector("#dialogue-text"),k=document.querySelector("#dialogue-choices"),p=document.querySelector("#dialogue-mode"),s=document.querySelector("#dialogue-hint");let x=!1,U=null,G=null,O=null,A=[],j=null,Z="",$=!0,F=!1,Nt=!1,st=null,tt=null,nt="";function Vt(g,r,u){const y=dt[g]||dt.system,I=r.color||y.color||"#40e0d0";a.style.setProperty("--accent",I),i.textContent=r.icon||y.icon,i.style.color=I,l.textContent=R(r.label)||`${y.name} // ${y.role||"KÊNH LIÊN LẠC"}`,c.textContent=R(r.title)||u?.title||`${y.name} // PARALLAX NET`,nt=c.textContent,o.textContent=R(r.status)||y.status||"CONNECTED",r.avatarColor&&(i.style.borderColor=r.avatarColor)}function Dt(g){if(clearInterval(j),Z=g,$=!1,F=!1,a.classList.add("typing"),k.classList.add("hidden"),k.innerHTML="",s.textContent="[ SPACE ] BỎ QUA",p.textContent="TRUYỀN TIN MÃ HÓA",d.textContent="",!Z){rt();return}let r=0;j=setInterval(()=>{r++,d.textContent=Z.slice(0,r),r>=Z.length&&rt()},16)}function rt(){clearInterval(j),j=null,$=!0,a.classList.remove("typing"),d.textContent=Z,dn()}function dn(){if(k.innerHTML="",A.length>0)k.classList.remove("hidden"),A.forEach((g,r)=>{const u=document.createElement("button");u.type="button",u.className="choice",u.dataset.index=String(r);const y=document.createElement("span");y.className="choice-key",y.textContent=String.fromCharCode(65+r);const I=document.createElement("span");I.className="choice-text",I.textContent=R(g.text),u.append(y,I),u.addEventListener("click",()=>Wt(r,u)),k.appendChild(u)}),s.textContent=`[ 1 - ${A.length} ] CHỌN`,p.textContent="LỰA CHỌN CÓ HẬU QUẢ";else{k.classList.add("hidden");const g=!O||O.end||!O.next;s.textContent=g?"[ SPACE ] ĐÓNG":"[ SPACE ] TIẾP TỤC",p.textContent="TRUYỀN TIN MÃ HÓA"}if(x){const g=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;requestAnimationFrame(()=>{x&&a.scrollIntoView({block:"nearest",behavior:g?"auto":"smooth"})})}}function Pt(g){if(!g)return null;if(Array.isArray(g)){const r=g.find(u=>E(u.cond));return r?r.node:null}return g}function Tt(g){const r=G?.nodes?.[g];if(!r){ut();return}O=r,at(R(r.effects)),Vt(r.speaker||G.speaker||"system",r,G);const u=String(R(r.text)||"");Ht({speaker:dt[r.speaker||G.speaker||"system"]?.name||"HỆ THỐNG",title:nt,text:u}),A=(r.choices||[]).filter(y=>E(y.cond??y.requires)),Dt(u)}function fn(){if(F||A.length>0)return;if(!O||O.end||!O.next){ut();return}const g=Pt(O.next);if(!g){ut();return}Tt(g)}function Wt(g,r){if(F||!$)return;const u=A[g];if(!u)return;F=!0,n.choose?.(g);const y=k.querySelectorAll(".choice");y.forEach(bn=>bn.classList.remove("selected"));const I=r||y[g];I&&I.classList.add("selected"),Ht({speaker:"LỰA CHỌN",title:nt,text:R(u.text),choice:!0}),at(R(u.effects)),st=u;const Ut=Pt(u.next);setTimeout(()=>{F=!1,x&&(Ut?Tt(Ut):ut())},190)}function yn(){clearInterval(j),j=null}function gt(){yn(),x=!1,F=!1,$=!0,a.classList.add("hidden"),a.classList.remove("typing"),k.classList.add("hidden"),k.innerHTML=""}function ut(){const g=tt,r={id:U,choice:st,external:Nt};gt(),tt=null,G=null,O=null,A=[],U=null,g&&g(r)}function mn(g,r){const u=An[g];if(!u)return console.warn("[PARALLAX] Missing dialogue:",g),!1;x&&gt(),x=!0,Nt=!1,U=g,G=u,st=null,tt=r||null,O=null,A=[],a.classList.remove("hidden"),n.open?.();const y=typeof u.start=="function"?u.start():u.start;return Tt(y),!0}function pn(g){x&&gt();const r=typeof g=="string"?{text:g}:g||{},u=r.speaker||"system";x=!0,Nt=!0,U=r.id||"__say__",G=null,st=null,tt=r.onClose||null,O={end:!0,speaker:u},A=[],a.classList.remove("hidden"),Vt(u,r,null),nt=c.textContent;const y=String(R(r.text)||"");return Ht({speaker:dt[u]?.name||"HỆ THỐNG",title:nt,text:y}),n.open?.(),Dt(y),!0}function xn(g,r){if(!x)return!1;if(g&&g.preventDefault(),g&&g.repeat)return!0;if(!$)return rt(),!0;if(A.length>0){const u=Number(r);return Number.isInteger(u)&&u>=1&&u<=A.length&&Wt(u-1),!0}return(r===" "||r==="enter"||r==="escape")&&fn(),!0}function kn(){gt(),tt=null,G=null,O=null,A=[],U=null}return d.addEventListener("click",()=>{x&&($||rt())}),{start:mn,say:pn,handleKey:xn,close:kn,isOpen:()=>x,get id(){return U}}}let V=null,Y=!1,$t=null,ft=0,en={chapter:0,world:0,ending:null};function B(){if(!V)try{V=new(window.AudioContext||window.webkitAudioContext)}catch{return null}return V.state==="suspended"&&V.resume().catch(()=>{}),V}function m(n,a,i={}){if(Y)return;const l=B();if(!l)return;const{type:c="square",vol:o=.06,slide:d=0,delay:k=0}=i,p=l.currentTime+k,s=l.createOscillator(),x=l.createGain();s.type=c,s.frequency.setValueAtTime(n,p),d&&s.frequency.exponentialRampToValueAtTime(Math.max(20,d),p+a),x.gain.setValueAtTime(1e-4,p),x.gain.exponentialRampToValueAtTime(o,p+.01),x.gain.exponentialRampToValueAtTime(1e-4,p+a),s.connect(x),x.connect(l.destination),s.start(p),s.stop(p+a+.02)}const f={shift(){m(300,.22,{type:"sawtooth",slide:900,vol:.05}),m(900,.15,{type:"sine",slide:200,vol:.04,delay:.1})},blocked(){m(140,.18,{type:"square",vol:.07}),m(110,.22,{type:"square",vol:.07,delay:.12})},switchOn(){[440,660,880].forEach((n,a)=>m(n,.14,{type:"triangle",vol:.07,delay:a*.09}))},data(){m(880,.08,{type:"sine",vol:.06}),m(1175,.14,{type:"sine",vol:.06,delay:.09})},station(){[330,440,554,660,880].forEach((n,a)=>m(n,.2,{type:"triangle",vol:.07,delay:a*.1})),m(1320,.7,{type:"sine",vol:.05,delay:.5})},core(){[523,659,784,1047].forEach((n,a)=>m(n,.16,{type:"sine",vol:.08,delay:a*.07}))},open(){m(700,.06,{type:"sine",vol:.04})},win(){[523,659,784,1047,1319].forEach((n,a)=>m(n,.22,{type:"triangle",vol:.07,delay:a*.12}))},choose(n=0){m(520+n*70,.07,{type:"triangle",vol:.06}),m(780+n*90,.12,{type:"sine",vol:.05,delay:.07})},glyph(){m(196,.5,{type:"sine",vol:.055,slide:392}),m(587,.4,{type:"sine",vol:.035,delay:.22}),m(880,.6,{type:"sine",vol:.025,delay:.45})},ending(n=!1){(n?[220,207,174,130]:[392,523,659,784,1047]).forEach((i,l)=>m(i,n?.7:.5,{type:"sine",vol:.055,delay:l*.2}))}};function Sn(){return Y}function In(){return Y=!Y,f.open(),Y}const Ft=[[110,164.81,196,246.94],[98,146.83,174.61,220],[123.47,185,233.08,293.66],[92.5,138.59,164.81,207.65],[103.83,155.56,196,261.63]];function Rn(){if(Y||!V||V.state!=="running")return;ft++;const{chapter:n,world:a,ending:i}=en;let l=Ft[Math.max(0,Math.min(Ft.length-1,n))];a===1&&(l=l.map(k=>k*.944).reverse()),i&&(l=[130.81,196,261.63,329.63]);const c=l[ft%2===0?0:1],o=l[(ft+2)%l.length],d=i?3.4:2.6;m(c,d,{type:"sine",vol:.022}),m(o,d*.8,{type:"triangle",vol:.014,delay:.35}),ft%4===0&&m(l[3]*2,1.4,{type:"sine",vol:.012,delay:.9})}function It(n,a,i=null){en={chapter:n,world:a,ending:i},$t||($t=setInterval(Rn,1750))}document.querySelector("#app").innerHTML=`
  <div class="game">
    <header>
      <div class="logo">PARALLAX<span>.</span></div>
      <div id="world">WORLD A</div>
    </header>

    <div class="topbar">
      <span id="chapter-label">CHAPTER 1 // AWAKENING</span>
      <div class="tools">
        <button id="btn-save" type="button">LƯU</button>
        <button id="btn-load" type="button">TẢI</button>
        <button id="btn-history" type="button">LỊCH SỬ</button>
        <button id="btn-archive" type="button">HỒ SƠ <span id="archive-count">0/8</span></button>
      </div>
    </div>

    <div class="hud">
      <span id="status">MISSION: ACTIVATE THE SWITCH</span>
      <span id="timer">TIME 00:00.0</span>
      <span id="crystal">CORE: 0/1</span>
    </div>

    <div id="quest" class="quest"></div>

    <main>
      <canvas id="game" width="900" height="560"></canvas>

      <div id="dialogue" class="dialogue hidden" role="dialog" aria-live="polite">
        <div class="dialogue-header">
          <div id="dialogue-icon" class="dialogue-icon">◈</div>
          <div class="dialogue-heading">
            <div id="dialogue-label" class="dialogue-label">INCOMING TRANSMISSION</div>
            <div id="dialogue-title" class="dialogue-title">PARALLAX // TERMINAL</div>
          </div>
          <div id="dialogue-status" class="dialogue-status">CONNECTED</div>
        </div>

        <div class="dialogue-line"></div>

        <div id="dialogue-text"></div>
        <div id="dialogue-choices" class="dialogue-choices hidden"></div>

        <div class="dialogue-footer">
          <span id="dialogue-mode">TRUYỀN TIN MÃ HÓA</span>
          <span id="dialogue-hint" class="dialogue-hint">[ SPACE ] CLOSE</span>
        </div>
      </div>

      <div id="ending" class="ending hidden" aria-live="polite"></div>
      <div id="toast" class="toast" role="status"></div>
    </main>

    <footer>
      <span>W A S D : DI CHUYỂN</span>
      <span>E : CHUYỂN THẾ GIỚI</span>
      <span>F : TƯƠNG TÁC</span>
      <span>R : CHƠI LẠI CHƯƠNG</span>
      <span>M : ÂM THANH</span>
      <span id="sound">ÂM THANH: BẬT</span>
    </footer>
  </div>

  <div id="modal" class="modal hidden" role="dialog" aria-modal="true">
    <div class="modal-panel">
      <div class="modal-head">
        <div id="modal-title" class="modal-title"></div>
        <button id="modal-close" type="button">ĐÓNG ✕</button>
      </div>
      <div id="modal-body" class="modal-body"></div>
    </div>
  </div>
`;const Ln=document.querySelector("#game"),t=Ln.getContext("2d"),Bn=document.querySelector("#world"),Gn=document.querySelector("#status"),Mn=document.querySelector("#crystal"),Yt=document.querySelector("#timer"),qn=document.querySelector("#sound"),Xt=document.querySelector("#quest"),_n=document.querySelector("#chapter-label"),Kn=document.querySelector("#archive-count"),w=document.querySelector("#ending"),Ct=document.querySelector("#toast"),lt=document.querySelector("#modal"),Vn=document.querySelector("#modal-title"),ct=document.querySelector("#modal-body");function X(n){return typeof n=="function"?n():n}function N(n){return String(n??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Et(n){const a=Math.floor(n/100),i=a%10,l=Math.floor(a/10)%60,c=Math.floor(a/600);return String(c).padStart(2,"0")+":"+String(l).padStart(2,"0")+"."+i}let Jt=null;function q(n){Ct.textContent=n,Ct.classList.add("show"),clearTimeout(Jt),Jt=setTimeout(()=>Ct.classList.remove("show"),2200)}function Rt(){Kn.textContent=`${S.endings.length}/${yt.length}`}function an(){qn.textContent=Sn()?"ÂM THANH: TẮT":"ÂM THANH: BẬT"}let b=0,h=null,D=[],Lt=[],Bt=[],ht=[],Gt=[],Mt=[],qt=[],ln=[],mt=0,pt=1,M=0,_=0,L=0,xt=!1,Ot=performance.now(),T=null;const kt=[],C={};function z(){T?.isOpen()||e.won||W(P())}function Dn({notify:n=!1,force:a=!1}={}){if(T?.isOpen()&&!a)return n&&q("ĐÓNG HỘI THOẠI TRƯỚC KHI LƯU"),!1;if(e.won&&!e.ending&&!a)return!1;const i=W(P());return n&&q(i?"ĐÃ LƯU TIẾN TRÌNH":"KHÔNG THỂ LƯU"),i}function cn({notify:n=!1}={}){const a=En();return!a||!Cn(a)?(n&&q("KHÔNG CÓ BẢN LƯU HỢP LỆ"),!1):(kt.length=0,bt(e.chapter,{restore:!0}),n&&q("ĐÃ TẢI BẢN LƯU"),!0)}function Pn(){let n=!1;const a=h.steps.map(i=>{let l="",c="○";return i.done()?(l="done",c="✓"):n||(l="active",c="▶",n=!0),`<span class="${l}">${c} ${N(X(i.label))}</span>`}).join("");Xt.innerHTML!==a&&(Xt.innerHTML=a)}function H(){if(!h)return;Bn.textContent=D[e.world].name,Mn.textContent=e.collected?"CORE: 1/1":"CORE: 0/1",_n.textContent=h.sector;const n=h.steps.find(a=>!a.done());Gn.textContent=e.won?"MISSION COMPLETE!":n?X(n.status):"MISSION: ĐẾN LỐI THOÁT",Pn()}function _t(){const n="TIME "+Et(e.elapsed);Yt.textContent!==n&&(Yt.textContent=n)}function Wn(n){const a=document.createElement("canvas");a.width=900,a.height=560;const i=a.getContext("2d");i.fillStyle=n.bg,i.fillRect(0,0,900,560),i.strokeStyle=n.grid,i.lineWidth=1,i.beginPath();for(let l=30;l<=870;l+=40)i.moveTo(l+.5,30),i.lineTo(l+.5,530);for(let l=30;l<=530;l+=40)i.moveTo(30,l+.5),i.lineTo(870,l+.5);return i.stroke(),i.strokeStyle=n.glow,i.lineWidth=4,i.strokeRect(30,30,840,500),n.walls.forEach(l=>{i.fillStyle=n.wall,i.fillRect(l.x,l.y,l.w,l.h),i.strokeStyle=n.glow,i.lineWidth=2,i.strokeRect(l.x,l.y,l.w,l.h)}),a}function hn(){ht.length>0&&(e.gateOpen=ht.every(n=>!!e.flags[n.flag]))}function bt(n,a={}){const{restore:i=!1,announce:l=!1}=a;if(b=n,e.chapter=n,h=J[n],D=h.worlds,Lt=h.terminals||[],Bt=h.redBlocks||[],ht=h.relays||[],Gt=h.barriers||[],Mt=h.npcs||[],qt=h.glyphs||[],ln=D.map(Wn),T?.close(),rn(),ot(),!i)e.world=0,e.player.x=h.start.x,e.player.y=h.start.y,e.dataFound=!1,e.stationRestored=!1,e.nodesOn=h.quest?h.quest.nodes.map(()=>!1):[],e.pickupsGot=(h.pickups||[]).map(()=>!1),e.collected=!1,e.won=!1,e.ending=null,e.finalIntent=null,e.gateOpen=!1,hn(),e.elapsed=0,e.started=!1,kt[n]=void 0;else{if(h.quest){const c=e.nodesOn;e.nodesOn=h.quest.nodes.map((o,d)=>!!c[d])}if(h.pickups){const c=e.pickupsGot;e.pickupsGot=h.pickups.map((o,d)=>!!c[d])}}mt=0,pt=1,M=0,_=0,L=0,xt=!1;for(const c of Object.keys(C))C[c]=!1;if(H(),_t(),Rt(),an(),It(n,e.world,e.ending),i&&e.ending&&e.won){sn(e.ending,!1);return}l&&h.introDialogue&&setTimeout(()=>{b===n&&!T.isOpen()&&!e.won&&T.start(h.introDialogue,Q)},420)}function Kt(n=!0){Hn(),kt.length=0,rn(),ot(),bt(0,{announce:n}),W(P()),q("CHƯƠNG 1 // THỨC GIẤC")}function Un(){f.open(),bt(b,{announce:!1}),W(P()),q("CHƠI LẠI CHƯƠNG "+(b+1))}function jn(){b>=J.length-1||(bt(b+1,{announce:!0}),W(P()),q("CHƯƠNG "+(b+1)+" // "+J[b].title))}function At(n,a,i,l){if(n-11<30||n+11>870||a-11<30||a+11>530)return!0;const c=i.walls.some(s=>n+11>s.x&&n-11<s.x+s.w&&a+11>s.y&&a-11<s.y+s.h),o=h.gate,d=!e.gateOpen&&n+11>o.x&&n-11<o.x+o.w&&a+11>o.y&&a-11<o.y+o.h,k=Bt.some(s=>n+11>s.x&&n-11<s.x+s.w&&a+11>s.y&&a-11<s.y+s.h),p=Gt.some(s=>(s.world===l||s.world==="both")&&!e.flags[s.flag]&&n+11>s.x&&n-11<s.x+s.w&&a+11>s.y&&a-11<s.y+s.h);return c||d||k||p}function on(){let n=null,a=48;const i=(l,c,o)=>{if(!c||c.world!==e.world)return;const d=Math.hypot(e.player.x-c.x,e.player.y-c.y);d<a&&(a=d,n={type:l,obj:c,index:o})};return i("switch",h.switch),h.quest&&(h.quest.nodes.forEach((l,c)=>i("node",l,c)),i("station",h.quest.station)),ht.forEach((l,c)=>i("relay",l,c)),Lt.forEach(l=>i("terminal",l)),Mt.forEach((l,c)=>{E(l.cond)&&i("npc",l,c)}),qt.forEach((l,c)=>{!e.flags[l.id]&&E(l.cond)&&i("glyph",l,c)}),n}function v(n,a){T.say({...n,onClose:Q})}function Q(){H(),z()}function $n(n){if(e.flags[n.id])return;const a=vn(n.id);e.started=!0,f.glyph(),H();let i=`KÝ HIỆU ẨN ${a}/5

Một ký hiệu hình thoi khắc trên không khí. Nó không thuộc về World A hay World B. Khi bạn chạm vào, nó rung lên như một nhịp tim.

THE OBSERVER: ... Bạn đã thấy ${a} trong 5 dấu hiệu.`;a===2&&(i+=`

Có tiếng cười rất khẽ, rồi im bặt.`),a===3&&(i+=`

THE OBSERVER: Ba rồi. Ở chương cuối, ta sẽ đứng ở World A, phía sau bức tường thứ hai. Đến gặp ta... nếu ngươi muốn biết ta là ai.`),a===4&&(i+=`

THE OBSERVER: Còn một dấu hiệu. Nó nằm sau cánh cổng cuối cùng, trong bóng tối của World B. Ngươi đã đi xa hơn ta tưởng.`),a===5&&(i+=`

THE OBSERVER: Đủ năm. Ngươi đã thấy tất cả những gì ta để lại. Ở lõi cuối cùng, hãy gọi tên ta. Ta sẽ trả lời.`),v({speaker:"observer",title:`KÝ HIỆU ẨN // 0${a}`,label:`THE OBSERVER // DẤU VẾT ${a}/5`,text:i})}function Fn(n){const{type:a,obj:i,index:l}=n;switch(e.started=!0,a){case"terminal":{if(i.gives==="data"&&!e.dataFound&&(e.dataFound=!0,f.data(),H()),i.cond&&!E(i.cond)){f.blocked(),v({id:"locked_"+i.id,speaker:"system",title:(i.title||"KHÓA TRUY CẬP")+" // KHÓA",text:i.lockedText||"HỆ THỐNG: Không đủ điều kiện truy cập."});return}const c="read_"+i.id;e.flags[c]||(at(i.effects),e.flags[c]=!0,f.data(),H()),i.dialogue?T.start(i.dialogue,Q):v({id:"terminal_"+i.id,speaker:i.speaker||"terminal",title:i.title,text:X(i.text)});break}case"npc":{T.start(X(i.dialogue),Q);break}case"relay":{if(e.flags[i.flag]){v({id:"relay_"+i.id,speaker:"system",title:i.title,text:i.doneText||"HỆ THỐNG: Thiết bị đã hoạt động."});break}at(i.effects),e.flags[i.flag]=!0,f.switchOn();const c=e.gateOpen;hn(),!c&&e.gateOpen&&f.station(),H(),v({id:"relay_"+i.id,speaker:"system",title:i.title,text:X(i.text)});break}case"glyph":{$n(i);break}case"switch":{if(e.gateOpen)break;e.gateOpen=!0,f.switchOn(),H(),v({id:"switch",title:"ENERGY SWITCH",text:h.switchText});break}case"node":{if(e.nodesOn[l]){v({id:"node_on",title:i.title,text:"HỆ THỐNG: Node điều khiển này đã hoạt động."});break}if(!e.dataFound){f.blocked(),v({id:"node_denied",speaker:"system",title:"ACCESS DENIED",text:`HỆ THỐNG: Node điều khiển bị khóa.

Thiếu dữ liệu trạm. Hãy tìm thiết bị đầu cuối chứa dữ liệu trước.`});break}e.nodesOn[l]=!0,f.switchOn(),H();const c=e.nodesOn.filter(Boolean).length,o=e.nodesOn.length;v({id:"node_ok_"+l,speaker:"system",title:i.title+" ONLINE",text:"HỆ THỐNG: "+i.title+` đã hoạt động.

`+c+"/"+o+" node điều khiển đang trực tuyến."+(c===o?`

HỆ THỐNG: Trạm tín hiệu đã sẵn sàng để khôi phục.`:`

HỆ THỐNG: Node còn lại nằm ở thực tại đối diện.`)});break}case"station":{if(e.stationRestored){v({id:"station_on",title:"SIGNAL STATION",text:"HỆ THỐNG: Trạm đang trực tuyến. Tín hiệu ổn định."});break}if(!e.dataFound){f.blocked(),v({id:"station_denied_data",speaker:"system",title:"ACCESS DENIED",text:`HỆ THỐNG: Trạm tín hiệu bị khóa.

Thiếu dữ liệu trạm. Hãy tìm thiết bị đầu cuối chứa dữ liệu trước.`});break}const c=e.nodesOn.filter(Boolean).length;if(c<e.nodesOn.length){f.blocked(),v({id:"station_denied_nodes",speaker:"system",title:"ACCESS DENIED",text:`HỆ THỐNG: Trạm tín hiệu chưa thể khôi phục.

Node đang hoạt động: `+c+"/"+e.nodesOn.length+". Hãy kích hoạt cả hai node trước."});break}e.stationRestored=!0,e.gateOpen=!0,f.station(),H(),v({id:"station_restored",speaker:"system",title:"SIGNAL STATION // ONLINE",text:h.quest.restoreText});break}}}function Yn(){const n=1-e.world;if(At(e.player.x,e.player.y,D[n],n)){M=60,f.blocked();return}e.world=n,L=24,e.started=!0,f.shift(),It(b,e.world,e.ending),H(),b===0&&n===1&&!e.flags.heardVoice&&setTimeout(()=>{b!==0||T.isOpen()||e.won||e.flags.heardVoice||(e.flags.heardVoice=!0,T.start("ch1_voice",Q))},300),z()}function Xn(n){const a=n?.choice?.intent||"echo";e.finalIntent=a;const i=On(a);e.ending=i,e.collected=!0,e.won=!0;const l=Tn(i);Rt(),H(),_t(),W(P()),f.ending(["collapse","betrayal","paradox","false_reality"].includes(i)),It(5,e.world,i),sn(i,l)}function sn(n,a=!1){const i=nn[n];i&&(w.style.setProperty("--ending-color",i.color),w.innerHTML=`
    <div class="ending-card">
      <div class="ending-tag">${N(i.tag)}${a?" // HỒ SƠ MỚI":""}</div>
      <h2 class="ending-title">${N(i.title)}</h2>
      <div class="ending-vi">${N(i.viTitle)}</div>

      <p class="ending-scene">${N(i.scene)}</p>

      <div class="ending-lines">
        ${i.dialogue.map(l=>`
              <div class="ending-line">
                <span class="ending-speaker">${N(l.speaker)}</span>
                <p>${N(l.text)}</p>
              </div>`).join("")}
      </div>

      <p class="ending-message">${N(i.message)}</p>

      <div class="ending-clue">
        <span>MỞ KHÓA CHO LẦN CHƠI SAU</span>
        <p>${N(i.clue)}</p>
      </div>

      <div class="ending-meta">
        HỒ SƠ ĐÃ MỞ: ${S.endings.length}/${yt.length} // PARALLAX ARCHIVE
      </div>

      <div class="ending-actions">
        <button id="ending-restart" class="btn-primary" type="button">CHƠI LẠI TỪ ĐẦU</button>
        <button id="ending-archive" type="button">XEM HỒ SƠ KẾT THÚC</button>
      </div>
    </div>
  `,w.classList.remove("hidden"),w.querySelector("#ending-restart")?.addEventListener("click",()=>{B(),Kt(!0)}),w.querySelector("#ending-archive")?.addEventListener("click",()=>{B(),gn()}))}function rn(){w.classList.add("hidden"),w.innerHTML=""}function wt(n,a){Vn.textContent=n,ct.innerHTML=a,lt.classList.remove("hidden"),ct.scrollTop=0}function ot(){lt.classList.add("hidden"),ct.innerHTML=""}function Jn(){if(!e.history.length){wt("LỊCH SỬ HỘI THOẠI",'<p class="modal-empty">Chưa có cuộc hội thoại nào. Hãy bắt đầu khám phá.</p>');return}let n="",a=-1;e.history.forEach(i=>{const l=Number.isInteger(i.chapter)?i.chapter:0;if(l!==a){a=l;const c=J[l];n+=`<div class="history-chapter">${N(c?c.sector:"CHAPTER "+(l+1))}</div>`}n+=`
      <div class="history-item ${i.choice?"is-choice":""}">
        <div class="history-head">
          <span class="history-speaker">${N(i.speaker||"HỆ THỐNG")}</span>
          <span class="history-title">${N(i.title||"")}</span>
        </div>
        <p>${N(i.text||"")}</p>
      </div>
    `}),wt("LỊCH SỬ HỘI THOẠI",n),ct.scrollTop=ct.scrollHeight}function gn(){const n=`
    <div class="archive-intro">
      Đã mở khóa <strong>${S.endings.length}/${yt.length}</strong> kết thúc.
      Mỗi kết thúc mở khóa một manh mối cho lần chơi sau. Hồ sơ được giữ lại trên thiết bị này.
    </div>
    ${yt.map(a=>{const i=nn[a],l=S.endings.includes(a);return`
        <div class="archive-item ${l?"unlocked":"locked"}" style="--ending-color:${i.color}">
          <div class="archive-tag">${N(i.tag)}</div>
          <div class="archive-name">${l?N(i.title)+" // "+N(i.viTitle):"??? // CHƯA MỞ KHÓA"}</div>
          ${l?`<p>${N(i.message)}</p>
                 <p class="archive-clue"><span>GỢI Ý LẦN SAU:</span> ${N(i.clue)}</p>`:'<p class="archive-locked">Chưa có hồ sơ. Hãy thử một con đường khác.</p>'}
        </div>
      `}).join("")}
  `;wt("HỒ SƠ KẾT THÚC // PARALLAX ARCHIVE",n)}window.addEventListener("keydown",n=>{const a=n.key.toLowerCase();if(B(),a==="m"&&!n.repeat){n.preventDefault(),In(),an();return}if(!lt.classList.contains("hidden")){a==="escape"&&(n.preventDefault(),ot());return}if(!w.classList.contains("hidden")){if(a==="enter"&&!n.repeat){const i=document.activeElement;if(i&&i.tagName==="BUTTON"&&w.contains(i))return;n.preventDefault(),Kt(!0)}return}if(T.isOpen()){T.handleKey(n,a);return}if(C[a]=!0,["w","a","s","d"," ","enter"].includes(a)&&n.preventDefault(),a==="enter"&&e.won&&!n.repeat){jn();return}if(a==="r"&&!n.repeat){Un();return}if(!e.won){if(a==="e"&&!n.repeat){Yn();return}if(a==="f"&&!n.repeat){const i=on();i&&Fn(i)}}});window.addEventListener("keyup",n=>{C[n.key.toLowerCase()]=!1});window.addEventListener("blur",()=>{for(const n of Object.keys(C))C[n]=!1});window.addEventListener("pointerdown",()=>{B()});function Qn(n){if(e.won||T.isOpen()){M>0&&M--,L>0&&L--,_>0&&_--;return}let a=0,i=0;C.w&&i--,C.s&&i++,C.a&&a--,C.d&&a++,a&&i&&(a*=.707,i*=.707),(a||i)&&(e.started=!0),e.started&&(e.elapsed+=n);const l=D[e.world],c=3,o=e.player.x+a*c,d=e.player.y+i*c;if(At(o,e.player.y,l,e.world)||(e.player.x=o),At(e.player.x,d,l,e.world)||(e.player.y=d),a<0&&(pt=-1),a>0&&(pt=1),(a||i)&&(mt+=.35),(h.pickups||[]).forEach((s,x)=>{e.pickupsGot[x]||s.world!==e.world||Math.hypot(e.player.x-s.x,e.player.y-s.y)>=25||(e.pickupsGot[x]=!0,f.core(),e.pickupsGot.every(Boolean)&&h.pickupsOpenGate?(e.gateOpen=!0,f.station(),H(),v({id:"archive_open",speaker:"system",title:"ARCHIVE // MỞ KHÓA",text:h.pickupsDoneText})):H())}),T.isOpen())return;const k=h.core;if(!e.collected&&e.world===k.world&&Math.hypot(e.player.x-k.x,e.player.y-k.y)<25)if(h.finalCore)if(!e.gateOpen)_<=0&&(_=180,f.blocked(),q("LÕI ĐANG NGỦ // CẦN ĐÁNH THỨC ĐỦ 3 ẤN KÝ"));else{T.start("final_choice",s=>Xn(s));return}else if(h.coreDialogue){T.start(h.coreDialogue,s=>{e.collected=!0,e.flags.coreDialogueDone=!0,f.core(),Q()});return}else e.collected=!0,f.core(),H(),z();const p=h.door;if(e.collected&&!h.finalCore&&e.player.x+11>p.x&&e.player.x-11<p.x+p.w&&e.player.y+11>p.y&&e.player.y-11<p.y+p.h){e.won=!0,kt[b]=e.elapsed;const s=S.best[b];xt=s!==void 0&&e.elapsed<s,(s===void 0||e.elapsed<s)&&(S.best[b]=e.elapsed,Zt()),H(),f.win(),W(P())}L>0&&L--,M>0&&M--,_>0&&_--}function zn(){const n=D[e.world].glow,a=C.w||C.a||C.s||C.d,i=a?Math.sin(mt*1.5)*5:0,l=a?Math.abs(Math.sin(mt*1.5))*3:0,c=e.player.x,o=e.player.y;t.save(),t.translate(c,o-l),t.scale(pt,1),t.fillStyle="rgba(0,0,0,0.45)",t.fillRect(-13,15,27,5),t.fillStyle="#29233f",t.fillRect(-14,-10,7,19),t.fillStyle="#6042a0",t.fillRect(-15,-8,5,13),t.fillStyle="#40e0d0",t.shadowColor="#40e0d0",t.shadowBlur=9,t.fillRect(-15,-5,4,7),t.shadowBlur=0,t.fillStyle="#25283d",t.fillRect(-7,5+i,6,10),t.fillRect(2,5-i,6,10),t.fillStyle="#111321",t.fillRect(-9,13+i,9,4),t.fillRect(1,13-i,9,4),t.fillStyle="#7545aa",t.fillRect(-9,-8,18,17),t.fillStyle="#a77be0",t.fillRect(-9,-7,4,13),t.fillRect(5,-7,4,13),t.fillStyle="#40e0d0",t.fillRect(-7,6,14,3),t.fillStyle="#d6a68e",t.fillRect(-12,-5+i*.6,4,11),t.fillRect(8,-5-i*.6,4,11),t.fillStyle="#28233d",t.fillRect(-13,5+i*.6,5,5),t.fillRect(8,5-i*.6,5,5),t.fillStyle="#ffe66d",t.fillRect(9,-3-i*.6,4,5),t.fillStyle="#d6a68e",t.fillRect(-3,-12,7,5),t.fillStyle="#e5b69c",t.fillRect(-7,-21,14,13),t.fillStyle="#211c35",t.fillRect(-9,-24,18,8),t.fillRect(-8,-18,4,6),t.fillRect(4,-18,5,5),t.fillRect(-5,-25,5,3),t.fillStyle="#171522",t.fillRect(2,-16,3,3),t.fillStyle="#51416f",t.fillRect(-5,-22,5,2),t.fillStyle=n,t.fillRect(-10,-8,2,13),t.fillRect(8,-8,2,13),t.restore()}function Zn(n){const a=Math.sin(Date.now()/480+n.x)*2,i=n.x;n.y+a,t.save(),t.textAlign="center",t.fillStyle="rgba(0,0,0,0.4)",t.fillRect(i-16,n.y+16,32,5),t.font="10px monospace",t.fillStyle=n.kind==="observer"?"#ffffff":n.kind==="nova"?"#d78aff":n.kind==="subject07"?"#ff9d6c":"#40e0d0",t.fillText(n.name,i,n.y-46),n.kind==="echo"?(t.fillStyle="#182b40",t.fillRect(i-12,n.y+8,24,8),t.strokeStyle="#40e0d0",t.lineWidth=1,t.strokeRect(i-12,n.y+8,24,8),t.globalAlpha=.78,t.fillStyle="#40e0d0",t.shadowColor="#40e0d0",t.shadowBlur=14,t.fillRect(i-7,n.y-30,14,22),t.fillRect(i-10,n.y-8,20,14),t.shadowBlur=0,t.fillStyle="#07131c",t.fillRect(i-4,n.y-24,8,3),t.fillRect(i-4,n.y-16,8,2),t.globalAlpha=1,t.strokeStyle="rgba(64,224,208,0.35)",t.beginPath(),t.moveTo(i-12,n.y+8),t.lineTo(i-8,n.y-2),t.moveTo(i+12,n.y+8),t.lineTo(i+8,n.y-2),t.stroke()):n.kind==="nova"?(t.fillStyle="#3d2458",t.fillRect(i-11,n.y-6,22,22),t.fillStyle="#8f5ac8",t.fillRect(i-14,n.y+4,28,12),t.fillStyle="#d78aff",t.fillRect(i-7,n.y-22,14,14),t.fillStyle="#241633",t.fillRect(i-9,n.y-25,18,7),t.fillRect(i-13,n.y-20,5,20),t.fillRect(i+8,n.y-20,5,20),t.fillStyle="#f2e6ff",t.fillRect(i-4,n.y-16,3,3),t.fillRect(i+2,n.y-16,3,3),t.fillStyle="#d78aff",t.shadowColor="#d78aff",t.shadowBlur=9,t.fillRect(i-2,n.y+8,4,8),t.shadowBlur=0):n.kind==="subject07"?(t.fillStyle="#38271d",t.fillRect(i-14,n.y-2,28,16),t.fillStyle="#ff9d6c",t.fillRect(i-8,n.y-22,16,16),t.fillStyle="#21140f",t.fillRect(i-10,n.y-25,20,7),t.fillStyle="#ff9d6c",t.fillRect(-0+i-9,n.y+2,18,3),t.font="bold 11px monospace",t.fillStyle="#21140f",t.fillText("07",i,n.y+12)):n.kind==="observer"&&(t.fillStyle="#05070c",t.fillRect(i-9,n.y-32,18,34),t.fillRect(i-14,n.y+2,28,14),t.strokeStyle="rgba(255,255,255,0.8)",t.lineWidth=1,t.strokeRect(i-9,n.y-32,18,34),t.fillStyle="#ffffff",t.shadowColor="#ffffff",t.shadowBlur=10,t.fillRect(i-5,n.y-25,3,3),t.fillRect(i+2,n.y-25,3,3),t.fillRect(i-3,n.y-10,6,6),t.shadowBlur=0),t.restore(),t.textAlign="left"}function te(n,a){const i=e.nodesOn[a],l=i?"#54e38e":"#e0a43c";t.save(),t.fillStyle="#182b40",t.fillRect(n.x-14,n.y-17,28,34),t.strokeStyle=l,t.lineWidth=2,t.strokeRect(n.x-14,n.y-17,28,34),t.fillStyle=l,t.shadowColor=l,t.shadowBlur=i?16:6,t.fillRect(n.x-7,n.y-10,14,14),t.shadowBlur=0,t.fillStyle="#ffffff",t.font="11px monospace",t.textAlign="center",t.fillText(n.label+(i?" ON":""),n.x,n.y-28),t.restore(),t.textAlign="left"}function ne(n){const a=e.dataFound&&e.nodesOn.length>0&&e.nodesOn.every(Boolean),i=e.stationRestored?"#54e38e":a?"#e0a43c":"#e05b65";if(t.save(),t.fillStyle="#182b40",t.fillRect(n.x-18,n.y+4,36,16),t.strokeStyle=i,t.lineWidth=2,t.strokeRect(n.x-18,n.y+4,36,16),t.fillStyle="#233a52",t.fillRect(n.x-5,n.y-30,10,36),t.strokeRect(n.x-5,n.y-30,10,36),t.fillStyle=i,t.shadowColor=i,t.shadowBlur=e.stationRestored?18:8,t.beginPath(),t.arc(n.x,n.y-36,5,0,Math.PI*2),t.fill(),t.shadowBlur=0,e.stationRestored){const l=Date.now()/700%1;for(let c=0;c<2;c++){const o=(l+c*.5)%1;t.strokeStyle=`rgba(84,227,142,${(1-o)*.6})`,t.lineWidth=2,t.beginPath(),t.arc(n.x,n.y-36,8+o*34,0,Math.PI*2),t.stroke()}}t.fillStyle="#ffffff",t.font="11px monospace",t.textAlign="center",t.fillText(e.stationRestored?"STATION ONLINE":"STATION OFFLINE",n.x,n.y-56),t.restore(),t.textAlign="left"}function ee(n){const a=!!e.flags[n.flag],i=a?"#54e38e":"#e0a43c",l=1+Math.sin(Date.now()/240+n.x)*(a?.04:.1);t.save(),t.fillStyle="#182b40",t.fillRect(n.x-17,n.y-10,34,28),t.strokeStyle=i,t.lineWidth=2,t.strokeRect(n.x-17,n.y-10,34,28),t.translate(n.x,n.y-24),t.scale(l,l),t.strokeStyle=i,t.shadowColor=i,t.shadowBlur=a?14:6,t.lineWidth=2,t.strokeRect(-8,-8,16,16),t.beginPath(),t.moveTo(-8,-8),t.lineTo(8,8),t.moveTo(8,-8),t.lineTo(-8,8),t.stroke(),t.shadowBlur=0,t.restore(),t.save(),t.fillStyle=i,t.font="10px monospace",t.textAlign="center",t.fillText((a?"✓ ":"")+n.title.split("//")[0].trim(),n.x,n.y+32),t.restore(),t.textAlign="left"}function ie(n){const a=.55+Math.sin(Date.now()/160)*.25;t.save(),t.fillStyle=`rgba(224,91,101,${.28+a*.25})`,t.fillRect(n.x,n.y,n.w,n.h),t.strokeStyle=`rgba(255,130,145,${a+.2})`,t.lineWidth=2,t.strokeRect(n.x,n.y,n.w,n.h),t.beginPath();for(let i=n.y+14;i<n.y+n.h;i+=22)t.moveTo(n.x,i),t.lineTo(n.x+n.w,i-12);t.stroke(),t.translate(n.x+n.w/2,n.y+n.h/2),t.rotate(-Math.PI/2),t.fillStyle="#ffd7dc",t.font="10px monospace",t.textAlign="center",t.fillText(n.label||"RÀO CẢN",0,4),t.restore(),t.textAlign="left"}function ae(n){const a=Math.hypot(e.player.x-n.x,e.player.y-n.y),i=a<90?.8:a<220?.3:.13,l=Date.now()/700;t.save(),t.translate(n.x,n.y),t.rotate(Math.PI/4+l*.25),t.strokeStyle=`rgba(242,247,255,${i})`,t.lineWidth=1.5,t.shadowColor=`rgba(255,255,255,${i})`,t.shadowBlur=a<90?12:4,t.strokeRect(-8,-8,16,16),t.strokeRect(-4,-4,8,8),t.shadowBlur=0,t.restore(),t.save(),t.strokeStyle=`rgba(215,138,255,${i*.5})`,t.lineWidth=1,t.beginPath(),t.arc(n.x,n.y,14+Math.sin(l*2)*2,0,Math.PI*2),t.stroke(),t.restore()}function le(n){if(!n)return;const{type:a,obj:i,index:l}=n;let c=null,o=i.y-46;a==="terminal"?(i.cond&&!E(i.cond)?c="[F] KIỂM TRA KHÓA":i.gives==="data"&&!e.dataFound?c="[F] TẢI DỮ LIỆU":c="[F] ĐỌC",o=i.y-28):a==="switch"?c=e.gateOpen?null:"[F] KÍCH HOẠT":a==="node"?c=e.nodesOn[l]?null:"[F] KÍCH HOẠT":a==="station"?(c=e.stationRestored?null:"[F] KHÔI PHỤC",o=i.y-72):a==="npc"?(c="[F] NÓI CHUYỆN",o=i.y-60):a==="relay"?(c=e.flags[i.flag]?null:"[F] KÍCH HOẠT",o=i.y-52):a==="glyph"&&(c="[F] CHẠM",o=i.y-34),c&&(t.save(),t.fillStyle="#ffffff",t.font="11px monospace",t.textAlign="center",t.shadowColor="#000000",t.shadowBlur=4,t.fillText(c,i.x,o),t.restore(),t.textAlign="left")}function ce(){const n=1+Math.sin(Date.now()/250)*.08,a=b===J.length-2;t.fillStyle="rgba(5,8,18,0.9)",t.fillRect(0,0,900,560),t.save(),t.translate(450,132),t.rotate(Math.PI/4),t.scale(n,n),t.shadowColor="#ffe66d",t.shadowBlur=30,t.fillStyle="#ffe66d",t.fillRect(-15,-15,30,30),t.fillStyle="#ffffff",t.fillRect(-7,-7,14,14),t.restore(),t.textAlign="center",t.shadowColor="#54e38e",t.shadowBlur=20,t.fillStyle="#54e38e",t.font="bold 32px monospace",t.fillText("CHƯƠNG "+(b+1)+" HOÀN TẤT",450,228),t.shadowBlur=0,t.fillStyle="#b8c7d9",t.font="13px monospace",t.fillText(h.sector,450,260);const i=X(h.epilogue);i&&(t.fillStyle="#ffe66d",t.font="12px monospace",t.fillText(i,450,288)),t.fillStyle="#ffffff",t.font="16px monospace",t.fillText("TIME   "+Et(e.elapsed),450,326),t.fillStyle=xt?"#ffe66d":"#b8c7d9",t.fillText("BEST   "+Et(S.best[b]??e.elapsed)+(xt?"   KỶ LỤC MỚI!":""),450,354);const l=J[b+1];t.fillStyle="#ffffff",t.font="15px monospace",t.fillText(l?"NHẤN ENTER // CHƯƠNG "+(b+2)+": "+l.title:"NHẤN ENTER",450,a?412:420),t.fillStyle="#7893a3",t.font="12px monospace",t.fillText("NHẤN R ĐỂ CHƠI LẠI CHƯƠNG",450,450),t.textAlign="left"}function he(){const n=D[e.world];if(t.drawImage(ln[e.world],0,0),Bt.forEach(l=>{t.fillStyle="#8f2638",t.fillRect(l.x,l.y,l.w,l.h),t.strokeStyle="#ff5268",t.lineWidth=2,t.strokeRect(l.x,l.y,l.w,l.h),t.fillStyle="rgba(255,120,135,0.35)",t.fillRect(l.x+5,l.y+5,l.w-10,5)}),Gt.forEach(l=>{(l.world===e.world||l.world==="both")&&!e.flags[l.flag]&&ie(l)}),e.stationRestored){const l=Date.now()/40%40;t.save(),t.beginPath(),t.rect(30,30,840,500),t.clip(),t.fillStyle="rgba(84,227,142,0.05)";for(let c=-40+l;c<560;c+=40)t.fillRect(30,c,840,6);t.restore()}qt.forEach(l=>{l.world!==e.world||e.flags[l.id]||!E(l.cond)||ae(l)}),Lt.forEach(l=>{if(l.world!==e.world)return;const c=l.cond&&!E(l.cond),o=c?"#6d5f8a":n.glow;t.fillStyle="#182b40",t.fillRect(l.x-15,l.y-18,30,36),t.strokeStyle=o,t.lineWidth=2,t.strokeRect(l.x-15,l.y-18,30,36),t.fillStyle=o,t.shadowColor=o,t.shadowBlur=12,t.fillRect(l.x-10,l.y-12,20,13),t.shadowBlur=0,c&&(t.fillStyle="rgba(10,8,20,0.85)",t.fillRect(l.x-4,l.y-7,8,6),t.fillStyle=o,t.fillRect(l.x-3,l.y-10,6,4)),l.gives&&!e.dataFound&&(t.save(),t.globalAlpha=.6+Math.sin(Date.now()/200)*.4,t.fillStyle="#ffe66d",t.font="bold 16px monospace",t.textAlign="center",t.fillText("!",l.x,l.y-26),t.restore(),t.textAlign="left")});const a=h.switch;if(a&&e.world===a.world&&(t.fillStyle=e.gateOpen?"#54e38e":"#e0a43c",t.fillRect(a.x-12,a.y-15,24,30),t.fillStyle="#ffffff",t.font="11px monospace",t.textAlign="center",t.fillText(e.gateOpen?"ON":"SWITCH",a.x,a.y-30),t.textAlign="left"),h.quest&&(h.quest.nodes.forEach((l,c)=>{l.world===e.world&&te(l,c)}),h.quest.station.world===e.world&&ne(h.quest.station)),ht.forEach(l=>{l.world===e.world&&ee(l)}),Mt.forEach(l=>{l.world===e.world&&E(l.cond)&&Zn(l)}),e.gateOpen)h.bridge&&e.world===1&&(t.fillStyle="rgba(64,224,208,0.25)",t.fillRect(625,265,65,30),t.strokeStyle="#40e0d0",t.lineWidth=3,t.strokeRect(625,265,65,30));else{const l=h.gate;t.fillStyle="#e05b65",t.fillRect(l.x,l.y,l.w,l.h),t.fillStyle="#ffffff",t.font="11px monospace",t.textAlign="center",t.fillText(h.gateLabel,l.x+l.w/2,235),t.textAlign="left"}(h.pickups||[]).forEach((l,c)=>{if(e.pickupsGot[c]||l.world!==e.world)return;const o=1+Math.sin(Date.now()/220+c)*.15;t.save(),t.translate(l.x,l.y),t.rotate(Math.PI/4),t.scale(o,o),t.shadowColor=n.glow,t.shadowBlur=16,t.fillStyle=n.glow,t.fillRect(-7,-7,14,14),t.fillStyle="#ffffff",t.fillRect(-3,-3,6,6),t.restore()});const i=h.core;if(!e.collected&&e.world===i.world){const l=h.finalCore&&!e.gateOpen,c=1+Math.sin(Date.now()/180)*(l?.05:.15);t.save(),t.translate(i.x,i.y),t.rotate(Math.PI/4),t.scale(c,c),t.shadowColor=l?"#e05b65":"#ffe66d",t.shadowBlur=l?10:22,t.fillStyle=l?"#7a3440":"#ffe66d",t.fillRect(-10,-10,20,20),t.fillStyle="#ffffff",t.fillRect(-5,-5,10,10),t.restore()}if(!h.finalCore||!e.gateOpen){const l=h.door;t.fillStyle=e.collected?"#54e38e":"#e05b65",t.fillRect(l.x,l.y,l.w,l.h),t.fillStyle="#ffffff",t.font="12px monospace",t.fillText(e.collected?"OPEN":"LOCKED",790,265)}if(zn(),!e.won&&!T.isOpen()&&w.classList.contains("hidden")&&le(on()),t.fillStyle="#ffffff",t.font="13px monospace",t.fillText("PARALLAX // "+h.title,45,65),t.textAlign="right",t.fillText(n.name,855,65),t.textAlign="left",M>0){t.save(),t.globalAlpha=Math.min(1,M/20),t.textAlign="center",t.font="bold 13px monospace",t.shadowColor="#ff5268",t.shadowBlur=10,t.fillStyle="#ff5268";const l=Math.max(110,Math.min(790,e.player.x));t.fillText("REALITY BLOCKED",l,e.player.y-42),t.restore(),t.textAlign="left"}if(L>0){t.fillStyle=e.world===0?`rgba(64,224,208,${L/60})`:`rgba(180,70,255,${L/60})`,t.fillRect(0,0,900,560);for(let l=0;l<8;l++){const c=Math.random()*560;t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(0,c,900,2)}}e.won&&!e.ending&&ce()}function un(n){const a=Math.min(100,n-Ot);Ot=n,Qn(a),he(),_t(),requestAnimationFrame(un)}T=wn({sfx:f});document.querySelector("#btn-save").addEventListener("click",n=>{n.currentTarget.blur(),B(),Dn({notify:!0})});document.querySelector("#btn-load").addEventListener("click",n=>{n.currentTarget.blur(),B(),cn({notify:!0})});document.querySelector("#btn-history").addEventListener("click",n=>{n.currentTarget.blur(),B(),Jn()});document.querySelector("#btn-archive").addEventListener("click",n=>{n.currentTarget.blur(),B(),gn()});document.querySelector("#modal-close").addEventListener("click",ot);lt.addEventListener("click",n=>{n.target===lt&&ot()});setInterval(z,8e3);window.addEventListener("beforeunload",z);document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&z()});Rt();cn()||Kt(!0);requestAnimationFrame(n=>{Ot=n,requestAnimationFrame(un)});

import{createClient as Ie}from"https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function i(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(o){if(o.ep)return;o.ep=!0;const r=i(o);fetch(o.href,r)}})();function Ce(e,t){const i=new Map;for(const r of e){const a=i.get(r.zekken),l=Number(r.length);(!a||l>Number(a.length)||l===Number(a.length)&&Number(r.weight||0)>Number(a.weight||0))&&i.set(r.zekken,r)}const n=new Map;for(const r of t){const a=i.get(r.zekken);if(!a)continue;const l=Number(a.length);n.has(l)||n.set(l,[]),n.get(l).push(a)}const o=[];for(const r of[...n.keys()].sort((a,l)=>l-a)){const a=n.get(r);if(a.every(l=>Number(l.weight)>0)&&a.sort((l,s)=>s.weight-l.weight),o.push(...a),o.length>=3)break}return o.slice(0,3)}function _e(e,t,i,n,o){return e.sort((r,a)=>r[t]!==a[t]?a[t]-r[t]:i&&r[i]!==a[i]?a[i]-r[i]:n&&r[n]!==a[n]?a[n]-r[n]:o&&r[o]!==a[o]?a[o]-r[o]:0)}function Be(e,t=3){return[...e||[]].sort((i,n)=>n.total_count===i.total_count?n.max_len===i.max_len?n.total_weight-i.total_weight:n.max_len-i.max_len:n.total_count-i.total_count).slice(0,t)}const de="https://pkjvdtvomqzcnfhkqven.supabase.co";if(location.hostname.endsWith(".taikai-kensundoudekka.pages.dev"))throw new Error("本番用ビルドはプレビューURLでは使用できません");const ze="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBranZkdHZvbXF6Y25maGtxdmVuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA3NDU2MjYsImV4cCI6MjA4NjMyMTYyNn0.Wn-igVmMwRbmR9ph5uNC4_HdOdclEccqNQWimRP-C38";let v=Ie(de,ze),x=0,g={},b=null,$=[],V=[],K=!0,M=null,le=10,A=[],q=[];console.log("🎣 システム起動");document.addEventListener("DOMContentLoaded",async function(){const t=new URLSearchParams(window.location.search).get("id");t?await Se(t):fe()});function fe(){document.getElementById("top-page").style.display="flex",document.getElementById("tournament-page").style.display="none",he()}window.enterTournament=function(){const e=document.getElementById("tournament-id-input").value.trim();if(!e){c("大会IDを入力してください",!0);return}window.location.href=`?id=${e}`};async function he(){const{data:e,error:t}=await v.from("tournaments").select("id, name, created_at").order("created_at",{ascending:!1}).limit(10),i=document.getElementById("tournament-list");if(t){console.error("大会一覧読み込みエラー:",t),i.innerHTML='<div style="color: #e74c3c;">読み込みに失敗しました</div>';return}if(!e||e.length===0){i.innerHTML='<div style="opacity: 0.6;">まだ大会がありません</div>';return}i.innerHTML=e.map(n=>`
        <div style="background: rgba(255,255,255,0.1); padding: 12px; border-radius: 8px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
            <div>
                <div style="font-weight: bold; font-size: 16px;">${n.name}</div>
                <div style="font-size: 12px; opacity: 0.7;">ID: ${n.id}</div>
            </div>
            <button class="btn btn-primary" onclick="window.location.href='?id=${n.id}'" style="padding: 8px 15px; font-size: 14px;">参加</button>
        </div>
    `).join("")}window.createTournament=async function(){const e=document.getElementById("new-tournament-id").value.trim(),t=document.getElementById("new-tournament-name").value.trim(),i=document.getElementById("new-tournament-admin-password").value.trim(),n=document.getElementById("new-tournament-staff-password").value.trim();if(!e||!t||!i){c("大会ID、大会名、管理者パスワードは必須です",!0);return}if(!/^[a-zA-Z0-9]+$/.test(e)){c("大会IDは半角英数字のみで入力してください",!0);return}console.log("🆕 大会作成:",{id:e,name:t});const{data:o,error:r}=await v.from("tournaments").insert({id:e,name:t,password:i,staff_password:n||null,rule_type:"limit_total_len",limit_count:0,sort1:"one_max_len",sort2:"one_max_weight",sort3:null,hide_ranking:!1}).select();if(r){console.error("❌ 大会作成エラー:",r),console.error("エラー詳細:",{message:r.message,details:r.details,hint:r.hint,code:r.code}),r.code==="23505"?c("❌ この大会IDは既に使用されています",!0):r.message&&r.message.includes("Failed to fetch")?(c("❌ Supabaseへの接続に失敗しました。ネットワークを確認してください。",!0),alert(`Supabase接続エラー

1. Supabaseプロジェクトが一時停止していないか確認
2. ネットワーク接続を確認
3. RLSポリシーが設定されているか確認

URL: ${de}`)):c(`❌ 大会の作成に失敗しました: ${r.message||"不明なエラー"}`,!0);return}c("✅ 大会を作成しました！"),document.getElementById("new-tournament-id").value="",document.getElementById("new-tournament-name").value="",document.getElementById("new-tournament-admin-password").value="",document.getElementById("new-tournament-staff-password").value="",await he(),setTimeout(()=>{window.location.href=`?id=${e}`},1500)};async function Se(e){b=e,console.log("📂 大会ID:",b);const{data:t,error:i}=await v.from("tournaments").select("*").eq("id",b).single();if(i||!t){console.error("大会取得エラー:",i),alert("大会が見つかりません"),fe();return}if(g=t,console.log("✅ 大会情報取得:",g),console.log("📋 大会ルール:",g.rule_type),console.log("📊 リミット匹数:",g.limit_count),console.log("🎯 優先順位1:",g.sort1),console.log("🎯 優先順位2:",g.sort2),console.log("🎯 優先順位3:",g.sort3),g.logo){console.log("🖼️ ロゴを読み込み中..."),document.querySelectorAll(".logo").forEach(l=>{l.src=g.logo,l.classList.add("visible")});const r=document.getElementById("logo-preview"),a=document.getElementById("logo-preview-img");r&&a&&(r.style.display="block",a.src=g.logo)}document.getElementById("tournament-name").textContent=g.name;const n=g.limit_count>0?`リミット${g.limit_count}匹`:"総力戦";document.getElementById("tournament-info").textContent=n,document.getElementById("top-page").style.display="none",document.getElementById("tournament-page").style.display="block",ee("ranking"),await F(),await S(),Ve(),x===2&&(document.getElementById("tournament-management-card").style.display="block",ge()),ke(),Le()}function Le(){M&&M.unsubscribe(),M=v.channel("tournament-updates").on("postgres_changes",{event:"*",schema:"public",table:"catches",filter:`tournament_id=eq.${b}`},()=>{K&&(console.log("⚡ リアルタイム更新"),S(),x>0&&R())}).subscribe(),console.log("📡 リアルタイム購読開始")}window.toggleRealtimeUpdate=function(){K=document.getElementById("realtime-toggle").checked;const e=document.getElementById("manual-refresh-btn");K?(e.style.display="none",S(),c("✅ 自動更新: ON"),console.log("📡 リアルタイム更新: ON")):(e.style.display="inline-block",c("⏸️ 自動更新: OFF（手動更新モード）"),console.log("⏸️ リアルタイム更新: OFF"))};window.manualRefreshRanking=async function(){c("🔄 更新中..."),await S(),x>0&&await R(),j&&c("✅ 更新しました")};window.switchTab=function(e){document.querySelectorAll(".tab").forEach((i,n)=>{i.classList.remove("active"),(e==="ranking"&&n===0||e==="input"&&n===1||e==="settings"&&n===2)&&i.classList.add("active")}),document.querySelectorAll(".view").forEach(i=>{i.classList.remove("active")}),e==="ranking"?(document.getElementById("ranking-view").classList.add("active"),S()):e==="input"?(document.getElementById("input-view").classList.add("active"),x>0?(document.getElementById("login-box").style.display="none",document.getElementById("input-form").style.display="block",F(),R()):(document.getElementById("login-box").style.display="block",document.getElementById("input-form").style.display="none")):e==="settings"&&(document.getElementById("settings-view").classList.add("active"),x===2&&(document.getElementById("rule-settings-card").style.display="block",Oe()),x>0&&F().then(()=>H())),ee(e)};function ee(e="ranking"){const t=document.getElementById("mode-title"),i=document.getElementById("mode-desc"),n=document.getElementById("operator-login-shortcut"),o=document.getElementById("input-tab"),r=document.getElementById("settings-tab"),a=document.getElementById("csv-export-btn"),l=document.getElementById("pdf-export-btn");if(x===0){t&&i&&(e==="input"?(t.textContent="運営者ログイン",i.textContent="パスワード入力後に検量・設定を操作できます"):e==="settings"?(t.textContent="共有モード",i.textContent="大会URLとQRコードを共有できます"):(t.textContent="観戦モード",i.textContent="参加者向けに順位と特別賞を見やすく表示しています")),n&&(n.style.display="block",n.textContent="運営者ログイン"),o&&(o.textContent="🔐 運営者ログイン"),r&&(r.textContent="📱 共有"),a&&(a.style.display="none"),l&&(l.style.display="none");return}const s=x===2?"管理者モード":"運営者モード";t&&i&&(t.textContent=s,i.textContent=x===2?"検量入力、大会設定、結果出力ができます":"検量入力と登録履歴の確認ができます"),n&&(n.style.display="block",n.textContent=e==="input"?"順位表へ":"検量入力へ",n.onclick=()=>switchTab(e==="input"?"ranking":"input")),o&&(o.textContent="📝 検量入力"),r&&(r.textContent=x===2?"⚙️ 設定":"📱 共有"),a&&(a.style.display=x===2?"block":"none"),l&&(l.style.display=x===2?"block":"none")}window.login=async function(){const e=document.getElementById("password-input").value;if(e===g.password)x=2,c("✅ 管理者としてログイン"),me("管理者");else if(e===g.staff_password)x=1,c("✅ 運営スタッフとしてログイン"),me("運営スタッフ");else{c("パスワードが違います",!0);return}if(console.log("🔐 ログイン成功 AUTH_LEVEL:",x),ee("input"),document.getElementById("login-box").style.display="none",document.getElementById("input-form").style.display="block",x>=1&&document.querySelectorAll(".admin-only").forEach(t=>{t.style.display="block"}),x===2){const t=document.getElementById("tournament-management-card");t&&(t.style.display="block",ge())}F(),R()};window.logout=function(){Je("ログアウトしますか？",async()=>{x=0,M&&(M.unsubscribe(),M=null),c("ログアウトしました"),console.log("🔓 ログアウト"),window.location.href="/"})};function me(e){const t=document.getElementById("login-status"),i=document.getElementById("login-status-text");i.textContent=`${e}としてログイン中`,t.style.display="block",ee()}async function F(){console.log("👥 選手データ読み込み開始");const{data:e,error:t}=await v.from("players").select("*").eq("tournament_id",b).order("zekken");if(t){console.error("❌ 選手読み込みエラー:",t);return}$=e||[],console.log("✅ 選手データ読み込み完了:",$.length,"人"),$.length>0&&console.log("📋 選手サンプル:",$[0]);const i=document.getElementById("player-select");i.innerHTML='<option value="">選手を選択してください</option>',$.forEach(n=>{const o=document.createElement("option");o.value=n.zekken,o.textContent=`${n.zekken}番: ${n.name}${n.club?` (${n.club})`:""}`,i.appendChild(o)})}function be(e){return e.replace(/[Ａ-Ｚａ-ｚ０-９]/g,function(t){return String.fromCharCode(t.charCodeAt(0)-65248)})}function Te(e){return e.replace(/[\u30A1-\u30F6]/g,function(t){const i=t.charCodeAt(0)-96;return String.fromCharCode(i)})}function Fe(e){return e.replace(/[\u3041-\u3096]/g,function(t){const i=t.charCodeAt(0)+96;return String.fromCharCode(i)})}function U(e){if(!e)return{original:"",hiragana:"",katakana:"",halfWidth:""};const t=Te(e),i=Fe(e),n=be(e);return{original:e,hiragana:t,katakana:i,halfWidth:n}}window.searchPlayer=function(){const e=document.getElementById("player-search"),t=document.getElementById("clear-search-btn"),i=document.getElementById("search-result-count"),n=document.getElementById("player-select"),o=e.value.trim();if(console.log("🔍 検索クエリ:",o),console.log("🔍 選手データ数:",$.length),$.length>0&&(console.log("📋 選手データサンプル（最初の3人）:"),$.slice(0,3).forEach(l=>{console.log(`  - ${l.zekken}番: ${l.name} (${l.club||"所属なし"})`)})),t.style.display=o?"block":"none",!o){n.innerHTML='<option value="">選手を選択してください</option>',$.forEach(l=>{const s=document.createElement("option");s.value=l.zekken,s.textContent=`${l.zekken}番: ${l.name}${l.club?` (${l.club})`:""}`,n.appendChild(s)}),i.textContent="";return}const r=U(o);console.log("🔧 正規化された検索クエリ:",{元:r.original,ひらがな:r.hiragana,カタカナ:r.katakana,半角:r.halfWidth});const a=$.filter(l=>{if(l.zekken.toString()===o||l.zekken.toString()===r.halfWidth)return console.log("✅ ゼッケン一致:",l.zekken),!0;if(l.reading){const s=U(l.reading);if(l.reading.includes(o))return console.log("✅ 読み仮名一致（完全）:",l.reading,"検索:",o),!0;if(s.hiragana.includes(r.hiragana)&&r.hiragana!=="")return console.log("✅ 読み仮名一致（ひらがな）:",l.reading,"検索:",o),!0;if(s.katakana.includes(r.katakana)&&r.katakana!=="")return console.log("✅ 読み仮名一致（カタカナ）:",l.reading,"検索:",o),!0}if(l.name){const s=U(l.name);if(l.name.includes(o))return console.log("✅ 名前一致（完全）:",l.name,"検索:",o),!0;if(s.hiragana.includes(r.hiragana)&&r.hiragana!=="")return console.log("✅ 名前一致（ひらがな）:",l.name,"検索:",o),!0;if(s.katakana.includes(r.katakana)&&r.katakana!=="")return console.log("✅ 名前一致（カタカナ）:",l.name,"検索:",o),!0;if(s.halfWidth.includes(r.halfWidth)&&r.halfWidth!=="")return console.log("✅ 名前一致（半角）:",l.name,"検索:",o),!0;const d=l.name.toLowerCase(),p=o.toLowerCase();if(d.includes(p))return console.log("✅ 名前一致（英語）:",l.name,"検索:",o),!0}if(l.club){const s=U(l.club);if(l.club.includes(o))return console.log("✅ 所属一致（完全）:",l.club,"検索:",o),!0;if(s.hiragana.includes(r.hiragana)&&r.hiragana!=="")return console.log("✅ 所属一致（ひらがな）:",l.club,"検索:",o),!0;if(s.katakana.includes(r.katakana)&&r.katakana!=="")return console.log("✅ 所属一致（カタカナ）:",l.club,"検索:",o),!0;if(s.halfWidth.includes(r.halfWidth)&&r.halfWidth!=="")return console.log("✅ 所属一致（半角）:",l.club,"検索:",o),!0;const d=l.club.toLowerCase(),p=o.toLowerCase();if(d.includes(p))return console.log("✅ 所属一致（英語）:",l.club,"検索:",o),!0}return!1});console.log("🔍 検索結果:",a.length,"件"),n.innerHTML='<option value="">選手を選択してください</option>',a.length===0?(i.textContent="該当する選手が見つかりません",i.style.color="#ff6b6b"):(a.forEach(l=>{const s=document.createElement("option");s.value=l.zekken,s.textContent=`${l.zekken}番: ${l.name}${l.club?` (${l.club})`:""}`,n.appendChild(s)}),i.textContent=`${a.length}件の選手が見つかりました`,i.style.color="#51cf66",a.length===1&&(n.value=a[0].zekken))};window.clearSearch=function(){const e=document.getElementById("player-search"),t=document.getElementById("clear-search-btn"),i=document.getElementById("search-result-count"),n=document.getElementById("player-select");e.value="",t.style.display="none",i.textContent="",n.innerHTML='<option value="">選手を選択してください</option>',$.forEach(o=>{const r=document.createElement("option");r.value=o.zekken,r.textContent=`${o.zekken}番: ${o.name}${o.club?` (${o.club})`:""}`,n.appendChild(r)})};window.switchInputMode=function(e){const t=document.getElementById("zekken-input-mode"),i=document.getElementById("search-input-mode"),n=document.getElementById("tab-zekken"),o=document.getElementById("tab-search"),r=getComputedStyle(document.documentElement).getPropertyValue("--primary-color").trim(),a=getComputedStyle(document.documentElement).getPropertyValue("--secondary-color").trim(),l=getComputedStyle(document.documentElement).getPropertyValue("--heading-color").trim();e==="zekken"?(t.style.display="block",i.style.display="none",n.style.background=`linear-gradient(135deg, ${r} 0%, ${a} 100%)`,n.style.color=l,n.style.border="none",n.style.boxShadow="0 4px 15px rgba(102, 126, 234, 0.4)",o.style.background="rgba(255, 255, 255, 0.1)",o.style.color="rgba(255, 255, 255, 0.6)",o.style.border="2px solid rgba(255, 255, 255, 0.2)",o.style.boxShadow="none",setTimeout(()=>{document.getElementById("zekken-input").focus()},100)):(t.style.display="none",i.style.display="block",o.style.background=`linear-gradient(135deg, ${r} 0%, ${a} 100%)`,o.style.color=l,o.style.border="none",o.style.boxShadow="0 4px 15px rgba(102, 126, 234, 0.4)",n.style.background="rgba(255, 255, 255, 0.1)",n.style.color="rgba(255, 255, 255, 0.6)",n.style.border="2px solid rgba(255, 255, 255, 0.2)",n.style.boxShadow="none",setTimeout(()=>{document.getElementById("player-search").focus()},100))};window.onZekkenInput=function(){const e=document.getElementById("zekken-input"),t=document.getElementById("player-info-display"),i=document.getElementById("player-name-display"),n=document.getElementById("player-club-display"),o=document.getElementById("player-error-display"),r=parseInt(e.value);if(!r||isNaN(r)){t.style.display="none",o.style.display="none";return}const a=$.find(l=>l.zekken===r);a?(t.style.display="block",o.style.display="none",i.textContent=`${a.zekken}番: ${a.name}`,n.textContent=a.club?`所属: ${a.club}`:"所属なし",console.log("✅ 選手が見つかりました:",a)):(t.style.display="none",o.style.display="block",console.log("❌ 選手が見つかりません:",r))};window.registerCatch=async function(){const e=document.getElementById("register-catch");if(e.disabled)return;if(x===0){c("ログインが必要です",!0);return}const t=document.getElementById("zekken-input-mode").style.display!=="none";let i;t?i=parseInt(document.getElementById("zekken-input").value):i=parseInt(document.getElementById("player-select").value);const n=parseFloat(document.getElementById("length-input").value),o=parseFloat(document.getElementById("weight-input").value)||0;if(console.log("📝 登録データ:",{zekken:i,length:n,weight:o,mode:t?"ゼッケン":"検索"}),!i){c("選手を選択してください",!0);return}if(!n||n<=0){c("長寸を入力してください",!0);return}const r=$.find(d=>d.zekken==i);if(!r){c("選手が見つかりません",!0);return}const a=r.name,l=e.closest(".card"),s=e.textContent;e.disabled=!0,e.textContent="登録中…",l.inert=!0;try{const{error:d}=await v.from("catches").insert({tournament_id:b,zekken:i,length:n,weight:o}).abortSignal(AbortSignal.timeout(15e3));if(d)throw d}catch(d){console.error("登録エラー:",d),c("登録を確認できません。再送前に更新して履歴を確認してください",!0);return}finally{l.inert=!1,e.disabled=!1,e.textContent=s}console.log("✅ 登録成功"),c(`✅ ${a}: ${n}cm ${o>0?o+"g":""} を登録しました！`),t?(document.getElementById("zekken-input").value="",document.getElementById("player-info-display").style.display="none",document.getElementById("player-error-display").style.display="none",document.getElementById("zekken-input").focus()):document.getElementById("player-select").value="",document.getElementById("length-input").value="",document.getElementById("weight-input").value="",await R(),await S()};async function R(){console.log("📋 履歴読み込み開始"),console.log("👥 ALL_PLAYERS:",$);const e={};$.forEach(o=>{e[o.zekken]=o.name}),console.log("🗺️ playerMap:",e);const{data:t,error:i}=await v.from("catches").select("*").eq("tournament_id",b).order("created_at",{ascending:!1}).limit(50);if(i){console.error("❌ 履歴読み込みエラー:",i);return}V=t||[],console.log("✅ 履歴読み込み完了:",V.length,"件");const n=document.getElementById("history-list");if(V.length===0){n.innerHTML='<div class="empty-state">まだ履歴がありません</div>';return}n.innerHTML=V.map(o=>{const r=e[o.zekken]||"未登録",a=new Date(o.created_at).toLocaleString("ja-JP",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"});return`
            <div class="history-item" style="
                background: rgba(255, 255, 255, 0.05);
                padding: 15px;
                border-radius: 10px;
                margin-bottom: 10px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                border-left: 4px solid #667eea;
            ">
                <div style="flex: 1;">
                    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 5px;">
                        <strong style="font-size: 18px; color: var(--heading-color);">${o.zekken}番</strong>
                        <span style="font-size: 16px; color: var(--heading-color);">${r}</span>
                    </div>
                    <div style="display: flex; align-items: center; gap: 15px;">
                        <span style="color: #51cf66; font-weight: bold; font-size: 16px;">📏 ${o.length}cm</span>
                        ${o.weight>0?`<span style="color: #ffd93d; font-weight: bold; font-size: 16px;">⚖️ ${o.weight}g</span>`:""}
                    </div>
                    <div style="font-size: 12px; color: var(--heading-color); opacity: 0.7; margin-top: 5px;">🕐 ${a}</div>
                </div>
                ${x>=1?`
                <div style="display: flex; gap: 8px;">
                    <button class="btn btn-primary" onclick="editCatch(${o.id}, ${o.zekken}, ${o.length}, ${o.weight})" style="padding: 8px 15px; font-size: 14px; display: flex; align-items: center; gap: 4px; justify-content: center; white-space: nowrap;">
                        <span style="font-size: 16px;">✏️</span>
                        <span>編集</span>
                    </button>
                    <button class="btn btn-danger" onclick="deleteCatch(${o.id})" style="padding: 8px 15px; font-size: 14px; display: flex; align-items: center; gap: 4px; justify-content: center; white-space: nowrap;">
                        <span style="font-size: 16px;">🗑️</span>
                        <span>削除</span>
                    </button>
                </div>
                `:""}
            </div>
        `}).join("")}window.editCatch=async function(e,t,i,n){if(x<1){c("運営者または管理者権限が必要です",!0);return}const o=$.find(a=>a.zekken===t),r=o?o.name:`${t}番`;Pe(e,t,r,i,n)};function Pe(e,t,i,n,o){const r=`
        <div id="edit-catch-dialog" style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            backdrop-filter: blur(5px);
        ">
            <div style="
                background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
                padding: 30px;
                border-radius: 20px;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
                max-width: 500px;
                width: 90%;
                animation: slideIn 0.3s ease-out;
            ">
                <h2 style="margin-bottom: 20px; color: white; font-size: 24px; text-align: center;">
                    ✏️ 釣果編集
                </h2>
                
                <div style="background: rgba(255, 255, 255, 0.1); padding: 15px; border-radius: 10px; margin-bottom: 20px; text-align: center;">
                    <div style="font-size: 20px; font-weight: bold; color: white;">${t}番: ${i}</div>
                </div>
                
                <div style="background: rgba(255, 255, 255, 0.1); padding: 20px; border-radius: 10px; margin-bottom: 20px;">
                    <div style="margin-bottom: 15px;">
                        <label style="display: block; color: white; margin-bottom: 5px; font-weight: bold;">長寸 (cm) <span style="color: #ff6b6b;">*</span></label>
                        <input type="number" id="edit-length-input" value="${n}" step="0.1" style="
                            width: 100%;
                            padding: 12px;
                            border: 2px solid rgba(255, 255, 255, 0.3);
                            border-radius: 8px;
                            background: rgba(255, 255, 255, 0.9);
                            font-size: 16px;
                            box-sizing: border-box;
                        ">
                    </div>
                    
                    <div>
                        <label style="display: block; color: white; margin-bottom: 5px; font-weight: bold;">重量 (g)</label>
                        <input type="number" id="edit-weight-input" value="${o||""}" placeholder="任意" style="
                            width: 100%;
                            padding: 12px;
                            border: 2px solid rgba(255, 255, 255, 0.3);
                            border-radius: 8px;
                            background: rgba(255, 255, 255, 0.9);
                            font-size: 16px;
                            box-sizing: border-box;
                        ">
                    </div>
                </div>
                
                <div style="display: flex; gap: 10px; justify-content: center;">
                    <button id="edit-catch-cancel-btn" style="
                        padding: 12px 30px;
                        background: rgba(255, 255, 255, 0.2);
                        color: white;
                        border: 2px solid rgba(255, 255, 255, 0.5);
                        border-radius: 25px;
                        cursor: pointer;
                        font-size: 16px;
                        font-weight: bold;
                        transition: all 0.3s ease;
                    ">キャンセル</button>
                    
                    <button id="edit-catch-save-btn" style="
                        padding: 12px 40px;
                        background: linear-gradient(135deg, #51cf66 0%, #37b24d 100%);
                        color: white;
                        border: 2px solid rgba(255, 255, 255, 0.8);
                        border-radius: 25px;
                        cursor: pointer;
                        font-size: 16px;
                        font-weight: bold;
                        transition: all 0.3s ease;
                        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
                    ">✅ 保存</button>
                </div>
            </div>
        </div>
    `;document.body.insertAdjacentHTML("beforeend",r);const a=document.getElementById("edit-catch-dialog"),l=document.getElementById("edit-length-input"),s=document.getElementById("edit-weight-input"),d=document.getElementById("edit-catch-cancel-btn"),p=document.getElementById("edit-catch-save-btn");d.onclick=()=>{a.remove()},p.onclick=async()=>{const u=parseFloat(l.value),h=parseFloat(s.value)||0;if(!u||u<=0){c("長寸を入力してください",!0);return}a.remove();const{error:k}=await v.from("catches").update({length:u,weight:h}).eq("id",e);if(k){console.error("❌ 更新エラー:",k),c("❌ 更新に失敗しました",!0);return}c(`✅ ${i}の釣果を更新しました`),await R(),await S()},l.addEventListener("keypress",u=>{u.key==="Enter"&&p.click()}),s.addEventListener("keypress",u=>{u.key==="Enter"&&p.click()}),a.addEventListener("click",u=>{u.target===a&&a.remove()}),l.focus(),l.select()}window.deleteCatch=async function(e){if(x<1){c("運営者または管理者権限が必要です",!0);return}De(e)};function De(e){document.body.insertAdjacentHTML("beforeend",`
        <div id="delete-confirm-dialog" style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            backdrop-filter: blur(5px);
            animation: fadeIn 0.2s ease-out;
        ">
            <div style="
                background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
                padding: 30px;
                border-radius: 20px;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
                max-width: 400px;
                width: 90%;
                animation: slideIn 0.3s ease-out;
            " onclick="event.stopPropagation()">
                <h2 style="margin-bottom: 20px; color: white; font-size: 24px; text-align: center;">
                    🗑️ 削除確認
                </h2>
                
                <div style="background: rgba(255, 255, 255, 0.1); padding: 20px; border-radius: 10px; margin-bottom: 20px;">
                    <p style="color: white; font-size: 16px; line-height: 1.6; margin: 0; text-align: center;">
                        この記録を削除しますか？<br>
                        <span style="font-size: 14px; opacity: 0.9; margin-top: 10px; display: block;">削除すると順位表も更新されます。</span>
                    </p>
                </div>
                
                <div style="display: flex; gap: 10px; justify-content: center;">
                    <button id="delete-cancel-btn" style="
                        padding: 12px 30px;
                        background: rgba(255, 255, 255, 0.2);
                        color: white;
                        border: 2px solid rgba(255, 255, 255, 0.5);
                        border-radius: 25px;
                        cursor: pointer;
                        font-size: 16px;
                        font-weight: bold;
                        transition: all 0.3s ease;
                    ">キャンセル</button>
                    
                    <button id="delete-confirm-btn" style="
                        padding: 12px 40px;
                        background: linear-gradient(135deg, #ff6b6b 0%, #e74c3c 100%);
                        color: white;
                        border: 2px solid rgba(255, 255, 255, 0.8);
                        border-radius: 25px;
                        cursor: pointer;
                        font-size: 16px;
                        font-weight: bold;
                        transition: all 0.3s ease;
                        box-shadow: 0 4px 15px rgba(255, 107, 107, 0.4);
                    ">削除する</button>
                </div>
            </div>
        </div>
    `);const i=document.getElementById("delete-confirm-dialog"),n=document.getElementById("delete-cancel-btn"),o=document.getElementById("delete-confirm-btn");n.onclick=()=>{i.remove()},i.onclick=()=>{i.remove()},o.onclick=async()=>{i.remove();const{error:r}=await v.from("catches").delete().eq("id",e);if(r){console.error("❌ 削除エラー:",r),c("❌ 削除に失敗しました",!0);return}c("✅ 削除しました"),await R(),await S()},n.onmouseenter=()=>{n.style.background="rgba(255, 255, 255, 0.3)",n.style.transform="translateY(-2px)"},n.onmouseleave=()=>{n.style.background="rgba(255, 255, 255, 0.2)",n.style.transform="translateY(0)"},o.onmouseenter=()=>{o.style.transform="translateY(-2px)",o.style.boxShadow="0 6px 20px rgba(255, 107, 107, 0.6)"},o.onmouseleave=()=>{o.style.transform="translateY(0)",o.style.boxShadow="0 4px 15px rgba(255, 107, 107, 0.4)"}}let j=!1,X=0,re=0,ae=0,pe=0,Z=0,G=0;function ue(e,t){re++,Z=0,ae++,j=!1,A=[],q=[],document.querySelectorAll("#player-detail-modal").forEach(n=>n.remove());for(const n of["ranking-list","biggest-fish-list","smallest-fish-list","total-count-list"])document.getElementById(n).replaceChildren();for(const n of["ranking-list","show-more-btn","tournament-summary"])document.getElementById(n).style.display="none";document.querySelector(".prize-grid").style.display="none";const i=document.getElementById("ranking-hidden-message");i.querySelector("h3").textContent=e,i.querySelector("p").textContent=t,i.style.display="block"}function se(){ue("通信を確認しています","接続が戻ると、順位の公開状態を確認して自動で表示します。")}setInterval(()=>{g.id&&!document.hidden&&!G&&S(!0)},5e3);document.addEventListener("visibilitychange",()=>{b&&(document.hidden&&x<2?(X++,ue("公開状態を確認中です","しばらくお待ちください。")):document.hidden||S())});window.addEventListener("offline",()=>{b&&(X++,se())});window.addEventListener("online",()=>{b&&S()});async function S(e=!1){if(!b||document.hidden&&x<2)return;const t=++X;G=t;const i=await v.from("tournaments").select("hide_ranking").eq("id",b).single().abortSignal(AbortSignal.timeout(4500));if(G===t&&(G=0),t!==X)return;if(i.error||typeof i.data?.hide_ranking!="boolean"){se();return}if(g.hide_ranking=i.data.hide_ranking,x===2&&!document.getElementById("hide-ranking").disabled&&ne(),g.hide_ranking&&x<2){ue("順位は現在非表示です","公開されると、この画面に順位と特別賞が自動で表示されます。");return}if(e&&(Z||j&&(!K||Date.now()-pe<3e4)))return;const n=++re;Z=n;const{data:o,error:r}=await v.from("catches").select("*").eq("tournament_id",b).abortSignal(AbortSignal.timeout(1e4));if(n!==re)return;if(Z=0,r){se();return}j=!0,pe=Date.now(),document.getElementById("ranking-list").style.display="block",document.getElementById("ranking-hidden-message").style.display="none",document.getElementById("tournament-summary").style.display="",document.querySelector(".prize-grid").style.display="";const a=o||[];if(console.log("📊 釣果データ:",a.length,"件"),ye(a,0),a.length===0){A=[],q=[],document.getElementById("ranking-list").innerHTML='<div class="empty-state">まだ釣果がありません</div>',document.getElementById("biggest-fish-list").innerHTML='<div class="empty-state">まだ釣果がありません</div>',document.getElementById("smallest-fish-list").innerHTML='<div class="empty-state">まだ釣果がありません</div>',document.getElementById("total-count-list").innerHTML='<div class="empty-state">まだ釣果がありません</div>';return}const l={};$.forEach(y=>{l[y.zekken]=y});const s={};a.forEach(y=>{s[y.zekken]||(s[y.zekken]={zekken:y.zekken,lengths:[],weights:[],min_len:y.length,max_len:y.length,min_weight:y.weight||0,max_weight:y.weight||0}),s[y.zekken].lengths.push(y.length),s[y.zekken].weights.push(y.weight||0),s[y.zekken].min_len=Math.min(s[y.zekken].min_len,y.length),s[y.zekken].max_len=Math.max(s[y.zekken].max_len,y.length),s[y.zekken].min_weight=Math.min(s[y.zekken].min_weight,y.weight||0),s[y.zekken].max_weight=Math.max(s[y.zekken].max_weight,y.weight||0)});const d=Object.values(s).map(y=>{const T=[...y.lengths].sort((w,C)=>C-w),z=[...y.weights].sort((w,C)=>C-w),f=g.limit_count||999;console.log(`📊 選手${y.zekken}番の計算:`,{全釣果数:y.lengths.length,リミット匹数:f,全長寸:T,リミット長寸:T.slice(0,f)});const I=z.slice(0,f).reduce((w,C)=>w+C,0),m=T.slice(0,f).reduce((w,C)=>w+C,0);return{zekken:y.zekken,count:y.lengths.length,max_len:y.max_len,min_len:y.min_len,max_weight:y.max_weight,min_weight:y.min_weight,one_max_len:y.max_len,one_max_weight:y.max_weight,total_weight:y.weights.reduce((w,C)=>w+C,0),total_count:y.lengths.length,limit_weight:I,limit_total_len:m}}),p=D(),u=g.sort1||null,h=g.sort2||null,k=g.sort3||null;_e(d,p,u,h,k),A=d,q=Ce(a,d),ye(a,d.length),console.log("✅ ランキング計算完了:",d.length,"人");const E=document.getElementById("show-biggest-fish")?.checked??!0;E?(document.querySelector(".prize-grid")?.style.setProperty("display","grid"),Re(q,l)):document.getElementById("biggest-fish-list").closest(".card").style.display="none";const _=document.getElementById("show-smallest-fish")?.checked??!0;_?(document.querySelector(".prize-grid")?.style.setProperty("display","grid"),Ne(d,l)):document.getElementById("smallest-fish-list").closest(".card").style.display="none";const B=document.getElementById("show-total-count")?.checked??!0;B?(document.querySelector(".prize-grid")?.style.setProperty("display","grid"),Me(d,l)):document.getElementById("total-count-list").closest(".card").style.display="none",!E&&!_&&!B&&document.querySelector(".prize-grid")?.style.setProperty("display","none"),we(d,l)}function ye(e,t){const i=document.getElementById("summary-players"),n=document.getElementById("summary-scored-players"),o=document.getElementById("summary-catches"),r=document.getElementById("summary-updated"),a=document.getElementById("summary-rule");if(!i||!n||!o||!r||!a)return;const l=e.reduce((p,u)=>u.created_at?p?new Date(u.created_at)>new Date(p.created_at)?u:p:u:p,null);i.textContent=`${$.length}名`,n.textContent=`${t}名`,o.textContent=`${e.length}枚`,r.textContent=l?Ae(l.created_at):"-";const s=te(),d=g.limit_count>0?` / ${g.limit_count}匹リミット`:" / 無制限";a.textContent=`${s}${d}`}function Ae(e){const t=new Date(e);return Number.isNaN(t.getTime())?"-":t.toLocaleString("ja-JP",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}function Re(e,t){const i=document.getElementById("biggest-fish-list").closest(".card");i.style.display="block";const n=document.getElementById("biggest-fish-list");n.innerHTML=e.map((o,r)=>{const a=t[o.zekken]||{},l=a.name||"未登録",s=a.club||"";let d,p,u,h;return r===0?(d="linear-gradient(135deg, #FFD700, #FFA500)",p="#FFD700",u="#000",h="🥇"):r===1?(d="linear-gradient(135deg, #C0C0C0, #A8A8A8)",p="#C0C0C0",u="#000",h="🥈"):(d="linear-gradient(135deg, #CD7F32, #B87333)",p="#CD7F32",u="#FFF",h="🥉"),`
            <div class="ranking-item" style="
                padding: 12px;
                margin-bottom: 10px;
                background: ${d};
                border: 3px solid ${p};
                border-radius: 12px;
                box-shadow: 0 4px 8px rgba(0,0,0,0.2);
            ">
                <div class="ranking-header">
                    <div style="font-size: 20px; font-weight: bold; color: ${u};">
                        ${h} ${r+1}位
                    </div>
                    <div>
                        <div style="font-size: 16px; font-weight: bold; color: ${u};">${o.zekken}番: ${l}</div>
                        ${s?`<div style="font-size: 12px; opacity: 0.8; color: ${u};">${s}</div>`:""}
                    </div>
                </div>
                <div class="ranking-stats">
                    <div class="stat">
                        <div class="stat-label" style="font-size: 12px; color: ${u}; opacity: 0.9;">最大長寸</div>
                        <div class="stat-value" style="color: ${u}; font-size: 20px; font-weight: bold;">${Number(o.length).toFixed(1)}cm</div>
                    </div>
                </div>
            </div>
        `}).join("")}function Ne(e,t){const i=document.getElementById("smallest-fish-list").closest(".card");i.style.display="block";const n=[...e].sort((l,s)=>l.min_len===s.min_len?l.min_weight-s.min_weight:l.min_len-s.min_len),o=new Set,r=[];for(const l of n)if(!o.has(l.zekken)&&(r.push(l),o.add(l.zekken),r.length===3))break;const a=document.getElementById("smallest-fish-list");a.innerHTML=r.map((l,s)=>{const d=t[l.zekken]||{},p=d.name||"未登録",u=d.club||"";let h,k,E,_;return s===0?(h="linear-gradient(135deg, #FFD700, #FFA500)",k="#FFD700",E="#000",_="🥇"):s===1?(h="linear-gradient(135deg, #C0C0C0, #A8A8A8)",k="#C0C0C0",E="#000",_="🥈"):(h="linear-gradient(135deg, #CD7F32, #B87333)",k="#CD7F32",E="#FFF",_="🥉"),`
            <div class="ranking-item" style="
                padding: 12px;
                margin-bottom: 10px;
                background: ${h};
                border: 3px solid ${k};
                border-radius: 12px;
                box-shadow: 0 4px 8px rgba(0,0,0,0.2);
            ">
                <div class="ranking-header">
                    <div style="font-size: 20px; font-weight: bold; color: ${E};">
                        ${_} ${s+1}位
                    </div>
                    <div>
                        <div style="font-size: 16px; font-weight: bold; color: ${E};">${l.zekken}番: ${p}</div>
                        ${u?`<div style="font-size: 12px; opacity: 0.8; color: ${E};">${u}</div>`:""}
                    </div>
                </div>
                <div class="ranking-stats">
                    <div class="stat">
                        <div class="stat-label" style="font-size: 12px; color: ${E}; opacity: 0.9;">最小長寸</div>
                        <div class="stat-value" style="color: ${E}; font-size: 20px; font-weight: bold;">${l.min_len.toFixed(1)}cm</div>
                    </div>
                </div>
            </div>
        `}).join("")}function Me(e,t){const i=document.getElementById("total-count-list").closest(".card");i.style.display="block";const n=[...e].sort((r,a)=>a.total_count===r.total_count?a.max_len===r.max_len?a.total_weight-r.total_weight:a.max_len-r.max_len:a.total_count-r.total_count).slice(0,3),o=document.getElementById("total-count-list");o.innerHTML=n.map((r,a)=>{const l=t[r.zekken]||{},s=l.name||"未登録",d=l.club||"";let p,u,h,k;return a===0?(p="linear-gradient(135deg, #FFD700, #FFA500)",u="#FFD700",h="#000",k="🥇"):a===1?(p="linear-gradient(135deg, #C0C0C0, #A8A8A8)",u="#C0C0C0",h="#000",k="🥈"):(p="linear-gradient(135deg, #CD7F32, #B87333)",u="#CD7F32",h="#FFF",k="🥉"),`
            <div class="ranking-item" style="
                padding: 12px;
                margin-bottom: 10px;
                background: ${p};
                border: 3px solid ${u};
                border-radius: 12px;
                box-shadow: 0 4px 8px rgba(0,0,0,0.2);
            ">
                <div class="ranking-header">
                    <div style="font-size: 20px; font-weight: bold; color: ${h};">
                        ${k} ${a+1}位
                    </div>
                    <div>
                        <div style="font-size: 16px; font-weight: bold; color: ${h};">${r.zekken}番: ${s}</div>
                        ${d?`<div style="font-size: 12px; opacity: 0.8; color: ${h};">${d}</div>`:""}
                    </div>
                </div>
                <div class="ranking-stats">
                    <div class="stat">
                        <div class="stat-label" style="font-size: 12px; color: ${h}; opacity: 0.9;">累計枚数</div>
                        <div class="stat-value" style="color: ${h}; font-size: 20px; font-weight: bold;">${r.total_count}枚</div>
                    </div>
                    <div class="stat">
                        <div class="stat-label" style="font-size: 12px; color: ${h}; opacity: 0.9;">最大長寸</div>
                        <div class="stat-value" style="color: ${h}; font-size: 20px; font-weight: bold;">${r.max_len.toFixed(1)}cm</div>
                    </div>
                </div>
            </div>
        `}).join("")}function xe(){const t=getComputedStyle(document.documentElement).getPropertyValue("--primary-color").trim().replace("#",""),i=parseInt(t.substr(0,2),16),n=parseInt(t.substr(2,2),16),o=parseInt(t.substr(4,2),16);return(i*299+n*587+o*114)/1e3>180}function we(e,t){const i=D(),n=g.sort1||null,o=g.sort2||null,r=g.limit_count||0,a=xe(),l=a?"#1a1a1a":"white",s=a?"0.7":"0.9",d=Math.min(le,e.length),p=e.slice(0,d),u=document.getElementById("ranking-list");u.innerHTML=p.map((k,E)=>{const _=E<3,B=t[k.zekken]||{},y=B.name||"未登録",T=B.club||"";let z="",f="transparent",I="2px",m="0 4px 8px rgba(0,0,0,0.2)";E===0?(z="🏆",f="#FFD700",I="4px",m="0 6px 16px rgba(255, 215, 0, 0.4)"):E===1?(z="🥈",f="#C0C0C0",I="4px",m="0 6px 16px rgba(192, 192, 192, 0.4)"):E===2&&(z="🥉",f="#CD7F32",I="4px",m="0 6px 16px rgba(205, 127, 50, 0.4)");let w=te();(i==="limit_total_len"||i==="limit_weight")&&r>0&&(w+=` (${r}匹)`);const C=Q(i,k[i]),L=n?Q(n,k[n]):null,J=o?Q(o,k[o]):null;return`
            <div class="ranking-item ${_?"top3":""}" onclick="showPlayerDetail(${k.zekken})" style="cursor: pointer; transition: all 0.3s ease; background: linear-gradient(135deg, var(--primary-color), var(--secondary-color)); border-radius: 12px; padding: 15px; margin-bottom: 12px; box-shadow: ${m}; border: ${I} solid ${f};">
                <div style="display: flex; align-items: flex-start; gap: 12px; margin-bottom: 15px;">
                    <div style="display: flex; align-items: center; gap: 8px; flex-shrink: 0;">
                        ${z?`<span style="font-size: 36px; line-height: 1;">${z}</span>`:""}
                        <span style="font-size: 32px; font-weight: bold; color: ${l}; white-space: nowrap;">${E+1}位</span>
                    </div>
                    <div style="flex: 1; min-width: 0;">
                        <div style="font-size: 20px; font-weight: bold; color: ${l}; margin-bottom: 4px;">${k.zekken}番: ${y}</div>
                        ${T?`<div style="font-size: 14px; opacity: ${s}; color: ${l};">${T}</div>`:""}
                    </div>
                    <div style="font-size: 12px; opacity: ${s}; color: ${l}; white-space: nowrap; flex-shrink: 0;">
                        👆 タップで<br>詳細
                    </div>
                </div>
                <div class="ranking-stats">
                    <div class="stat">
                        <div class="stat-label" style="color: ${l};">${w}</div>
                        <div class="stat-value" style="color: ${a?"#D4AF37":"#FFD700"};">${C}</div>
                    </div>
                    ${L?`
                    <div class="stat">
                        <div class="stat-label" style="color: ${l};">${ce[n]}</div>
                        <div class="stat-value" style="color: ${a?"#2E7D32":"#4CAF50"};">${L}</div>
                    </div>
                    `:""}
                    ${J?`
                    <div class="stat">
                        <div class="stat-label" style="color: ${l};">${ce[o]}</div>
                        <div class="stat-value" style="color: ${a?"#1565C0":"#2196F3"};">${J}</div>
                    </div>
                    `:""}
                </div>
            </div>
        `}).join("");const h=document.getElementById("show-more-btn");e.length>le?h.style.display="block":h.style.display="none"}window.showMoreRankings=function(){le+=10;const e={};$.forEach(t=>{e[t.zekken]=t}),we(A,e),c("10件追加表示しました")};function Q(e,t){return e.includes("len")?`${t.toFixed(1)}cm`:e.includes("weight")?`${Math.round(t)}g`:e==="total_count"?`${t}枚`:t}async function H(){const{data:e,error:t}=await v.from("players").select("*").eq("tournament_id",b).order("zekken");if(t){console.error("選手リスト読み込みエラー:",t);return}const i=e||[],n=document.getElementById("player-list");if(i.length===0){n.innerHTML='<div class="empty-state">選手が登録されていません</div>';return}n.innerHTML=i.map(o=>`
        <div class="player-item">
            <div>
                <strong>${o.zekken}番:</strong>
                <span style="margin-left: 10px;">${o.name}</span>
                ${o.club?`<span style="color: #aaa; margin-left: 10px;">(${o.club})</span>`:""}
            </div>
            <div>
                <button class="btn btn-primary" style="padding: 8px 15px; font-size: 14px; margin-right: 5px;" onclick="editPlayer(${o.zekken})">編集</button>
                <button class="btn btn-danger" onclick="deletePlayer(${o.zekken})">削除</button>
            </div>
        </div>
    `).join("")}window.editPlayer=async function(e){const t=$.find(i=>i.zekken===e);if(!t){c("選手が見つかりません",!0);return}console.log("📝 編集前の選手情報:",t),qe(t,async i=>{if(!i)return;console.log("📝 更新データ:",i),console.log("📝 更新条件:",{tournament_id:b,zekken:e});const{data:n,error:o}=await v.from("players").update({name:i.name,club:i.club,reading:i.reading}).eq("tournament_id",b).eq("zekken",e).select();if(o){console.error("❌ 選手編集エラー:",o),console.error("❌ エラー詳細:",JSON.stringify(o,null,2)),c(`❌ 編集に失敗しました: ${o.message||o.code||"不明なエラー"}`,!0);return}if(!n||n.length===0){console.error("❌ 更新対象が見つかりませんでした"),c("❌ 更新対象が見つかりませんでした",!0);return}console.log("✅ 更新後のデータ:",n),c("✅ 選手情報を更新しました"),await F(),await H(),console.log("✅ 再読み込み後のALL_PLAYERS:",$.find(r=>r.zekken===e))})};function qe(e,t){const i=`
        <div id="edit-player-dialog" style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            backdrop-filter: blur(5px);
        ">
            <div style="
                background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
                padding: 30px;
                border-radius: 20px;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
                max-width: 500px;
                width: 90%;
                animation: slideIn 0.3s ease-out;
            ">
                <h2 style="margin-bottom: 20px; color: white; font-size: 24px; text-align: center;">
                    📝 ${e.zekken}番 選手編集
                </h2>
                
                <div style="background: rgba(255, 255, 255, 0.1); padding: 20px; border-radius: 10px; margin-bottom: 20px;">
                    <div style="margin-bottom: 15px;">
                        <label style="display: block; color: white; margin-bottom: 5px; font-weight: bold;">名前 <span style="color: #ff6b6b;">*</span></label>
                        <input type="text" id="edit-name-input" value="${e.name}" style="
                            width: 100%;
                            padding: 12px;
                            border: 2px solid rgba(255, 255, 255, 0.3);
                            border-radius: 8px;
                            background: rgba(255, 255, 255, 0.9);
                            font-size: 16px;
                            box-sizing: border-box;
                        ">
                    </div>
                    
                    <div style="margin-bottom: 15px;">
                        <label style="display: block; color: white; margin-bottom: 5px; font-weight: bold;">読み仮名（ひらがな）</label>
                        <input type="text" id="edit-reading-input" value="${e.reading||""}" placeholder="例: やまだたろう" style="
                            width: 100%;
                            padding: 12px;
                            border: 2px solid rgba(255, 255, 255, 0.3);
                            border-radius: 8px;
                            background: rgba(255, 255, 255, 0.9);
                            font-size: 16px;
                            box-sizing: border-box;
                        ">
                    </div>
                    
                    <div>
                        <label style="display: block; color: white; margin-bottom: 5px; font-weight: bold;">所属</label>
                        <input type="text" id="edit-club-input" value="${e.club||""}" placeholder="例: Aチーム" style="
                            width: 100%;
                            padding: 12px;
                            border: 2px solid rgba(255, 255, 255, 0.3);
                            border-radius: 8px;
                            background: rgba(255, 255, 255, 0.9);
                            font-size: 16px;
                            box-sizing: border-box;
                        ">
                    </div>
                </div>
                
                <div style="display: flex; gap: 10px; justify-content: center;">
                    <button id="edit-cancel-btn" style="
                        padding: 12px 30px;
                        background: rgba(255, 255, 255, 0.2);
                        color: white;
                        border: 2px solid rgba(255, 255, 255, 0.5);
                        border-radius: 25px;
                        cursor: pointer;
                        font-size: 16px;
                        font-weight: bold;
                        transition: all 0.3s ease;
                    ">キャンセル</button>
                    
                    <button id="edit-ok-btn" style="
                        padding: 12px 40px;
                        background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
                        color: white;
                        border: 2px solid rgba(255, 255, 255, 0.8);
                        border-radius: 25px;
                        cursor: pointer;
                        font-size: 16px;
                        font-weight: bold;
                        transition: all 0.3s ease;
                        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
                    ">✅ 保存</button>
                </div>
            </div>
        </div>
        
        <style>
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateY(-30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            #edit-cancel-btn:hover {
                background: rgba(255, 255, 255, 0.3);
                transform: translateY(-2px);
            }
            
            #edit-ok-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
            }
        </style>
    `;document.body.insertAdjacentHTML("beforeend",i);const n=document.getElementById("edit-player-dialog"),o=document.getElementById("edit-name-input"),r=document.getElementById("edit-reading-input"),a=document.getElementById("edit-club-input"),l=document.getElementById("edit-cancel-btn"),s=document.getElementById("edit-ok-btn");l.onclick=()=>{n.remove(),t(null)},s.onclick=()=>{const d=o.value.trim(),p=r.value.trim(),u=a.value.trim();if(!d){c("名前は必須です",!0);return}n.remove(),t({name:d,reading:p,club:u})},o.addEventListener("keypress",d=>{d.key==="Enter"&&s.click()}),r.addEventListener("keypress",d=>{d.key==="Enter"&&s.click()}),a.addEventListener("keypress",d=>{d.key==="Enter"&&s.click()}),n.addEventListener("click",d=>{d.target===n&&(n.remove(),t(null))}),o.focus(),o.select()}window.addPlayer=async function(){if(x!==2){c("管理者権限が必要です",!0);return}const e=parseInt(document.getElementById("new-zekken").value),t=document.getElementById("new-name").value.trim(),i=document.getElementById("new-club").value.trim(),n=document.getElementById("new-reading").value.trim();if(!e||!t){c("ゼッケン番号と名前は必須です",!0);return}if($.some(a=>a.zekken===e)){c(`${e}番は既に登録されています`,!0);return}const{error:r}=await v.from("players").insert({tournament_id:b,zekken:e,name:t,club:i||"",reading:n||""});if(r){console.error("選手追加エラー:",r),c("追加に失敗しました（重複の可能性）",!0);return}c("✅ 選手を追加しました"),document.getElementById("new-zekken").value="",document.getElementById("new-name").value="",document.getElementById("new-club").value="",document.getElementById("new-reading").value="",document.getElementById("zekken-warning").style.display="none",document.getElementById("add-player-btn").disabled=!1,await F(),await H()};let N=[];window.handleCSVFile=function(e){const t=e.target.files[0];if(!t)return;console.log("📂 CSVファイル選択:",t.name);const i=new FileReader;i.onload=function(n){const o=n.target.result;We(o)},i.readAsText(t,"UTF-8")};function We(e){try{console.log("📊 CSVパース開始");const t=e.split(/\r?\n/).filter(s=>s.trim());if(t.length<2){c("❌ CSVファイルが空です",!0);return}const n=t[0].split(",").map(s=>s.trim());console.log("📋 ヘッダー:",n);const r=["ゼッケン番号","名前"].filter(s=>!n.includes(s));if(r.length>0){c(`❌ 必須列が不足: ${r.join(", ")}`,!0);return}const a=[],l=[];for(let s=1;s<t.length;s++){const p=t[s].split(",").map(B=>B.trim());if(p.length!==n.length){l.push(`${s+1}行目: 列数が一致しません`);continue}const u={};n.forEach((B,y)=>{u[B]=p[y]});const h=parseInt(u.ゼッケン番号),k=u.名前;if(!h||isNaN(h)||h<=0){l.push(`${s+1}行目: ゼッケン番号が不正です (${u.ゼッケン番号})`);continue}if(!k||k.trim()===""){l.push(`${s+1}行目: 名前が空です`);continue}if(a.some(B=>B.zekken===h)){l.push(`${s+1}行目: ゼッケン番号 ${h} が重複しています`);continue}const _=$.find(B=>B.zekken===h);if(_){l.push(`${s+1}行目: ゼッケン番号 ${h} は既に登録されています (${_.name})`);continue}a.push({zekken:h,name:k,reading:u.読み仮名||"",club:u.所属||""})}if(console.log("✅ パース完了:",a.length,"件"),console.log("❌ エラー:",l.length,"件"),l.length>0){console.error("エラー詳細:",l),c(`⚠️ ${l.length}件のエラーがあります`,!0);const s=l.slice(0,5).join(`
`);alert(`CSVインポートエラー:

${s}${l.length>5?`

...他${l.length-5}件`:""}`)}if(a.length===0){c("❌ インポート可能なデータがありません",!0);return}N=a,je(a,l)}catch(t){console.error("❌ CSVパースエラー:",t),c("❌ CSVファイルの読み込みに失敗しました",!0)}}function je(e,t){const i=document.getElementById("csv-preview"),n=document.getElementById("csv-preview-content");let o=`
        <div style="margin-bottom: 15px;">
            <strong style="color: #51cf66;">✅ インポート可能: ${e.length}件</strong>
            ${t.length>0?`<br><strong style="color: #ff6b6b;">❌ エラー: ${t.length}件</strong>`:""}
        </div>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
            <thead>
                <tr style="background: rgba(255, 255, 255, 0.1);">
                    <th style="padding: 8px; border: 1px solid rgba(255, 255, 255, 0.2);">ゼッケン</th>
                    <th style="padding: 8px; border: 1px solid rgba(255, 255, 255, 0.2);">名前</th>
                    <th style="padding: 8px; border: 1px solid rgba(255, 255, 255, 0.2);">読み仮名</th>
                    <th style="padding: 8px; border: 1px solid rgba(255, 255, 255, 0.2);">所属</th>
                </tr>
            </thead>
            <tbody>
    `;e.forEach(r=>{o+=`
            <tr>
                <td style="padding: 8px; border: 1px solid rgba(255, 255, 255, 0.2); text-align: center;">${r.zekken}</td>
                <td style="padding: 8px; border: 1px solid rgba(255, 255, 255, 0.2);">${r.name}</td>
                <td style="padding: 8px; border: 1px solid rgba(255, 255, 255, 0.2);">${r.reading||"-"}</td>
                <td style="padding: 8px; border: 1px solid rgba(255, 255, 255, 0.2);">${r.club||"-"}</td>
            </tr>
        `}),o+=`
            </tbody>
        </table>
    `,n.innerHTML=o,i.style.display="block",console.log("👁️ プレビュー表示")}window.importCSV=async function(){if(N.length===0){c("❌ インポートするデータがありません",!0);return}if(x!==2){c("管理者権限が必要です",!0);return}console.log("🚀 CSVインポート開始:",N.length,"件");try{const e=N.map(n=>({tournament_id:b,zekken:n.zekken,name:n.name,reading:n.reading,club:n.club})),{data:t,error:i}=await v.from("players").insert(e).select();if(i){console.error("❌ インポートエラー:",i),c(`❌ インポートに失敗しました: ${i.message}`,!0);return}console.log("✅ インポート成功:",t.length,"件"),c(`✅ ${t.length}件の選手を登録しました！`),N=[],document.getElementById("csv-preview").style.display="none",document.getElementById("csv-file-input").value="",await F(),await H()}catch(e){console.error("❌ インポート例外:",e),c("❌ インポートに失敗しました",!0)}};window.cancelCSVImport=function(){N=[],document.getElementById("csv-preview").style.display="none",document.getElementById("csv-file-input").value="",c("インポートをキャンセルしました")};window.deletePlayer=async function(e){if(!confirm(`${e}番を削除しますか？`))return;const{error:t}=await v.from("players").delete().eq("tournament_id",b).eq("zekken",e);if(t){console.error("選手削除エラー:",t),c("❌ 削除に失敗しました",!0);return}c("✅ 削除しました"),await F(),await H()};function D(){return g.rule_type||"max_len"}function te(){const e=D();return ce[e==="max_len"?"one_max_len":e]||"集計ルール未確認"}const ce={limit_total_len:"リミット合計長寸",limit_weight:"リミット合計重量",total_count:"枚数",total_weight:"総重量",one_max_len:"1匹最大長寸",one_max_weight:"1匹最大重量"};window.checkZekkenDuplicate=function(e){const t=document.getElementById("zekken-warning"),i=document.getElementById("add-player-btn");if(!e){t.style.display="none",i.disabled=!1;return}const n=parseInt(e);$.some(r=>r.zekken===n)?(t.textContent=`⚠️ ${n}番は既に登録されています`,t.style.color="#ff6b6b",t.style.fontWeight="bold",t.style.display="block",i.disabled=!0):(t.textContent=`✅ ${n}番は利用可能です`,t.style.color="#4CAF50",t.style.fontWeight="normal",t.style.display="block",i.disabled=!1)};window.updateSortOptions=function(){const e=document.getElementById("rule-type").value,t=document.getElementById("sort1").value,i=document.getElementById("sort2").value,n=[e];t&&n.push(t),i&&n.push(i),oe("sort1",n,[e]),oe("sort2",n,[e,t]),oe("sort3",n,[e,t,i])};function oe(e,t,i){const n=document.getElementById(e),o=n.value;n.innerHTML='<option value="">選択しない</option>';const r={one_max_len:"1匹最大長寸",one_max_weight:"1匹最大重量",limit_total_len:"リミット合計長寸",limit_weight:"リミット合計重量",total_count:"枚数",total_weight:"総重量"};for(const[a,l]of Object.entries(r))if(!i.includes(a)||a===o){const s=document.createElement("option");s.value=a,s.textContent=l,a===o&&(s.selected=!0),n.appendChild(s)}}async function Oe(){if(console.log("⚙️ 大会設定読み込み開始"),!g||!g.id){console.error("❌ CONFIG が存在しません");return}document.getElementById("rule-type").value=g.rule_type||"limit_total_len",He(g.limit_count||0);const e=localStorage.getItem(`${b}_show_biggest_fish`),t=localStorage.getItem(`${b}_show_smallest_fish`),i=localStorage.getItem(`${b}_show_total_count`);g.show_biggest_fish=e===null?!0:e==="true",g.show_smallest_fish=t===null?!0:t==="true",g.show_total_count=i===null?!0:i==="true",document.getElementById("show-biggest-fish").checked=g.show_biggest_fish,document.getElementById("show-smallest-fish").checked=g.show_smallest_fish,document.getElementById("show-total-count").checked=g.show_total_count,console.log("🏆 特別賞設定:",{show_biggest_fish:g.show_biggest_fish,show_smallest_fish:g.show_smallest_fish,show_total_count:g.show_total_count}),ne(),updateSortOptions(),document.getElementById("sort1").value=g.sort1||"",document.getElementById("sort2").value=g.sort2||"",document.getElementById("sort3").value=g.sort3||"",updateSortOptions(),console.log("✅ 大会設定読み込み完了:",g)}function He(e){const t=document.getElementById("limit-count-picker"),i=document.getElementById("limit-count"),n=t.querySelectorAll(".limit-option");i.value=e;const o=Array.from(n).find(l=>parseInt(l.dataset.value)===e);o&&(o.scrollIntoView({block:"center",behavior:"auto"}),a());let r;t.addEventListener("scroll",function(){clearTimeout(r),r=setTimeout(()=>{a()},100)}),n.forEach(l=>{l.addEventListener("click",function(){this.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>a(),300)})});function a(){const l=t.getBoundingClientRect(),s=l.top+l.height/2;let d=null,p=1/0;n.forEach(u=>{const h=u.getBoundingClientRect(),k=h.top+h.height/2,E=Math.abs(s-k);E<p&&(p=E,d=u)}),d&&(n.forEach(u=>u.classList.remove("selected")),d.classList.add("selected"),i.value=d.dataset.value,console.log("📊 リミット匹数変更:",i.value))}}window.updateTournamentSettings=async function(){if(x!==2){c("管理者権限が必要です",!0);return}const e=document.getElementById("rule-type").value,t=parseInt(document.getElementById("limit-count").value)||0,i=document.getElementById("sort1").value,n=document.getElementById("sort2").value,o=document.getElementById("sort3").value,r=document.getElementById("show-biggest-fish").checked,a=document.getElementById("show-smallest-fish").checked,l=document.getElementById("show-total-count").checked;localStorage.setItem(`${b}_show_biggest_fish`,r),localStorage.setItem(`${b}_show_smallest_fish`,a),localStorage.setItem(`${b}_show_total_count`,l);const s=[i,n,o].filter(_=>_!==""),d=new Set(s);if(s.length!==d.size){c("判定順位で同じ項目が選択されています",!0);return}console.log("💾 設定保存:",{ruleType:e,limitCount:t,sort1:i,sort2:n,sort3:o,showBiggestFish:r,showSmallestFish:a,showTotalCount:l}),console.log("💾 更新条件:",{id:b}),console.log("💾 更新前のCONFIG.limit_count:",g.limit_count);const{data:p,error:u}=await v.from("tournaments").update({rule_type:e,limit_count:t,sort1:i||null,sort2:n||null,sort3:o||null}).eq("id",b).select();if(console.log("💾 UPDATE結果 - data:",p),console.log("💾 UPDATE結果 - error:",u),u){console.error("❌ 設定保存エラー:",u),console.error("❌ エラー詳細:",JSON.stringify(u,null,2)),console.error("❌ エラーコード:",u.code),console.error("❌ エラーメッセージ:",u.message),alert(`❌ 設定保存エラー: ${u.message}
コード: ${u.code}

⚠️ Supabase RLS UPDATE権限が設定されていない可能性があります。
CRITICAL_FIX.sqlを実行してください。`),c(`❌ 設定の保存に失敗しました: ${u.message||u.code||"不明なエラー"}`,!0);return}if(!p||p.length===0){console.error("❌ 更新対象が見つかりませんでした"),c("❌ 更新対象が見つかりませんでした",!0);return}console.log("✅ 更新後のデータ:",p);const{data:h,error:k}=await v.from("tournaments").select("*").eq("id",b).single();if(k||!h){console.error("❌ 設定再取得エラー:",k),c("❌ 設定の再取得に失敗しました",!0);return}g=h,g.show_biggest_fish=r,g.show_smallest_fish=a,g.show_total_count=l,console.log("✅ 再取得後のCONFIG:",g),c("✅ 設定を保存しました");const E=g.limit_count>0?`リミット${g.limit_count}匹`:"総力戦";document.getElementById("tournament-info").textContent=E,await S(),console.log("✅ 設定保存完了")};function c(e,t=!1){const i=document.getElementById("toast");i.textContent=e,i.className="toast"+(t?" error":""),i.style.display="block",setTimeout(()=>{i.style.display="none"},3e3)}let O=null;function Je(e,t){O=t,document.getElementById("confirm-message").textContent=e;const i=document.getElementById("confirm-dialog");i.style.display="flex"}window.confirmAction=function(){const e=document.getElementById("confirm-dialog");e.style.display="none",O&&(O(),O=null)};window.cancelConfirm=function(){const e=document.getElementById("confirm-dialog");e.style.display="none",O=null};console.log("✅ システム準備完了");function Ve(){const e=document.getElementById("qrcode");e.innerHTML="";const t=window.location.origin+window.location.pathname+"?id="+b;document.getElementById("tournament-url").textContent=t,new QRCode(e,{text:t,width:200,height:200,colorDark:"#000000",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.H}),console.log("✅ QRコード生成完了")}window.copyTournamentURL=function(){const e=document.getElementById("tournament-url").textContent;navigator.clipboard.writeText(e).then(()=>{c("✅ URLをコピーしました")}).catch(t=>{console.error("コピーエラー:",t),c("❌ コピーに失敗しました",!0)})};window.toggleTournamentStatus=async function(){if(x!==2){c("管理者権限が必要です",!0);return}const t=!(g.is_ended||!1),i=t?"終了":"再開";if(!confirm(`大会を${i}しますか？
${t?"終了すると釣果の入力ができなくなります。":"再開すると釣果の入力が可能になります。"}`))return;const{error:n}=await v.from("tournaments").update({is_ended:t}).eq("id",b);if(n){console.error("❌ 更新エラー:",n),c(`❌ ${i}に失敗しました`,!0);return}g.is_ended=t,ge(),c(`✅ 大会を${i}しました`),ke()};function ge(){document.getElementById("delete-tournament-section").style.display="block",ne();const e=g.is_ended||!1,t=document.getElementById("tournament-status-display"),i=document.getElementById("toggle-tournament-btn");t.textContent=e?"終了":"進行中",i.textContent=e?"大会を再開":"大会を終了"}function ke(){const e=g.is_ended||!1,t=document.getElementById("input-form");e&&x!==2&&(t.style.display="none",c("⚠️ 大会は終了しました",!0))}window.deleteTournament=async function(){if(x!==2){c("管理者権限が必要です",!0);return}const e=prompt(`大会を完全に削除します。
この操作は取り消せません。

削除する場合は、大会ID「`+b+"」を入力してください:");if(e!==b){e!==null&&c("❌ 大会IDが一致しません",!0);return}try{const{error:t}=await v.from("catches").delete().eq("tournament_id",b);if(t)throw t;const{error:i}=await v.from("players").delete().eq("tournament_id",b);if(i)throw i;const{error:n}=await v.from("tournaments").delete().eq("id",b);if(n)throw n;c("✅ 大会を削除しました"),setTimeout(()=>{window.location.href="/"},1500)}catch(t){console.error("❌ 削除エラー:",t),c("❌ 削除に失敗しました",!0)}};window.exportResults=async function(){if(x!==2){c("管理者権限が必要です",!0);return}try{const e=A||[],t=q,i=$||[];if(e.length===0){c("❌ エクスポートするデータがありません",!0);return}const{data:n,error:o}=await v.from("catches").select("*").eq("tournament_id",b).order("created_at",{ascending:!1});o&&console.error("釣果取得エラー:",o);const r=await Ee(3),a=ve(3);let l="";l+=`【大会情報】
`,l+=`大会名,"${g.name||"釣り大会"}"
`,l+=`作成日,${new Date().toLocaleDateString("ja-JP")}
`;const s=D()==="total_count"?"総枚数":te(),d=g.limit_count>0?`${g.limit_count}匹`:"無制限",p=new Set((n||[]).map(f=>f.zekken)).size,u=(n||[]).reduce((f,I)=>I.created_at?f?new Date(I.created_at)>new Date(f.created_at)?I:f:I:f,null),h=u?new Date(u.created_at).toLocaleString("ja-JP"):"-",k=`${s} / ${d==="無制限"?"無制限":`${d}リミット`}`;l+=`ルール,"${s}"
`,l+=`リミット匹数,${d}
`,l+=`参加者数,${i.length}名
`,l+=`検量済み人数,${p}名
`,l+=`総釣果,${(n||[]).length}枚
`,l+=`最終更新,"${h}"
`,l+=`集計ルール,"${k}"
`,l+=`
`,l+=`【順位表】
`,l+=`順位,ゼッケン番号,名前,所属,リミット合計長寸,1匹最大長寸,1匹最大重量,総枚数,総重量
`,e.forEach((f,I)=>{const m=i.find(w=>w.zekken===f.zekken)||{};l+=`${I+1},${f.zekken},"${m.name||"未登録"}","${m.club||""}",${f.limit_total_len||0},${f.one_max_len||0},${f.one_max_weight||0},${f.total_count||0},${f.total_weight||0}
`}),l+=`
`,l+=`【特別賞】
`,console.log("🏆 特別賞チェック - biggestCatches:",t),console.log("🏆 特別賞チェック - smallestCatches:",r),t.length>0?(l+=`大物賞（長寸上位）
`,l+=`順位,ゼッケン番号,名前,所属,長寸(cm),重量(g)
`,t.forEach((f,I)=>{const m=i.find(w=>w.zekken===f.zekken)||{};l+=`${I+1}位,${f.zekken}番,"${m.name||"未登録"}","${m.club||""}",${f.length},${f.weight||0}
`}),l+=`
`,console.log(`✅ 大物賞を${t.length}件追加しました`)):console.log("⚠️ 大物賞データなし"),r.length>0?(l+=`最小寸賞（長寸下位）
`,l+=`順位,ゼッケン番号,名前,所属,長寸(cm),重量(g)
`,r.forEach((f,I)=>{const m=i.find(w=>w.zekken===f.zekken)||{};l+=`${I+1}位,${f.zekken}番,"${m.name||"未登録"}","${m.club||""}",${f.length},${f.weight||0}
`}),l+=`
`,console.log(`✅ 最小寸賞を${r.length}件追加しました`)):console.log("⚠️ 最小寸賞データなし"),a.length>0?(l+=`累計枚数賞（総釣果数上位）
`,l+=`順位,ゼッケン番号,名前,所属,累計枚数,最大長寸(cm),総重量(g)
`,a.forEach((f,I)=>{const m=i.find(w=>w.zekken===f.zekken)||{};l+=`${I+1}位,${f.zekken}番,"${m.name||"未登録"}","${m.club||""}",${f.total_count||0},${f.max_len||0},${f.total_weight||0}
`}),l+=`
`,console.log(`✅ 累計枚数賞を${a.length}件追加しました`)):console.log("⚠️ 累計枚数賞データなし"),l+=`
`,n&&n.length>0&&(l+=`【全釣果データ】
`,l+=`ゼッケン番号,名前,所属,長寸(cm),重量(g),登録日時
`,n.forEach(f=>{const I=i.find(w=>w.zekken===f.zekken)||{},m=new Date(f.created_at).toLocaleString("ja-JP");l+=`${f.zekken},"${I.name||"未登録"}","${I.club||""}",${f.length},${f.weight||0},"${m}"
`}));const E=g.name||"tournament",_=new Date().toISOString().split("T")[0],B=`${E}_完全版_${_}.csv`,y="\uFEFF",T=new Blob([y+l],{type:"text/csv;charset=utf-8;"}),z=document.createElement("a");z.href=URL.createObjectURL(T),z.download=B,z.click(),c("✅ CSVファイルをダウンロードしました")}catch(e){console.error("❌ エクスポートエラー:",e),c("❌ エクスポートに失敗しました",!0)}};document.addEventListener("DOMContentLoaded",function(){["zekken-number-input","length-input","weight-input"].forEach(t=>{const i=document.getElementById(t);i&&i.addEventListener("input",function(n){const o=n.target.value,r=be(o);o!==r&&(n.target.value=r)})})});let ie=null;function Ue(e){const t=new Uint8Array(e),i=32768;let n="";for(let o=0;o<t.length;o+=i)n+=String.fromCharCode.apply(null,t.subarray(o,o+i));return btoa(n)}async function Ye(e){if(!ie){const t=await fetch("/fonts/NotoSansJP-Regular.ttf");if(!t.ok)throw new Error("日本語フォントを読み込めませんでした");ie=Ue(await t.arrayBuffer())}e.addFileToVFS("NotoSansJP-Regular.ttf",ie),e.addFont("NotoSansJP-Regular.ttf","NotoSansJP","normal"),e.setFont("NotoSansJP","normal")}function P(e,t="-"){return e==null||e===""?t:String(e)}function Ze(e,t){return e.lastAutoTable?e.lastAutoTable.finalY:t}function Y(e,t,i,n,o={}){const r=o.startY||Ze(e,24)+8;e.setFont("NotoSansJP","normal"),e.setFontSize(12),e.setTextColor(40,40,40),e.text(t,14,r),e.autoTable({startY:r+4,head:[i],body:n,theme:"grid",styles:{font:"NotoSansJP",fontStyle:"normal",fontSize:o.fontSize||8,cellPadding:2,lineColor:[220,220,220],lineWidth:.1,overflow:"linebreak",valign:"middle"},headStyles:{fillColor:o.headColor||[102,126,234],textColor:[255,255,255],font:"NotoSansJP",fontStyle:"normal"},alternateRowStyles:{fillColor:[248,249,250]},margin:{left:14,right:14},columnStyles:o.columnStyles||{},pageBreak:o.pageBreak||"auto"})}window.exportPDF=async function(){try{if(x!==2){c("❌ PDF出力には管理者権限が必要です",!0);return}if(c("📄 PDF生成中..."),typeof window.jspdf>"u"){c("❌ PDFライブラリが読み込まれていません",!0);return}const{jsPDF:e}=window.jspdf,t=new e({orientation:"portrait",unit:"mm",format:"a4"});if(typeof t.autoTable!="function"){c("❌ PDF表作成ライブラリが読み込まれていません",!0);return}await Ye(t);const i=A||[],n=q,o=$||[];if(i.length===0){c("❌ まだ釣果データがありません",!0);return}const{data:r,error:a}=await v.from("catches").select("*").eq("tournament_id",b).order("created_at",{ascending:!1});if(a)throw a;const l=r||[],s=D()==="total_count"?"総枚数":te(),d=g.limit_count>0?`${g.limit_count}匹リミット`:"無制限",p=g.name||"釣り大会",u=new Date().toLocaleString("ja-JP"),h=l.reduce((m,w)=>m?new Date(w.created_at)>new Date(m.created_at)?w:m:w,null),k=h?new Date(h.created_at).toLocaleString("ja-JP"):"-",E=new Set(l.map(m=>m.zekken)).size;t.setFont("NotoSansJP","normal"),t.setFontSize(18),t.setTextColor(40,40,40),t.text(p,14,16),t.setFontSize(9),t.setTextColor(90,90,90),t.text(`作成日時: ${u}`,14,23),Y(t,"大会情報",["項目","内容"],[["参加者数",`${o.length}名`],["検量済み人数",`${E}名`],["総釣果",`${l.length}枚`],["最終更新",k],["集計ルール",`${s} / ${d}`]],{startY:30,headColor:[81,207,102],columnStyles:{0:{cellWidth:42},1:{cellWidth:136}}}),Y(t,"順位表",["順位","ゼッケン","名前","所属",s,"累計枚数","最大長寸","総重量"],i.map((m,w)=>{const C=o.find(L=>L.zekken===m.zekken)||{};return[`${w+1}位`,`${m.zekken}番`,P(C.name,"未登録"),P(C.club),Q(D(),m[D()]),`${m.total_count||0}枚`,`${Number(m.max_len||0).toFixed(1)}cm`,`${m.total_weight||0}g`]}),{columnStyles:{0:{cellWidth:15,halign:"center"},1:{cellWidth:20,halign:"center"},2:{cellWidth:30},3:{cellWidth:30},4:{cellWidth:28,halign:"right"},5:{cellWidth:20,halign:"right"},6:{cellWidth:20,halign:"right"},7:{cellWidth:20,halign:"right"}}});const _=[];n.forEach((m,w)=>{const C=o.find(L=>L.zekken===m.zekken)||{};_.push(["大物賞",`${w+1}位`,`${m.zekken}番`,P(C.name,"未登録"),`長寸 ${m.length}cm${m.weight?` / 重量 ${m.weight}g`:""}`])}),(await Ee(3)).forEach((m,w)=>{const C=o.find(L=>L.zekken===m.zekken)||{};_.push(["最小寸賞",`${w+1}位`,`${m.zekken}番`,P(C.name,"未登録"),`長寸 ${m.length}cm${m.weight?` / 重量 ${m.weight}g`:""}`])}),ve(3).forEach((m,w)=>{const C=o.find(L=>L.zekken===m.zekken)||{};_.push(["累計枚数賞",`${w+1}位`,`${m.zekken}番`,P(C.name,"未登録"),`累計 ${m.total_count}枚 / 最大長寸 ${Number(m.max_len||0).toFixed(1)}cm`])}),_.length>0&&Y(t,"特別賞",["賞","順位","ゼッケン","名前","内容"],_,{headColor:[245,87,108],columnStyles:{0:{cellWidth:28},1:{cellWidth:15,halign:"center"},2:{cellWidth:20,halign:"center"},3:{cellWidth:35},4:{cellWidth:85}}}),l.length>0&&(t.addPage(),t.setFont("NotoSansJP","normal"),Y(t,"全釣果データ",["No.","ゼッケン","名前","所属","長寸","重量","登録日時"],l.map((m,w)=>{const C=o.find(J=>J.zekken===m.zekken)||{},L=new Date(m.created_at).toLocaleString("ja-JP",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"});return[String(w+1),`${m.zekken}番`,P(C.name,"未登録"),P(C.club),`${m.length}cm`,`${m.weight||0}g`,L]}),{startY:16,headColor:[81,207,102],fontSize:7,columnStyles:{0:{cellWidth:12,halign:"center"},1:{cellWidth:20,halign:"center"},2:{cellWidth:32},3:{cellWidth:32},4:{cellWidth:20,halign:"right"},5:{cellWidth:20,halign:"right"},6:{cellWidth:40,halign:"center"}}}));const T=t.internal.getNumberOfPages();for(let m=1;m<=T;m++)t.setPage(m),t.setFont("NotoSansJP","normal"),t.setFontSize(8),t.setTextColor(120,120,120),t.text(`${m} / ${T}`,196,287,{align:"right"});const z=g.name||"tournament",f=new Date().toISOString().split("T")[0],I=`${z}_ranking_${f}.pdf`;t.save(I),c("✅ PDFファイルをダウンロードしました")}catch(e){console.error("❌ PDF生成エラー:",e),c("❌ PDF生成に失敗しました: "+e.message,!0)}};function ve(e=3){return Be(A,e)}async function Ee(e=3){const{data:t,error:i}=await v.from("catches").select("*").eq("tournament_id",b).order("length",{ascending:!0}).order("weight",{ascending:!0});if(i||!t||t.length===0)return[];const n=[],o=new Set;for(const r of t)if(!o.has(r.zekken)&&(n.push(r),o.add(r.zekken),n.length>=e))break;return n}window.showMyTournaments=function(){document.getElementById("top-page").style.display="none",document.getElementById("tournament-list-page").style.display="block",Ge()};window.backToTop=function(){document.getElementById("tournament-list-page").style.display="none",document.getElementById("top-page").style.display="block"};async function Ge(){const e=JSON.parse(localStorage.getItem("myTournaments")||"[]"),t=document.getElementById("my-tournaments-list");if(e.length===0){t.innerHTML=`
            <div style="text-align: center; padding: 40px; color: #ccc;">
                <p style="font-size: 18px; margin-bottom: 10px;">📭 まだ大会がありません</p>
                <p style="font-size: 14px;">「➕ 新規作成」から大会を作成してください</p>
            </div>
        `;return}const i=[];for(const n of e){const{data:o,error:r}=await v.from("tournaments").select("*").eq("id",n).single();if(!r&&o){const{data:a,error:l}=await v.from("players").select("zekken",{count:"exact"}).eq("tournament_id",n),{data:s,error:d}=await v.from("catches").select("id",{count:"exact"}).eq("tournament_id",n);i.push({...o,playerCount:a?a.length:0,catchCount:s?s.length:0})}}i.sort((n,o)=>new Date(o.created_at)-new Date(n.created_at)),t.innerHTML=i.map(n=>{const r=n.is_ended||!1?'<span style="background: rgba(255,107,107,0.2); color: #ff6b6b; padding: 5px 10px; border-radius: 5px; font-size: 12px;">🔴 終了</span>':'<span style="background: rgba(81,207,102,0.2); color: #51cf66; padding: 5px 10px; border-radius: 5px; font-size: 12px;">🟢 進行中</span>',a=new Date(n.created_at).toLocaleDateString("ja-JP");return`
            <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 12px; margin-bottom: 15px; cursor: pointer; transition: all 0.3s;" onclick="enterTournamentById('${n.id}')" onmouseover="this.style.background='rgba(255,255,255,0.15)'" onmouseout="this.style.background='rgba(255,255,255,0.1)'">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 10px;">
                    <div style="flex: 1;">
                        <h3 style="font-size: 18px; margin-bottom: 5px;">${n.name}</h3>
                        <p style="font-size: 13px; color: #ccc;">ID: ${n.id}</p>
                    </div>
                    ${r}
                </div>
                <div style="display: flex; gap: 20px; font-size: 14px; color: #ccc;">
                    <span>📅 ${a}</span>
                    <span>👥 ${n.playerCount}名</span>
                    <span>🐟 ${n.catchCount}匹</span>
                </div>
            </div>
        `}).join("")}window.enterTournamentById=function(e){document.getElementById("tournament-id-input").value=e,enterTournament()};window.createNewTournament=function(){document.getElementById("tournament-list-page").style.display="none",document.getElementById("top-page").style.display="block",document.getElementById("new-tournament-id").focus()};function Qe(e){const t=JSON.parse(localStorage.getItem("myTournaments")||"[]");t.includes(e)||(t.push(e),localStorage.setItem("myTournaments",JSON.stringify(t)))}window.applyThemePreset=function(e){const t=e.dataset.primary,i=e.dataset.secondary;document.getElementById("primary-color").value=t,document.getElementById("primary-color-text").value=t,document.getElementById("secondary-color").value=i,document.getElementById("secondary-color-text").value=i,document.documentElement.style.setProperty("--primary-color",t),document.documentElement.style.setProperty("--secondary-color",i);const n=t.replace("#",""),o=parseInt(n.substr(0,2),16),r=parseInt(n.substr(2,2),16),a=parseInt(n.substr(4,2),16),s=(o*299+r*587+a*114)/1e3>180?"#1a1a1a":"#ffffff";document.documentElement.style.setProperty("--heading-color",s),document.querySelectorAll(".theme-preset").forEach(d=>{d.style.border="2px solid transparent",d.style.transform="scale(1)"}),e.style.border="2px solid white",e.style.transform="scale(1.05)"};function Ke(){const e=JSON.parse(localStorage.getItem("customTheme")||"{}");if(e.primaryColor){document.documentElement.style.setProperty("--primary-color",e.primaryColor);const t=document.getElementById("primary-color"),i=document.getElementById("primary-color-text");t&&(t.value=e.primaryColor),i&&(i.value=e.primaryColor);const n=e.primaryColor.replace("#",""),o=parseInt(n.substr(0,2),16),r=parseInt(n.substr(2,2),16),a=parseInt(n.substr(4,2),16),s=(o*299+r*587+a*114)/1e3>180?"#1a1a1a":"#ffffff";document.documentElement.style.setProperty("--heading-color",s)}if(e.secondaryColor){document.documentElement.style.setProperty("--secondary-color",e.secondaryColor);const t=document.getElementById("secondary-color"),i=document.getElementById("secondary-color-text");t&&(t.value=e.secondaryColor),i&&(i.value=e.secondaryColor)}Xe()}window.saveTheme=function(){const e=document.getElementById("primary-color").value,t=document.getElementById("secondary-color").value,i={primaryColor:e,secondaryColor:t};localStorage.setItem("customTheme",JSON.stringify(i)),document.documentElement.style.setProperty("--primary-color",e),document.documentElement.style.setProperty("--secondary-color",t);const n=e.replace("#",""),o=parseInt(n.substr(0,2),16),r=parseInt(n.substr(2,2),16),a=parseInt(n.substr(4,2),16),s=(o*299+r*587+a*114)/1e3>180?"#1a1a1a":"#ffffff";document.documentElement.style.setProperty("--heading-color",s),c("✅ テーマを保存しました")};window.resetTheme=function(){confirm("テーマをデフォルトに戻しますか？")&&(localStorage.removeItem("customTheme"),document.documentElement.style.setProperty("--primary-color","#667eea"),document.documentElement.style.setProperty("--secondary-color","#764ba2"),document.getElementById("primary-color").value="#667eea",document.getElementById("primary-color-text").value="#667eea",document.getElementById("secondary-color").value="#764ba2",document.getElementById("secondary-color-text").value="#764ba2",document.querySelectorAll(".theme-preset").forEach(e=>{e.style.border="2px solid transparent",e.style.transform="scale(1)"}),c("✅ テーマをリセットしました"))};let W=null;window.handleLogoUpload=function(e){const t=e.target.files[0];if(!t)return;if(!t.type.startsWith("image/")){c("❌ 画像ファイルを選択してください",!0);return}const i=new FileReader;i.onload=function(n){const o=new Image;o.onload=function(){let l=o.width,s=o.height;l>200&&(s=200/l*s,l=200),s>80&&(l=80/s*l,s=80);const d=document.createElement("canvas");d.width=l,d.height=s,d.getContext("2d").drawImage(o,0,0,l,s),W=d.toDataURL("image/png",.9),document.getElementById("logo-preview").style.display="block",document.getElementById("logo-preview-img").src=W,c("✅ ロゴをプレビューしました（「💾 ロゴを保存」をクリックして保存してください）")},o.src=n.target.result},i.readAsDataURL(t)};window.saveLogo=async function(){if(!W&&!localStorage.getItem("customLogo")){c("⚠️ ロゴがアップロードされていません",!0);return}if(x!==2){c("⚠️ 管理者権限が必要です",!0);return}const e=W||localStorage.getItem("customLogo");try{const{error:t}=await v.from("tournaments").update({logo:e}).eq("id",b);if(t)throw t;localStorage.setItem("customLogo",e),W=null,document.querySelectorAll(".logo").forEach(n=>{n.src=e,n.classList.add("visible")}),c("✅ ロゴを保存しました（全ユーザーに反映されます）")}catch(t){console.error("ロゴ保存エラー:",t),c("❌ ロゴの保存に失敗しました",!0)}};window.removeLogo=async function(){if(confirm("ロゴを削除しますか？（全ユーザーに反映されます）")){if(x!==2){c("⚠️ 管理者権限が必要です",!0);return}try{const{error:e}=await v.from("tournaments").update({logo:null}).eq("id",b);if(e)throw e;localStorage.removeItem("customLogo"),W=null,document.querySelectorAll(".logo").forEach(i=>{i.src="",i.classList.remove("visible")}),document.getElementById("logo-preview").style.display="none",document.getElementById("logo-upload").value="",c("✅ ロゴを削除しました")}catch(e){console.error("ロゴ削除エラー:",e),c("❌ ロゴの削除に失敗しました",!0)}}};function Xe(){const e=localStorage.getItem("customLogo");if(e){document.querySelectorAll(".logo").forEach(o=>{o.src=e,o.classList.add("visible")});const i=document.getElementById("logo-preview"),n=document.getElementById("logo-preview-img");i&&n&&(i.style.display="block",n.src=e)}}document.addEventListener("DOMContentLoaded",function(){const e=document.getElementById("primary-color"),t=document.getElementById("primary-color-text"),i=document.getElementById("secondary-color"),n=document.getElementById("secondary-color-text");e&&t&&(e.addEventListener("input",function(){t.value=this.value}),t.addEventListener("input",function(){e.value=this.value})),i&&n&&(i.addEventListener("input",function(){n.value=this.value}),n.addEventListener("input",function(){i.value=this.value})),Ke()});const et=window.createTournament;window.createTournament=async function(){const e=await et();if(e!==!1){const t=document.getElementById("new-tournament-id").value.trim();Qe(t)}return e};function ne(){const e=document.getElementById("hide-ranking");e.disabled||(e.checked=g.hide_ranking===!0,document.getElementById("ranking-publication").textContent=e.checked?"非表示":"公開中")}window.toggleRankingVisibility=async function(){const e=document.getElementById("hide-ranking");if(x!==2||e.disabled)return;const t=e.checked;e.disabled=!0,document.getElementById("ranking-publication").textContent="保存中…";try{const{data:i,error:n}=await v.from("tournaments").update({hide_ranking:t}).eq("id",b).select("hide_ranking").single().abortSignal(AbortSignal.timeout(15e3));if(n||i?.hide_ranking!==t)throw n||new Error("Publication not saved");g.hide_ranking=t,c(t?"順位を非表示にしました":"順位を公開しました")}catch{c("公開設定を保存できませんでした。現在の状態を再確認します",!0)}finally{e.disabled=!1,ne()}await S()};console.log("✅ 順位表示制御機能を読み込みました");window.testSupabaseConnection=async function(){console.log("🔌 Supabase接続テスト開始..."),console.log("URL:",de);try{const{data:e,error:t}=await v.from("tournaments").select("count").limit(1);return t?(console.error("❌ 接続エラー:",t),alert(`Supabase接続失敗

エラー: ${t.message}
コード: ${t.code}

Supabaseダッシュボードで以下を確認:
1. プロジェクトが一時停止していないか
2. RLSポリシーが設定されているか
3. API Keyが正しいか`),!1):(console.log("✅ Supabase接続成功"),alert(`✅ Supabase接続成功！

データベースに正常に接続できました。`),!0)}catch(e){return console.error("❌ ネットワークエラー:",e),alert(`ネットワークエラー

${e.message}

以下を確認してください:
1. インターネット接続
2. Supabaseプロジェクトの状態
3. ファイアウォール設定`),!1}};console.log("✅ Supabase接続テスト機能を読み込みました");console.log("💡 ヒント: testSupabaseConnection() を実行して接続をテストできます");window.showPlayerDetail=async function(e){if(!j)return;const t=ae;console.log("📊 選手詳細表示:",e);const i=$.find(a=>a.zekken===e);if(!i){c("❌ 選手が見つかりません",!0);return}const{data:n,error:o}=await v.from("catches").select("*").eq("tournament_id",b).eq("zekken",e).order("created_at",{ascending:!1});if(o){console.error("❌ 釣果取得エラー:",o),c("❌ 釣果データの取得に失敗しました",!0);return}if(!j||t!==ae)return;const r=tt(n);nt(i,n,r)};function tt(e){if(!e||e.length===0)return{totalCount:0,totalWeight:0,totalLength:0,maxLength:0,maxWeight:0,secondMaxLength:0,cumulativeCount:0};const t=e.map(l=>l.length),i=e.map(l=>l.weight||0),n=[...t].sort((l,s)=>s-l),o=[...i].sort((l,s)=>s-l),r=t.reduce((l,s)=>l+s,0),a=i.reduce((l,s)=>l+s,0);return{totalCount:e.length,totalWeight:Math.round(a),totalLength:r.toFixed(1),maxLength:n[0]?n[0].toFixed(1):"0.0",maxWeight:Math.round(o[0]||0),secondMaxLength:n[1]?n[1].toFixed(1):"0.0",cumulativeCount:e.length}}function nt(e,t,i){const n=xe(),o=n?"#1a1a1a":"white",r=n?"rgba(0, 0, 0, 0.1)":"rgba(255, 255, 255, 0.2)",a=n?"rgba(0, 0, 0, 0.2)":"rgba(255, 255, 255, 0.3)",l=n?"#333":"white",s=`
        <div id="player-detail-modal" style="
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        " onclick="closePlayerDetail(event)">
            <div style="
                background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
                border-radius: 20px;
                padding: 30px;
                max-width: 600px;
                width: 90%;
                max-height: 80vh;
                overflow-y: auto;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
                animation: slideUp 0.3s ease;
            " onclick="event.stopPropagation()">
                <!-- ヘッダー -->
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                    <div>
                        <h2 style="margin: 0; font-size: 28px; color: ${o};">
                            ${e.zekken}番: ${e.name}
                        </h2>
                        ${e.club?`<div style="margin-top: 5px; font-size: 16px; opacity: 0.9; color: ${o};">${e.club}</div>`:""}
                        ${e.reading?`<div style="margin-top: 3px; font-size: 14px; opacity: 0.7; color: ${o};">(${e.reading})</div>`:""}
                    </div>
                    <button onclick="closePlayerDetail()" style="
                        background: ${r};
                        border: 2px solid ${l};
                        color: ${o};
                        width: 40px;
                        height: 40px;
                        border-radius: 50%;
                        font-size: 24px;
                        cursor: pointer;
                        transition: all 0.3s ease;
                    " onmouseover="this.style.background='${a}'" onmouseout="this.style.background='${r}'">
                        ✕
                    </button>
                </div>
                
                <!-- 統計サマリー -->
                <div style="
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 15px;
                    margin-bottom: 25px;
                ">
                    <div style="background: ${n?"rgba(0,0,0,0.08)":"rgba(255,255,255,0.15)"}; padding: 15px; border-radius: 12px; border: 2px solid ${n?"rgba(0,0,0,0.2)":"rgba(255,255,255,0.3)"};">
                        <div style="font-size: 14px; opacity: 0.8; color: ${o};">累計獲得枚数</div>
                        <div style="font-size: 28px; font-weight: bold; color: ${o};">${i.cumulativeCount}枚</div>
                    </div>
                    <div style="background: ${n?"rgba(0,0,0,0.08)":"rgba(255,255,255,0.15)"}; padding: 15px; border-radius: 12px; border: 2px solid ${n?"rgba(0,0,0,0.2)":"rgba(255,255,255,0.3)"};">
                        <div style="font-size: 14px; opacity: 0.8; color: ${o};">総重量</div>
                        <div style="font-size: 28px; font-weight: bold; color: ${o};">${i.totalWeight}g</div>
                    </div>
                    <div style="background: ${n?"rgba(0,0,0,0.08)":"rgba(255,255,255,0.15)"}; padding: 15px; border-radius: 12px; border: 2px solid ${n?"rgba(0,0,0,0.2)":"rgba(255,255,255,0.3)"};">
                        <div style="font-size: 14px; opacity: 0.8; color: ${o};">最大長寸</div>
                        <div style="font-size: 28px; font-weight: bold; color: ${n?"#D4AF37":"#FFD700"};">${i.maxLength}cm</div>
                    </div>
                    <div style="background: ${n?"rgba(0,0,0,0.08)":"rgba(255,255,255,0.15)"}; padding: 15px; border-radius: 12px; border: 2px solid ${n?"rgba(0,0,0,0.2)":"rgba(255,255,255,0.3)"};">
                        <div style="font-size: 14px; opacity: 0.8; color: ${o};">最大重量</div>
                        <div style="font-size: 28px; font-weight: bold; color: ${n?"#D4AF37":"#FFD700"};">${i.maxWeight}g</div>
                    </div>
                    <div style="background: ${n?"rgba(0,0,0,0.08)":"rgba(255,255,255,0.15)"}; padding: 15px; border-radius: 12px; border: 2px solid ${n?"rgba(0,0,0,0.2)":"rgba(255,255,255,0.3)"};">
                        <div style="font-size: 14px; opacity: 0.8; color: ${o};">2番目長寸</div>
                        <div style="font-size: 24px; font-weight: bold; color: ${n?"#2E7D32":"#4CAF50"};">${i.secondMaxLength}cm</div>
                    </div>
                    <div style="background: ${n?"rgba(0,0,0,0.08)":"rgba(255,255,255,0.15)"}; padding: 15px; border-radius: 12px; border: 2px solid ${n?"rgba(0,0,0,0.2)":"rgba(255,255,255,0.3)"};">
                        <div style="font-size: 14px; opacity: 0.8; color: ${o};">累計獲得枚数</div>
                        <div style="font-size: 24px; font-weight: bold; color: ${n?"#2E7D32":"#4CAF50"};">${i.cumulativeCount}枚</div>
                    </div>
                </div>
                
                <!-- 全釣果リスト -->
                <div style="margin-bottom: 20px;">
                    <h3 style="color: ${o}; margin-bottom: 15px; font-size: 20px; border-bottom: 2px solid ${n?"rgba(0,0,0,0.2)":"rgba(255,255,255,0.3)"}; padding-bottom: 10px;">
                        📋 全釣果記録 (${t.length}件)
                    </h3>
                    <div style="max-height: 300px; overflow-y: auto;">
                        ${t.length===0?`<div style="text-align: center; padding: 20px; color: ${o}; opacity: 0.7;">まだ釣果がありません</div>`:t.map((d,p)=>{const u=t.length-p;return`
                                <div style="
                                    background: ${n?"rgba(0, 0, 0, 0.05)":"rgba(255, 255, 255, 0.1)"};
                                    padding: 15px;
                                    border-radius: 10px;
                                    margin-bottom: 10px;
                                    border-left: 4px solid ${p===0?n?"#D4AF37":"#FFD700":n?"rgba(0,0,0,0.2)":"rgba(255,255,255,0.3)"};
                                ">
                                    <div style="display: flex; justify-content: space-between; align-items: center;">
                                        <div>
                                            <div style="font-size: 18px; font-weight: bold; color: ${o};">
                                                ${u}匹目
                                                ${p===0?`<span style="color: ${n?"#D4AF37":"#FFD700"};">🏆 最新</span>`:""}
                                            </div>
                                            <div style="font-size: 14px; opacity: 0.7; color: ${o}; margin-top: 3px;">
                                                ${new Date(d.created_at).toLocaleString("ja-JP",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}
                                            </div>
                                        </div>
                                        <div style="text-align: right;">
                                            <div style="font-size: 24px; font-weight: bold; color: ${n?"#2E7D32":"#4CAF50"};">
                                                ${d.length.toFixed(1)}cm
                                            </div>
                                            ${d.weight>0?`
                                                <div style="font-size: 16px; color: ${o}; opacity: 0.9;">
                                                    ${Math.round(d.weight)}g
                                                </div>
                                            `:""}
                                        </div>
                                    </div>
                                </div>
                            `}).join("")}
                    </div>
                </div>
                
                <!-- 閉じるボタン -->
                <button onclick="closePlayerDetail()" style="
                    width: 100%;
                    padding: 15px;
                    background: ${r};
                    border: 2px solid ${l};
                    border-radius: 12px;
                    color: ${o};
                    font-size: 18px;
                    font-weight: bold;
                    cursor: pointer;
                    transition: all 0.3s ease;
                " onmouseover="this.style.background='${a}'" onmouseout="this.style.background='${r}'">
                    閉じる
                </button>
            </div>
        </div>
        
        <style>
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes slideUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            #player-detail-modal > div::-webkit-scrollbar {
                width: 8px;
            }
            
            #player-detail-modal > div::-webkit-scrollbar-track {
                background: rgba(255, 255, 255, 0.1);
                border-radius: 4px;
            }
            
            #player-detail-modal > div::-webkit-scrollbar-thumb {
                background: rgba(255, 255, 255, 0.3);
                border-radius: 4px;
            }
            
            #player-detail-modal > div::-webkit-scrollbar-thumb:hover {
                background: rgba(255, 255, 255, 0.5);
            }
        </style>
    `;document.body.insertAdjacentHTML("beforeend",s)}window.closePlayerDetail=function(e){if(e&&e.target.id!=="player-detail-modal")return;const t=document.getElementById("player-detail-modal");t&&(t.style.animation="fadeOut 0.3s ease",setTimeout(()=>t.remove(),300))};const $e=document.createElement("style");$e.textContent=`
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;document.head.appendChild($e);console.log("✅ 選手詳細表示機能を読み込みました");

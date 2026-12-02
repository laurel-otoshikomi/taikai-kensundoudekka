import{createClient as pe}from"https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function l(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(o){if(o.ep)return;o.ep=!0;const r=l(o);fetch(o.href,r)}})();function ye(t,e){const l=new Map;for(const r of t){const a=l.get(r.zekken),i=Number(r.length);(!a||i>Number(a.length)||i===Number(a.length)&&Number(r.weight||0)>Number(a.weight||0))&&l.set(r.zekken,r)}const n=new Map;for(const r of e){const a=l.get(r.zekken);if(!a)continue;const i=Number(a.length);n.has(i)||n.set(i,[]),n.get(i).push(a)}const o=[];for(const r of[...n.keys()].sort((a,i)=>i-a)){const a=n.get(r);if(a.every(i=>Number(i.weight)>0)&&a.sort((i,s)=>s.weight-i.weight),o.push(...a),o.length>=3)break}return o.slice(0,3)}function fe(t,e,l,n,o){return t.sort((r,a)=>r[e]!==a[e]?a[e]-r[e]:l&&r[l]!==a[l]?a[l]-r[l]:n&&r[n]!==a[n]?a[n]-r[n]:o&&r[o]!==a[o]?a[o]-r[o]:0)}function he(t,e=3){return[...t||[]].sort((l,n)=>n.total_count===l.total_count?n.max_len===l.max_len?n.total_weight-l.total_weight:n.max_len-l.max_len:n.total_count-l.total_count).slice(0,e)}const ee="https://pkjvdtvomqzcnfhkqven.supabase.co",be="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBranZkdHZvbXF6Y25maGtxdmVuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA3NDU2MjYsImV4cCI6MjA4NjMyMTYyNn0.Wn-igVmMwRbmR9ph5uNC4_HdOdclEccqNQWimRP-C38",k=pe(ee,be);let w=0,d={},b=null,v=[],W=[],K=!0,N=null,X=10,H=[],O=[];console.log("🎣 システム起動");document.addEventListener("DOMContentLoaded",async function(){const e=new URLSearchParams(window.location.search).get("id");e?await xe(e):le()});function le(){document.getElementById("top-page").style.display="flex",document.getElementById("tournament-page").style.display="none",ie()}window.enterTournament=function(){const t=document.getElementById("tournament-id-input").value.trim();if(!t){c("大会IDを入力してください",!0);return}window.location.href=`?id=${t}`};async function ie(){const{data:t,error:e}=await k.from("tournaments").select("id, name, created_at").order("created_at",{ascending:!1}).limit(10),l=document.getElementById("tournament-list");if(e){console.error("大会一覧読み込みエラー:",e),l.innerHTML='<div style="color: #e74c3c;">読み込みに失敗しました</div>';return}if(!t||t.length===0){l.innerHTML='<div style="opacity: 0.6;">まだ大会がありません</div>';return}l.innerHTML=t.map(n=>`
        <div style="background: rgba(255,255,255,0.1); padding: 12px; border-radius: 8px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
            <div>
                <div style="font-weight: bold; font-size: 16px;">${n.name}</div>
                <div style="font-size: 12px; opacity: 0.7;">ID: ${n.id}</div>
            </div>
            <button class="btn btn-primary" onclick="window.location.href='?id=${n.id}'" style="padding: 8px 15px; font-size: 14px;">参加</button>
        </div>
    `).join("")}window.createTournament=async function(){const t=document.getElementById("new-tournament-id").value.trim(),e=document.getElementById("new-tournament-name").value.trim(),l=document.getElementById("new-tournament-admin-password").value.trim(),n=document.getElementById("new-tournament-staff-password").value.trim();if(!t||!e||!l){c("大会ID、大会名、管理者パスワードは必須です",!0);return}if(!/^[a-zA-Z0-9]+$/.test(t)){c("大会IDは半角英数字のみで入力してください",!0);return}console.log("🆕 大会作成:",{id:t,name:e});const{data:o,error:r}=await k.from("tournaments").insert({id:t,name:e,password:l,staff_password:n||null,rule_type:"limit_total_len",limit_count:0,sort1:"one_max_len",sort2:"one_max_weight",sort3:null,hide_ranking:!1}).select();if(r){console.error("❌ 大会作成エラー:",r),console.error("エラー詳細:",{message:r.message,details:r.details,hint:r.hint,code:r.code}),r.code==="23505"?c("❌ この大会IDは既に使用されています",!0):r.message&&r.message.includes("Failed to fetch")?(c("❌ Supabaseへの接続に失敗しました。ネットワークを確認してください。",!0),alert(`Supabase接続エラー

1. Supabaseプロジェクトが一時停止していないか確認
2. ネットワーク接続を確認
3. RLSポリシーが設定されているか確認

URL: ${ee}`)):c(`❌ 大会の作成に失敗しました: ${r.message||"不明なエラー"}`,!0);return}c("✅ 大会を作成しました！"),document.getElementById("new-tournament-id").value="",document.getElementById("new-tournament-name").value="",document.getElementById("new-tournament-admin-password").value="",document.getElementById("new-tournament-staff-password").value="",await ie(),setTimeout(()=>{window.location.href=`?id=${t}`},1500)};async function xe(t){b=t,console.log("📂 大会ID:",b);const{data:e,error:l}=await k.from("tournaments").select("*").eq("id",b).single();if(l||!e){console.error("大会取得エラー:",l),alert("大会が見つかりません"),le();return}if(d=e,console.log("✅ 大会情報取得:",d),console.log("📋 大会ルール:",d.rule_type),console.log("📊 リミット匹数:",d.limit_count),console.log("🎯 優先順位1:",d.sort1),console.log("🎯 優先順位2:",d.sort2),console.log("🎯 優先順位3:",d.sort3),d.logo){console.log("🖼️ ロゴを読み込み中..."),document.querySelectorAll(".logo").forEach(i=>{i.src=d.logo,i.classList.add("visible")});const r=document.getElementById("logo-preview"),a=document.getElementById("logo-preview-img");r&&a&&(r.style.display="block",a.src=d.logo)}document.getElementById("tournament-name").textContent=d.name;const n=d.limit_count>0?`リミット${d.limit_count}匹`:"総力戦";document.getElementById("tournament-info").textContent=n,document.getElementById("top-page").style.display="none",document.getElementById("tournament-page").style.display="block",Z("ranking"),await F(),await T(),De(),w===2&&(document.getElementById("tournament-management-card").style.display="block",te()),ce(),we()}function we(){N&&N.unsubscribe(),N=k.channel("tournament-updates").on("postgres_changes",{event:"*",schema:"public",table:"catches",filter:`tournament_id=eq.${b}`},()=>{K&&(console.log("⚡ リアルタイム更新"),T(),w>0&&M())}).subscribe(),console.log("📡 リアルタイム購読開始")}window.toggleRealtimeUpdate=function(){K=document.getElementById("realtime-toggle").checked;const t=document.getElementById("manual-refresh-btn");K?(t.style.display="none",c("✅ リアルタイム更新: ON"),console.log("📡 リアルタイム更新: ON")):(t.style.display="inline-block",c("⏸️ リアルタイム更新: OFF（手動更新モード）"),console.log("⏸️ リアルタイム更新: OFF"))};window.manualRefreshRanking=async function(){c("🔄 更新中..."),await T(),w>0&&await M(),c("✅ 更新しました")};window.switchTab=function(t){document.querySelectorAll(".tab").forEach((l,n)=>{l.classList.remove("active"),(t==="ranking"&&n===0||t==="input"&&n===1||t==="settings"&&n===2)&&l.classList.add("active")}),document.querySelectorAll(".view").forEach(l=>{l.classList.remove("active")}),t==="ranking"?(document.getElementById("ranking-view").classList.add("active"),T()):t==="input"?(document.getElementById("input-view").classList.add("active"),w>0?(document.getElementById("login-box").style.display="none",document.getElementById("input-form").style.display="block",F(),M()):(document.getElementById("login-box").style.display="block",document.getElementById("input-form").style.display="none")):t==="settings"&&(document.getElementById("settings-view").classList.add("active"),w===2&&(document.getElementById("rule-settings-card").style.display="block",Te()),w>0&&F().then(()=>j())),Z(t)};function Z(t="ranking"){const e=document.getElementById("mode-title"),l=document.getElementById("mode-desc"),n=document.getElementById("operator-login-shortcut"),o=document.getElementById("input-tab"),r=document.getElementById("settings-tab"),a=document.getElementById("csv-export-btn"),i=document.getElementById("pdf-export-btn");if(w===0){e&&l&&(t==="input"?(e.textContent="運営者ログイン",l.textContent="パスワード入力後に検量・設定を操作できます"):t==="settings"?(e.textContent="共有モード",l.textContent="大会URLとQRコードを共有できます"):(e.textContent="観戦モード",l.textContent="参加者向けに順位と特別賞を見やすく表示しています")),n&&(n.style.display="block",n.textContent="運営者ログイン"),o&&(o.textContent="🔐 運営者ログイン"),r&&(r.textContent="📱 共有"),a&&(a.style.display="none"),i&&(i.style.display="none");return}const s=w===2?"管理者モード":"運営者モード";e&&l&&(e.textContent=s,l.textContent=w===2?"検量入力、大会設定、結果出力ができます":"検量入力と登録履歴の確認ができます"),n&&(n.style.display="block",n.textContent=t==="input"?"順位表へ":"検量入力へ",n.onclick=()=>switchTab(t==="input"?"ranking":"input")),o&&(o.textContent="📝 検量入力"),r&&(r.textContent=w===2?"⚙️ 設定":"📱 共有"),a&&(a.style.display=w===2?"block":"none"),i&&(i.style.display=w===2?"block":"none")}window.login=function(){const t=document.getElementById("password-input").value;if(t===d.password)w=2,c("✅ 管理者としてログイン"),ne("管理者");else if(t===d.staff_password)w=1,c("✅ 運営スタッフとしてログイン"),ne("運営スタッフ");else{c("パスワードが違います",!0);return}if(console.log("🔐 ログイン成功 AUTH_LEVEL:",w),Z("input"),document.getElementById("login-box").style.display="none",document.getElementById("input-form").style.display="block",w>=1&&document.querySelectorAll(".admin-only").forEach(e=>{e.style.display="block"}),w===2){const e=document.getElementById("tournament-management-card");e&&(e.style.display="block",te())}F(),M()};window.logout=function(){Pe("ログアウトしますか？",()=>{w=0,N&&(N.unsubscribe(),N=null),c("ログアウトしました"),console.log("🔓 ログアウト"),window.location.href="/"})};function ne(t){const e=document.getElementById("login-status"),l=document.getElementById("login-status-text");l.textContent=`${t}としてログイン中`,e.style.display="block",Z()}async function F(){console.log("👥 選手データ読み込み開始");const{data:t,error:e}=await k.from("players").select("*").eq("tournament_id",b).order("zekken");if(e){console.error("❌ 選手読み込みエラー:",e);return}v=t||[],console.log("✅ 選手データ読み込み完了:",v.length,"人"),v.length>0&&console.log("📋 選手サンプル:",v[0]);const l=document.getElementById("player-select");l.innerHTML='<option value="">選手を選択してください</option>',v.forEach(n=>{const o=document.createElement("option");o.value=n.zekken,o.textContent=`${n.zekken}番: ${n.name}${n.club?` (${n.club})`:""}`,l.appendChild(o)})}function re(t){return t.replace(/[Ａ-Ｚａ-ｚ０-９]/g,function(e){return String.fromCharCode(e.charCodeAt(0)-65248)})}function ke(t){return t.replace(/[\u30A1-\u30F6]/g,function(e){const l=e.charCodeAt(0)-96;return String.fromCharCode(l)})}function ve(t){return t.replace(/[\u3041-\u3096]/g,function(e){const l=e.charCodeAt(0)+96;return String.fromCharCode(l)})}function J(t){if(!t)return{original:"",hiragana:"",katakana:"",halfWidth:""};const e=ke(t),l=ve(t),n=re(t);return{original:t,hiragana:e,katakana:l,halfWidth:n}}window.searchPlayer=function(){const t=document.getElementById("player-search"),e=document.getElementById("clear-search-btn"),l=document.getElementById("search-result-count"),n=document.getElementById("player-select"),o=t.value.trim();if(console.log("🔍 検索クエリ:",o),console.log("🔍 選手データ数:",v.length),v.length>0&&(console.log("📋 選手データサンプル（最初の3人）:"),v.slice(0,3).forEach(i=>{console.log(`  - ${i.zekken}番: ${i.name} (${i.club||"所属なし"})`)})),e.style.display=o?"block":"none",!o){n.innerHTML='<option value="">選手を選択してください</option>',v.forEach(i=>{const s=document.createElement("option");s.value=i.zekken,s.textContent=`${i.zekken}番: ${i.name}${i.club?` (${i.club})`:""}`,n.appendChild(s)}),l.textContent="";return}const r=J(o);console.log("🔧 正規化された検索クエリ:",{元:r.original,ひらがな:r.hiragana,カタカナ:r.katakana,半角:r.halfWidth});const a=v.filter(i=>{if(i.zekken.toString()===o||i.zekken.toString()===r.halfWidth)return console.log("✅ ゼッケン一致:",i.zekken),!0;if(i.reading){const s=J(i.reading);if(i.reading.includes(o))return console.log("✅ 読み仮名一致（完全）:",i.reading,"検索:",o),!0;if(s.hiragana.includes(r.hiragana)&&r.hiragana!=="")return console.log("✅ 読み仮名一致（ひらがな）:",i.reading,"検索:",o),!0;if(s.katakana.includes(r.katakana)&&r.katakana!=="")return console.log("✅ 読み仮名一致（カタカナ）:",i.reading,"検索:",o),!0}if(i.name){const s=J(i.name);if(i.name.includes(o))return console.log("✅ 名前一致（完全）:",i.name,"検索:",o),!0;if(s.hiragana.includes(r.hiragana)&&r.hiragana!=="")return console.log("✅ 名前一致（ひらがな）:",i.name,"検索:",o),!0;if(s.katakana.includes(r.katakana)&&r.katakana!=="")return console.log("✅ 名前一致（カタカナ）:",i.name,"検索:",o),!0;if(s.halfWidth.includes(r.halfWidth)&&r.halfWidth!=="")return console.log("✅ 名前一致（半角）:",i.name,"検索:",o),!0;const g=i.name.toLowerCase(),h=o.toLowerCase();if(g.includes(h))return console.log("✅ 名前一致（英語）:",i.name,"検索:",o),!0}if(i.club){const s=J(i.club);if(i.club.includes(o))return console.log("✅ 所属一致（完全）:",i.club,"検索:",o),!0;if(s.hiragana.includes(r.hiragana)&&r.hiragana!=="")return console.log("✅ 所属一致（ひらがな）:",i.club,"検索:",o),!0;if(s.katakana.includes(r.katakana)&&r.katakana!=="")return console.log("✅ 所属一致（カタカナ）:",i.club,"検索:",o),!0;if(s.halfWidth.includes(r.halfWidth)&&r.halfWidth!=="")return console.log("✅ 所属一致（半角）:",i.club,"検索:",o),!0;const g=i.club.toLowerCase(),h=o.toLowerCase();if(g.includes(h))return console.log("✅ 所属一致（英語）:",i.club,"検索:",o),!0}return!1});console.log("🔍 検索結果:",a.length,"件"),n.innerHTML='<option value="">選手を選択してください</option>',a.length===0?(l.textContent="該当する選手が見つかりません",l.style.color="#ff6b6b"):(a.forEach(i=>{const s=document.createElement("option");s.value=i.zekken,s.textContent=`${i.zekken}番: ${i.name}${i.club?` (${i.club})`:""}`,n.appendChild(s)}),l.textContent=`${a.length}件の選手が見つかりました`,l.style.color="#51cf66",a.length===1&&(n.value=a[0].zekken))};window.clearSearch=function(){const t=document.getElementById("player-search"),e=document.getElementById("clear-search-btn"),l=document.getElementById("search-result-count"),n=document.getElementById("player-select");t.value="",e.style.display="none",l.textContent="",n.innerHTML='<option value="">選手を選択してください</option>',v.forEach(o=>{const r=document.createElement("option");r.value=o.zekken,r.textContent=`${o.zekken}番: ${o.name}${o.club?` (${o.club})`:""}`,n.appendChild(r)})};window.switchInputMode=function(t){const e=document.getElementById("zekken-input-mode"),l=document.getElementById("search-input-mode"),n=document.getElementById("tab-zekken"),o=document.getElementById("tab-search"),r=getComputedStyle(document.documentElement).getPropertyValue("--primary-color").trim(),a=getComputedStyle(document.documentElement).getPropertyValue("--secondary-color").trim(),i=getComputedStyle(document.documentElement).getPropertyValue("--heading-color").trim();t==="zekken"?(e.style.display="block",l.style.display="none",n.style.background=`linear-gradient(135deg, ${r} 0%, ${a} 100%)`,n.style.color=i,n.style.border="none",n.style.boxShadow="0 4px 15px rgba(102, 126, 234, 0.4)",o.style.background="rgba(255, 255, 255, 0.1)",o.style.color="rgba(255, 255, 255, 0.6)",o.style.border="2px solid rgba(255, 255, 255, 0.2)",o.style.boxShadow="none",setTimeout(()=>{document.getElementById("zekken-input").focus()},100)):(e.style.display="none",l.style.display="block",o.style.background=`linear-gradient(135deg, ${r} 0%, ${a} 100%)`,o.style.color=i,o.style.border="none",o.style.boxShadow="0 4px 15px rgba(102, 126, 234, 0.4)",n.style.background="rgba(255, 255, 255, 0.1)",n.style.color="rgba(255, 255, 255, 0.6)",n.style.border="2px solid rgba(255, 255, 255, 0.2)",n.style.boxShadow="none",setTimeout(()=>{document.getElementById("player-search").focus()},100))};window.onZekkenInput=function(){const t=document.getElementById("zekken-input"),e=document.getElementById("player-info-display"),l=document.getElementById("player-name-display"),n=document.getElementById("player-club-display"),o=document.getElementById("player-error-display"),r=parseInt(t.value);if(!r||isNaN(r)){e.style.display="none",o.style.display="none";return}const a=v.find(i=>i.zekken===r);a?(e.style.display="block",o.style.display="none",l.textContent=`${a.zekken}番: ${a.name}`,n.textContent=a.club?`所属: ${a.club}`:"所属なし",console.log("✅ 選手が見つかりました:",a)):(e.style.display="none",o.style.display="block",console.log("❌ 選手が見つかりません:",r))};window.registerCatch=async function(){if(w===0){c("ログインが必要です",!0);return}const t=document.getElementById("zekken-input-mode").style.display!=="none";let e;t?e=parseInt(document.getElementById("zekken-input").value):e=parseInt(document.getElementById("player-select").value);const l=parseFloat(document.getElementById("length-input").value),n=parseFloat(document.getElementById("weight-input").value)||0;if(console.log("📝 登録データ:",{zekken:e,length:l,weight:n,mode:t?"ゼッケン":"検索"}),!e){c("選手を選択してください",!0);return}if(!l||l<=0){c("長寸を入力してください",!0);return}const o=v.find(i=>i.zekken==e);if(!o){c("選手が見つかりません",!0);return}const r=o.name,{error:a}=await k.from("catches").insert({tournament_id:b,zekken:e,length:l,weight:n});if(a){console.error("❌ 登録エラー:",a),c("登録に失敗しました",!0);return}console.log("✅ 登録成功"),c(`✅ ${r}: ${l}cm ${n>0?n+"g":""} を登録しました！`),t?(document.getElementById("zekken-input").value="",document.getElementById("player-info-display").style.display="none",document.getElementById("player-error-display").style.display="none",document.getElementById("zekken-input").focus()):document.getElementById("player-select").value="",document.getElementById("length-input").value="",document.getElementById("weight-input").value="",await M(),await T()};async function M(){console.log("📋 履歴読み込み開始"),console.log("👥 ALL_PLAYERS:",v);const t={};v.forEach(o=>{t[o.zekken]=o.name}),console.log("🗺️ playerMap:",t);const{data:e,error:l}=await k.from("catches").select("*").eq("tournament_id",b).order("created_at",{ascending:!1}).limit(50);if(l){console.error("❌ 履歴読み込みエラー:",l);return}W=e||[],console.log("✅ 履歴読み込み完了:",W.length,"件");const n=document.getElementById("history-list");if(W.length===0){n.innerHTML='<div class="empty-state">まだ履歴がありません</div>';return}n.innerHTML=W.map(o=>{const r=t[o.zekken]||"未登録",a=new Date(o.created_at).toLocaleString("ja-JP",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"});return`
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
                ${w>=1?`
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
        `}).join("")}window.editCatch=async function(t,e,l,n){if(w<1){c("運営者または管理者権限が必要です",!0);return}const o=v.find(a=>a.zekken===e),r=o?o.name:`${e}番`;$e(t,e,r,l,n)};function $e(t,e,l,n,o){const r=`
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
                    <div style="font-size: 20px; font-weight: bold; color: white;">${e}番: ${l}</div>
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
    `;document.body.insertAdjacentHTML("beforeend",r);const a=document.getElementById("edit-catch-dialog"),i=document.getElementById("edit-length-input"),s=document.getElementById("edit-weight-input"),g=document.getElementById("edit-catch-cancel-btn"),h=document.getElementById("edit-catch-save-btn");g.onclick=()=>{a.remove()},h.onclick=async()=>{const m=parseFloat(i.value),p=parseFloat(s.value)||0;if(!m||m<=0){c("長寸を入力してください",!0);return}a.remove();const{error:x}=await k.from("catches").update({length:m,weight:p}).eq("id",t);if(x){console.error("❌ 更新エラー:",x),c("❌ 更新に失敗しました",!0);return}c(`✅ ${l}の釣果を更新しました`),await M(),await T()},i.addEventListener("keypress",m=>{m.key==="Enter"&&h.click()}),s.addEventListener("keypress",m=>{m.key==="Enter"&&h.click()}),a.addEventListener("click",m=>{m.target===a&&a.remove()}),i.focus(),i.select()}window.deleteCatch=async function(t){if(w<1){c("運営者または管理者権限が必要です",!0);return}Ee(t)};function Ee(t){document.body.insertAdjacentHTML("beforeend",`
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
    `);const l=document.getElementById("delete-confirm-dialog"),n=document.getElementById("delete-cancel-btn"),o=document.getElementById("delete-confirm-btn");n.onclick=()=>{l.remove()},l.onclick=()=>{l.remove()},o.onclick=async()=>{l.remove();const{error:r}=await k.from("catches").delete().eq("id",t);if(r){console.error("❌ 削除エラー:",r),c("❌ 削除に失敗しました",!0);return}c("✅ 削除しました"),await M(),await T()},n.onmouseenter=()=>{n.style.background="rgba(255, 255, 255, 0.3)",n.style.transform="translateY(-2px)"},n.onmouseleave=()=>{n.style.background="rgba(255, 255, 255, 0.2)",n.style.transform="translateY(0)"},o.onmouseenter=()=>{o.style.transform="translateY(-2px)",o.style.boxShadow="0 6px 20px rgba(255, 107, 107, 0.6)"},o.onmouseleave=()=>{o.style.transform="translateY(0)",o.style.boxShadow="0 4px 15px rgba(255, 107, 107, 0.4)"}}async function T(){console.log("🏆 ランキング計算開始"),console.log("📋 現在のCONFIG:",d),console.log("📊 リミット匹数:",d.limit_count),console.log("🎯 大会ルール:",d.rule_type);const t=d.hide_ranking===!0;if(console.log("🔒 順位非表示設定:",t,"(CONFIG.hide_ranking:",d.hide_ranking,")"),t&&w<2){console.log("🚫 順位は非表示に設定されています（管理者以外）"),document.getElementById("ranking-list").style.display="none",document.getElementById("ranking-hidden-message").style.display="block",document.getElementById("show-more-btn").style.display="none",document.getElementById("biggest-fish-list").innerHTML='<div class="empty-state">順位発表までお待ちください</div>',document.getElementById("smallest-fish-list").innerHTML='<div class="empty-state">順位発表までお待ちください</div>',document.getElementById("total-count-list").innerHTML='<div class="empty-state">順位発表までお待ちください</div>';return}document.getElementById("ranking-list").style.display="block",document.getElementById("ranking-hidden-message").style.display="none";const{data:e,error:l}=await k.from("catches").select("*").eq("tournament_id",b);if(l){console.error("❌ ランキング読み込みエラー:",l);return}const n=e||[];if(console.log("📊 釣果データ:",n.length,"件"),oe(n,0),n.length===0){H=[],O=[],document.getElementById("ranking-list").innerHTML='<div class="empty-state">まだ釣果がありません</div>',document.getElementById("biggest-fish-list").innerHTML='<div class="empty-state">まだ釣果がありません</div>',document.getElementById("smallest-fish-list").innerHTML='<div class="empty-state">まだ釣果がありません</div>',document.getElementById("total-count-list").innerHTML='<div class="empty-state">まだ釣果がありません</div>';return}const o={};v.forEach(u=>{o[u.zekken]=u});const r={};n.forEach(u=>{r[u.zekken]||(r[u.zekken]={zekken:u.zekken,lengths:[],weights:[],min_len:u.length,max_len:u.length,min_weight:u.weight||0,max_weight:u.weight||0}),r[u.zekken].lengths.push(u.length),r[u.zekken].weights.push(u.weight||0),r[u.zekken].min_len=Math.min(r[u.zekken].min_len,u.length),r[u.zekken].max_len=Math.max(r[u.zekken].max_len,u.length),r[u.zekken].min_weight=Math.min(r[u.zekken].min_weight,u.weight||0),r[u.zekken].max_weight=Math.max(r[u.zekken].max_weight,u.weight||0)});const a=Object.values(r).map(u=>{const C=[...u.lengths].sort((_,f)=>f-_),E=[...u.weights].sort((_,f)=>f-_),L=d.limit_count||999;console.log(`📊 選手${u.zekken}番の計算:`,{全釣果数:u.lengths.length,リミット匹数:L,全長寸:C,リミット長寸:C.slice(0,L)});const P=E.slice(0,L).reduce((_,f)=>_+f,0),z=C.slice(0,L).reduce((_,f)=>_+f,0);return{zekken:u.zekken,count:u.lengths.length,max_len:u.max_len,min_len:u.min_len,max_weight:u.max_weight,min_weight:u.min_weight,one_max_len:u.max_len,one_max_weight:u.max_weight,total_weight:u.weights.reduce((_,f)=>_+f,0),total_count:u.lengths.length,limit_weight:P,limit_total_len:z}}),i=d.rule_type||"max_len",s=d.sort1||null,g=d.sort2||null,h=d.sort3||null;fe(a,i,s,g,h),H=a,O=ye(n,a),oe(n,a.length),console.log("✅ ランキング計算完了:",a.length,"人");const m=document.getElementById("show-biggest-fish")?.checked??!0;m?(document.querySelector(".prize-grid")?.style.setProperty("display","grid"),_e(O,o)):document.getElementById("biggest-fish-list").closest(".card").style.display="none";const p=document.getElementById("show-smallest-fish")?.checked??!0;p?(document.querySelector(".prize-grid")?.style.setProperty("display","grid"),Ce(a,o)):document.getElementById("smallest-fish-list").closest(".card").style.display="none";const x=document.getElementById("show-total-count")?.checked??!0;x?(document.querySelector(".prize-grid")?.style.setProperty("display","grid"),Be(a,o)):document.getElementById("total-count-list").closest(".card").style.display="none",!m&&!p&&!x&&document.querySelector(".prize-grid")?.style.setProperty("display","none"),se(a,o)}function oe(t,e){const l=document.getElementById("summary-players"),n=document.getElementById("summary-scored-players"),o=document.getElementById("summary-catches"),r=document.getElementById("summary-updated"),a=document.getElementById("summary-rule");if(!l||!n||!o||!r||!a)return;const i=t.reduce((m,p)=>p.created_at?m?new Date(p.created_at)>new Date(m.created_at)?p:m:p:m,null);l.textContent=`${v.length}名`,n.textContent=`${e}名`,o.textContent=`${t.length}枚`,r.textContent=i?Ie(i.created_at):"-";const s=d.rule_type||"limit_total_len",g=Y[s]||"リミット合計長寸",h=d.limit_count>0?` / ${d.limit_count}匹リミット`:" / 無制限";a.textContent=`${g}${h}`}function Ie(t){const e=new Date(t);return Number.isNaN(e.getTime())?"-":e.toLocaleString("ja-JP",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}function _e(t,e){const l=document.getElementById("biggest-fish-list").closest(".card");l.style.display="block";const n=document.getElementById("biggest-fish-list");n.innerHTML=t.map((o,r)=>{const a=e[o.zekken]||{},i=a.name||"未登録",s=a.club||"";let g,h,m,p;return r===0?(g="linear-gradient(135deg, #FFD700, #FFA500)",h="#FFD700",m="#000",p="🥇"):r===1?(g="linear-gradient(135deg, #C0C0C0, #A8A8A8)",h="#C0C0C0",m="#000",p="🥈"):(g="linear-gradient(135deg, #CD7F32, #B87333)",h="#CD7F32",m="#FFF",p="🥉"),`
            <div class="ranking-item" style="
                padding: 12px;
                margin-bottom: 10px;
                background: ${g};
                border: 3px solid ${h};
                border-radius: 12px;
                box-shadow: 0 4px 8px rgba(0,0,0,0.2);
            ">
                <div class="ranking-header">
                    <div style="font-size: 20px; font-weight: bold; color: ${m};">
                        ${p} ${r+1}位
                    </div>
                    <div>
                        <div style="font-size: 16px; font-weight: bold; color: ${m};">${o.zekken}番: ${i}</div>
                        ${s?`<div style="font-size: 12px; opacity: 0.8; color: ${m};">${s}</div>`:""}
                    </div>
                </div>
                <div class="ranking-stats">
                    <div class="stat">
                        <div class="stat-label" style="font-size: 12px; color: ${m}; opacity: 0.9;">最大長寸</div>
                        <div class="stat-value" style="color: ${m}; font-size: 20px; font-weight: bold;">${Number(o.length).toFixed(1)}cm</div>
                    </div>
                </div>
            </div>
        `}).join("")}function Ce(t,e){const l=document.getElementById("smallest-fish-list").closest(".card");l.style.display="block";const n=[...t].sort((i,s)=>i.min_len===s.min_len?i.min_weight-s.min_weight:i.min_len-s.min_len),o=new Set,r=[];for(const i of n)if(!o.has(i.zekken)&&(r.push(i),o.add(i.zekken),r.length===3))break;const a=document.getElementById("smallest-fish-list");a.innerHTML=r.map((i,s)=>{const g=e[i.zekken]||{},h=g.name||"未登録",m=g.club||"";let p,x,u,C;return s===0?(p="linear-gradient(135deg, #FFD700, #FFA500)",x="#FFD700",u="#000",C="🥇"):s===1?(p="linear-gradient(135deg, #C0C0C0, #A8A8A8)",x="#C0C0C0",u="#000",C="🥈"):(p="linear-gradient(135deg, #CD7F32, #B87333)",x="#CD7F32",u="#FFF",C="🥉"),`
            <div class="ranking-item" style="
                padding: 12px;
                margin-bottom: 10px;
                background: ${p};
                border: 3px solid ${x};
                border-radius: 12px;
                box-shadow: 0 4px 8px rgba(0,0,0,0.2);
            ">
                <div class="ranking-header">
                    <div style="font-size: 20px; font-weight: bold; color: ${u};">
                        ${C} ${s+1}位
                    </div>
                    <div>
                        <div style="font-size: 16px; font-weight: bold; color: ${u};">${i.zekken}番: ${h}</div>
                        ${m?`<div style="font-size: 12px; opacity: 0.8; color: ${u};">${m}</div>`:""}
                    </div>
                </div>
                <div class="ranking-stats">
                    <div class="stat">
                        <div class="stat-label" style="font-size: 12px; color: ${u}; opacity: 0.9;">最小長寸</div>
                        <div class="stat-value" style="color: ${u}; font-size: 20px; font-weight: bold;">${i.min_len.toFixed(1)}cm</div>
                    </div>
                </div>
            </div>
        `}).join("")}function Be(t,e){const l=document.getElementById("total-count-list").closest(".card");l.style.display="block";const n=[...t].sort((r,a)=>a.total_count===r.total_count?a.max_len===r.max_len?a.total_weight-r.total_weight:a.max_len-r.max_len:a.total_count-r.total_count).slice(0,3),o=document.getElementById("total-count-list");o.innerHTML=n.map((r,a)=>{const i=e[r.zekken]||{},s=i.name||"未登録",g=i.club||"";let h,m,p,x;return a===0?(h="linear-gradient(135deg, #FFD700, #FFA500)",m="#FFD700",p="#000",x="🥇"):a===1?(h="linear-gradient(135deg, #C0C0C0, #A8A8A8)",m="#C0C0C0",p="#000",x="🥈"):(h="linear-gradient(135deg, #CD7F32, #B87333)",m="#CD7F32",p="#FFF",x="🥉"),`
            <div class="ranking-item" style="
                padding: 12px;
                margin-bottom: 10px;
                background: ${h};
                border: 3px solid ${m};
                border-radius: 12px;
                box-shadow: 0 4px 8px rgba(0,0,0,0.2);
            ">
                <div class="ranking-header">
                    <div style="font-size: 20px; font-weight: bold; color: ${p};">
                        ${x} ${a+1}位
                    </div>
                    <div>
                        <div style="font-size: 16px; font-weight: bold; color: ${p};">${r.zekken}番: ${s}</div>
                        ${g?`<div style="font-size: 12px; opacity: 0.8; color: ${p};">${g}</div>`:""}
                    </div>
                </div>
                <div class="ranking-stats">
                    <div class="stat">
                        <div class="stat-label" style="font-size: 12px; color: ${p}; opacity: 0.9;">累計枚数</div>
                        <div class="stat-value" style="color: ${p}; font-size: 20px; font-weight: bold;">${r.total_count}枚</div>
                    </div>
                    <div class="stat">
                        <div class="stat-label" style="font-size: 12px; color: ${p}; opacity: 0.9;">最大長寸</div>
                        <div class="stat-value" style="color: ${p}; font-size: 20px; font-weight: bold;">${r.max_len.toFixed(1)}cm</div>
                    </div>
                </div>
            </div>
        `}).join("")}function ae(){const e=getComputedStyle(document.documentElement).getPropertyValue("--primary-color").trim().replace("#",""),l=parseInt(e.substr(0,2),16),n=parseInt(e.substr(2,2),16),o=parseInt(e.substr(4,2),16);return(l*299+n*587+o*114)/1e3>180}function se(t,e){const l=d.rule_type||"max_len",n=d.sort1||null,o=d.sort2||null,r=d.limit_count||0,a=ae(),i=a?"#1a1a1a":"white",s=a?"0.7":"0.9",g=Math.min(X,t.length),h=t.slice(0,g),m=document.getElementById("ranking-list");m.innerHTML=h.map((x,u)=>{const C=u<3,E=e[x.zekken]||{},L=E.name||"未登録",P=E.club||"";let z="",_="transparent",f="2px",I="0 4px 8px rgba(0,0,0,0.2)";u===0?(z="🏆",_="#FFD700",f="4px",I="0 6px 16px rgba(255, 215, 0, 0.4)"):u===1?(z="🥈",_="#C0C0C0",f="4px",I="0 6px 16px rgba(192, 192, 192, 0.4)"):u===2&&(z="🥉",_="#CD7F32",f="4px",I="0 6px 16px rgba(205, 127, 50, 0.4)");let y=Y[l];(l==="limit_total_len"||l==="limit_weight")&&r>0&&(y+=` (${r}匹)`);const $=U(l,x[l]),B=n?U(n,x[n]):null,S=o?U(o,x[o]):null;return`
            <div class="ranking-item ${C?"top3":""}" onclick="showPlayerDetail(${x.zekken})" style="cursor: pointer; transition: all 0.3s ease; background: linear-gradient(135deg, var(--primary-color), var(--secondary-color)); border-radius: 12px; padding: 15px; margin-bottom: 12px; box-shadow: ${I}; border: ${f} solid ${_};">
                <div style="display: flex; align-items: flex-start; gap: 12px; margin-bottom: 15px;">
                    <div style="display: flex; align-items: center; gap: 8px; flex-shrink: 0;">
                        ${z?`<span style="font-size: 36px; line-height: 1;">${z}</span>`:""}
                        <span style="font-size: 32px; font-weight: bold; color: ${i}; white-space: nowrap;">${u+1}位</span>
                    </div>
                    <div style="flex: 1; min-width: 0;">
                        <div style="font-size: 20px; font-weight: bold; color: ${i}; margin-bottom: 4px;">${x.zekken}番: ${L}</div>
                        ${P?`<div style="font-size: 14px; opacity: ${s}; color: ${i};">${P}</div>`:""}
                    </div>
                    <div style="font-size: 12px; opacity: ${s}; color: ${i}; white-space: nowrap; flex-shrink: 0;">
                        👆 タップで<br>詳細
                    </div>
                </div>
                <div class="ranking-stats">
                    <div class="stat">
                        <div class="stat-label" style="color: ${i};">${y}</div>
                        <div class="stat-value" style="color: ${a?"#D4AF37":"#FFD700"};">${$}</div>
                    </div>
                    ${B?`
                    <div class="stat">
                        <div class="stat-label" style="color: ${i};">${Y[n]}</div>
                        <div class="stat-value" style="color: ${a?"#2E7D32":"#4CAF50"};">${B}</div>
                    </div>
                    `:""}
                    ${S?`
                    <div class="stat">
                        <div class="stat-label" style="color: ${i};">${Y[o]}</div>
                        <div class="stat-value" style="color: ${a?"#1565C0":"#2196F3"};">${S}</div>
                    </div>
                    `:""}
                </div>
            </div>
        `}).join("");const p=document.getElementById("show-more-btn");t.length>X?p.style.display="block":p.style.display="none"}window.showMoreRankings=function(){X+=10;const t={};v.forEach(e=>{t[e.zekken]=e}),se(H,t),c("10件追加表示しました")};function U(t,e){return t.includes("len")?`${e.toFixed(1)}cm`:t.includes("weight")?`${Math.round(e)}g`:t==="total_count"?`${e}枚`:e}async function j(){const{data:t,error:e}=await k.from("players").select("*").eq("tournament_id",b).order("zekken");if(e){console.error("選手リスト読み込みエラー:",e);return}const l=t||[],n=document.getElementById("player-list");if(l.length===0){n.innerHTML='<div class="empty-state">選手が登録されていません</div>';return}n.innerHTML=l.map(o=>`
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
    `).join("")}window.editPlayer=async function(t){const e=v.find(l=>l.zekken===t);if(!e){c("選手が見つかりません",!0);return}console.log("📝 編集前の選手情報:",e),ze(e,async l=>{if(!l)return;console.log("📝 更新データ:",l),console.log("📝 更新条件:",{tournament_id:b,zekken:t});const{data:n,error:o}=await k.from("players").update({name:l.name,club:l.club,reading:l.reading}).eq("tournament_id",b).eq("zekken",t).select();if(o){console.error("❌ 選手編集エラー:",o),console.error("❌ エラー詳細:",JSON.stringify(o,null,2)),c(`❌ 編集に失敗しました: ${o.message||o.code||"不明なエラー"}`,!0);return}if(!n||n.length===0){console.error("❌ 更新対象が見つかりませんでした"),c("❌ 更新対象が見つかりませんでした",!0);return}console.log("✅ 更新後のデータ:",n),c("✅ 選手情報を更新しました"),await F(),await j(),console.log("✅ 再読み込み後のALL_PLAYERS:",v.find(r=>r.zekken===t))})};function ze(t,e){const l=`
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
                    📝 ${t.zekken}番 選手編集
                </h2>
                
                <div style="background: rgba(255, 255, 255, 0.1); padding: 20px; border-radius: 10px; margin-bottom: 20px;">
                    <div style="margin-bottom: 15px;">
                        <label style="display: block; color: white; margin-bottom: 5px; font-weight: bold;">名前 <span style="color: #ff6b6b;">*</span></label>
                        <input type="text" id="edit-name-input" value="${t.name}" style="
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
                        <input type="text" id="edit-reading-input" value="${t.reading||""}" placeholder="例: やまだたろう" style="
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
                        <input type="text" id="edit-club-input" value="${t.club||""}" placeholder="例: Aチーム" style="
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
    `;document.body.insertAdjacentHTML("beforeend",l);const n=document.getElementById("edit-player-dialog"),o=document.getElementById("edit-name-input"),r=document.getElementById("edit-reading-input"),a=document.getElementById("edit-club-input"),i=document.getElementById("edit-cancel-btn"),s=document.getElementById("edit-ok-btn");i.onclick=()=>{n.remove(),e(null)},s.onclick=()=>{const g=o.value.trim(),h=r.value.trim(),m=a.value.trim();if(!g){c("名前は必須です",!0);return}n.remove(),e({name:g,reading:h,club:m})},o.addEventListener("keypress",g=>{g.key==="Enter"&&s.click()}),r.addEventListener("keypress",g=>{g.key==="Enter"&&s.click()}),a.addEventListener("keypress",g=>{g.key==="Enter"&&s.click()}),n.addEventListener("click",g=>{g.target===n&&(n.remove(),e(null))}),o.focus(),o.select()}window.addPlayer=async function(){if(w!==2){c("管理者権限が必要です",!0);return}const t=parseInt(document.getElementById("new-zekken").value),e=document.getElementById("new-name").value.trim(),l=document.getElementById("new-club").value.trim(),n=document.getElementById("new-reading").value.trim();if(!t||!e){c("ゼッケン番号と名前は必須です",!0);return}if(v.some(a=>a.zekken===t)){c(`${t}番は既に登録されています`,!0);return}const{error:r}=await k.from("players").insert({tournament_id:b,zekken:t,name:e,club:l||"",reading:n||""});if(r){console.error("選手追加エラー:",r),c("追加に失敗しました（重複の可能性）",!0);return}c("✅ 選手を追加しました"),document.getElementById("new-zekken").value="",document.getElementById("new-name").value="",document.getElementById("new-club").value="",document.getElementById("new-reading").value="",document.getElementById("zekken-warning").style.display="none",document.getElementById("add-player-btn").disabled=!1,await F(),await j()};let A=[];window.handleCSVFile=function(t){const e=t.target.files[0];if(!e)return;console.log("📂 CSVファイル選択:",e.name);const l=new FileReader;l.onload=function(n){const o=n.target.result;Se(o)},l.readAsText(e,"UTF-8")};function Se(t){try{console.log("📊 CSVパース開始");const e=t.split(/\r?\n/).filter(s=>s.trim());if(e.length<2){c("❌ CSVファイルが空です",!0);return}const n=e[0].split(",").map(s=>s.trim());console.log("📋 ヘッダー:",n);const r=["ゼッケン番号","名前"].filter(s=>!n.includes(s));if(r.length>0){c(`❌ 必須列が不足: ${r.join(", ")}`,!0);return}const a=[],i=[];for(let s=1;s<e.length;s++){const h=e[s].split(",").map(E=>E.trim());if(h.length!==n.length){i.push(`${s+1}行目: 列数が一致しません`);continue}const m={};n.forEach((E,L)=>{m[E]=h[L]});const p=parseInt(m.ゼッケン番号),x=m.名前;if(!p||isNaN(p)||p<=0){i.push(`${s+1}行目: ゼッケン番号が不正です (${m.ゼッケン番号})`);continue}if(!x||x.trim()===""){i.push(`${s+1}行目: 名前が空です`);continue}if(a.some(E=>E.zekken===p)){i.push(`${s+1}行目: ゼッケン番号 ${p} が重複しています`);continue}const C=v.find(E=>E.zekken===p);if(C){i.push(`${s+1}行目: ゼッケン番号 ${p} は既に登録されています (${C.name})`);continue}a.push({zekken:p,name:x,reading:m.読み仮名||"",club:m.所属||""})}if(console.log("✅ パース完了:",a.length,"件"),console.log("❌ エラー:",i.length,"件"),i.length>0){console.error("エラー詳細:",i),c(`⚠️ ${i.length}件のエラーがあります`,!0);const s=i.slice(0,5).join(`
`);alert(`CSVインポートエラー:

${s}${i.length>5?`

...他${i.length-5}件`:""}`)}if(a.length===0){c("❌ インポート可能なデータがありません",!0);return}A=a,Le(a,i)}catch(e){console.error("❌ CSVパースエラー:",e),c("❌ CSVファイルの読み込みに失敗しました",!0)}}function Le(t,e){const l=document.getElementById("csv-preview"),n=document.getElementById("csv-preview-content");let o=`
        <div style="margin-bottom: 15px;">
            <strong style="color: #51cf66;">✅ インポート可能: ${t.length}件</strong>
            ${e.length>0?`<br><strong style="color: #ff6b6b;">❌ エラー: ${e.length}件</strong>`:""}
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
    `;t.forEach(r=>{o+=`
            <tr>
                <td style="padding: 8px; border: 1px solid rgba(255, 255, 255, 0.2); text-align: center;">${r.zekken}</td>
                <td style="padding: 8px; border: 1px solid rgba(255, 255, 255, 0.2);">${r.name}</td>
                <td style="padding: 8px; border: 1px solid rgba(255, 255, 255, 0.2);">${r.reading||"-"}</td>
                <td style="padding: 8px; border: 1px solid rgba(255, 255, 255, 0.2);">${r.club||"-"}</td>
            </tr>
        `}),o+=`
            </tbody>
        </table>
    `,n.innerHTML=o,l.style.display="block",console.log("👁️ プレビュー表示")}window.importCSV=async function(){if(A.length===0){c("❌ インポートするデータがありません",!0);return}if(w!==2){c("管理者権限が必要です",!0);return}console.log("🚀 CSVインポート開始:",A.length,"件");try{const t=A.map(n=>({tournament_id:b,zekken:n.zekken,name:n.name,reading:n.reading,club:n.club})),{data:e,error:l}=await k.from("players").insert(t).select();if(l){console.error("❌ インポートエラー:",l),c(`❌ インポートに失敗しました: ${l.message}`,!0);return}console.log("✅ インポート成功:",e.length,"件"),c(`✅ ${e.length}件の選手を登録しました！`),A=[],document.getElementById("csv-preview").style.display="none",document.getElementById("csv-file-input").value="",await F(),await j()}catch(t){console.error("❌ インポート例外:",t),c("❌ インポートに失敗しました",!0)}};window.cancelCSVImport=function(){A=[],document.getElementById("csv-preview").style.display="none",document.getElementById("csv-file-input").value="",c("インポートをキャンセルしました")};window.deletePlayer=async function(t){if(!confirm(`${t}番を削除しますか？`))return;const{error:e}=await k.from("players").delete().eq("tournament_id",b).eq("zekken",t);if(e){console.error("選手削除エラー:",e),c("❌ 削除に失敗しました",!0);return}c("✅ 削除しました"),await F(),await j()};const Y={limit_total_len:"リミット合計長寸",limit_weight:"リミット合計重量",total_count:"枚数",total_weight:"総重量",one_max_len:"1匹最大長寸",one_max_weight:"1匹最大重量"};window.checkZekkenDuplicate=function(t){const e=document.getElementById("zekken-warning"),l=document.getElementById("add-player-btn");if(!t){e.style.display="none",l.disabled=!1;return}const n=parseInt(t);v.some(r=>r.zekken===n)?(e.textContent=`⚠️ ${n}番は既に登録されています`,e.style.color="#ff6b6b",e.style.fontWeight="bold",e.style.display="block",l.disabled=!0):(e.textContent=`✅ ${n}番は利用可能です`,e.style.color="#4CAF50",e.style.fontWeight="normal",e.style.display="block",l.disabled=!1)};window.updateSortOptions=function(){const t=document.getElementById("rule-type").value,e=document.getElementById("sort1").value,l=document.getElementById("sort2").value,n=[t];e&&n.push(e),l&&n.push(l),G("sort1",n,[t]),G("sort2",n,[t,e]),G("sort3",n,[t,e,l])};function G(t,e,l){const n=document.getElementById(t),o=n.value;n.innerHTML='<option value="">選択しない</option>';const r={one_max_len:"1匹最大長寸",one_max_weight:"1匹最大重量",limit_total_len:"リミット合計長寸",limit_weight:"リミット合計重量",total_count:"枚数",total_weight:"総重量"};for(const[a,i]of Object.entries(r))if(!l.includes(a)||a===o){const s=document.createElement("option");s.value=a,s.textContent=i,a===o&&(s.selected=!0),n.appendChild(s)}}async function Te(){if(console.log("⚙️ 大会設定読み込み開始"),!d||!d.id){console.error("❌ CONFIG が存在しません");return}document.getElementById("rule-type").value=d.rule_type||"limit_total_len",Fe(d.limit_count||0);const t=localStorage.getItem(`${b}_show_biggest_fish`),e=localStorage.getItem(`${b}_show_smallest_fish`),l=localStorage.getItem(`${b}_show_total_count`);d.show_biggest_fish=t===null?!0:t==="true",d.show_smallest_fish=e===null?!0:e==="true",d.show_total_count=l===null?!0:l==="true",document.getElementById("show-biggest-fish").checked=d.show_biggest_fish,document.getElementById("show-smallest-fish").checked=d.show_smallest_fish,document.getElementById("show-total-count").checked=d.show_total_count,console.log("🏆 特別賞設定:",{show_biggest_fish:d.show_biggest_fish,show_smallest_fish:d.show_smallest_fish,show_total_count:d.show_total_count}),d.hide_ranking=d.hide_ranking===!0;const n=document.getElementById("hide-ranking");if(n&&(n.checked=d.hide_ranking),w===2){const o=document.getElementById("ranking-hidden-notice");o&&(o.style.display=d.hide_ranking?"block":"none")}console.log("🔒 順位非表示設定:",d.hide_ranking),updateSortOptions(),document.getElementById("sort1").value=d.sort1||"",document.getElementById("sort2").value=d.sort2||"",document.getElementById("sort3").value=d.sort3||"",updateSortOptions(),console.log("✅ 大会設定読み込み完了:",d)}function Fe(t){const e=document.getElementById("limit-count-picker"),l=document.getElementById("limit-count"),n=e.querySelectorAll(".limit-option");l.value=t;const o=Array.from(n).find(i=>parseInt(i.dataset.value)===t);o&&(o.scrollIntoView({block:"center",behavior:"auto"}),a());let r;e.addEventListener("scroll",function(){clearTimeout(r),r=setTimeout(()=>{a()},100)}),n.forEach(i=>{i.addEventListener("click",function(){this.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>a(),300)})});function a(){const i=e.getBoundingClientRect(),s=i.top+i.height/2;let g=null,h=1/0;n.forEach(m=>{const p=m.getBoundingClientRect(),x=p.top+p.height/2,u=Math.abs(s-x);u<h&&(h=u,g=m)}),g&&(n.forEach(m=>m.classList.remove("selected")),g.classList.add("selected"),l.value=g.dataset.value,console.log("📊 リミット匹数変更:",l.value))}}window.updateTournamentSettings=async function(){if(w!==2){c("管理者権限が必要です",!0);return}const t=document.getElementById("rule-type").value,e=parseInt(document.getElementById("limit-count").value)||0,l=document.getElementById("sort1").value,n=document.getElementById("sort2").value,o=document.getElementById("sort3").value,r=document.getElementById("show-biggest-fish").checked,a=document.getElementById("show-smallest-fish").checked,i=document.getElementById("show-total-count").checked,s=document.getElementById("hide-ranking").checked;localStorage.setItem(`${b}_show_biggest_fish`,r),localStorage.setItem(`${b}_show_smallest_fish`,a),localStorage.setItem(`${b}_show_total_count`,i),console.log("💾 順位非表示設定を保存:",s);const g=[l,n,o].filter(E=>E!==""),h=new Set(g);if(g.length!==h.size){c("判定順位で同じ項目が選択されています",!0);return}console.log("💾 設定保存:",{ruleType:t,limitCount:e,sort1:l,sort2:n,sort3:o,showBiggestFish:r,showSmallestFish:a,showTotalCount:i,hideRanking:s}),console.log("💾 更新条件:",{id:b}),console.log("💾 更新前のCONFIG.limit_count:",d.limit_count);const{data:m,error:p}=await k.from("tournaments").update({rule_type:t,limit_count:e,sort1:l||null,sort2:n||null,sort3:o||null,hide_ranking:s}).eq("id",b).select();if(console.log("💾 UPDATE結果 - data:",m),console.log("💾 UPDATE結果 - error:",p),p){console.error("❌ 設定保存エラー:",p),console.error("❌ エラー詳細:",JSON.stringify(p,null,2)),console.error("❌ エラーコード:",p.code),console.error("❌ エラーメッセージ:",p.message),alert(`❌ 設定保存エラー: ${p.message}
コード: ${p.code}

⚠️ Supabase RLS UPDATE権限が設定されていない可能性があります。
CRITICAL_FIX.sqlを実行してください。`),c(`❌ 設定の保存に失敗しました: ${p.message||p.code||"不明なエラー"}`,!0);return}if(!m||m.length===0){console.error("❌ 更新対象が見つかりませんでした"),c("❌ 更新対象が見つかりませんでした",!0);return}console.log("✅ 更新後のデータ:",m);const{data:x,error:u}=await k.from("tournaments").select("*").eq("id",b).single();if(u||!x){console.error("❌ 設定再取得エラー:",u),c("❌ 設定の再取得に失敗しました",!0);return}d=x,d.show_biggest_fish=r,d.show_smallest_fish=a,d.show_total_count=i,d.hide_ranking=s,console.log("✅ 再取得後のCONFIG:",d),c("✅ 設定を保存しました");const C=d.limit_count>0?`リミット${d.limit_count}匹`:"総力戦";document.getElementById("tournament-info").textContent=C,await T(),console.log("✅ 設定保存完了")};function c(t,e=!1){const l=document.getElementById("toast");l.textContent=t,l.className="toast"+(e?" error":""),l.style.display="block",setTimeout(()=>{l.style.display="none"},3e3)}let q=null;function Pe(t,e){q=e,document.getElementById("confirm-message").textContent=t;const l=document.getElementById("confirm-dialog");l.style.display="flex"}window.confirmAction=function(){const t=document.getElementById("confirm-dialog");t.style.display="none",q&&(q(),q=null)};window.cancelConfirm=function(){const t=document.getElementById("confirm-dialog");t.style.display="none",q=null};console.log("✅ システム準備完了");function De(){const t=document.getElementById("qrcode");t.innerHTML="";const e=window.location.origin+window.location.pathname+"?id="+b;document.getElementById("tournament-url").textContent=e,new QRCode(t,{text:e,width:200,height:200,colorDark:"#000000",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.H}),console.log("✅ QRコード生成完了")}window.copyTournamentURL=function(){const t=document.getElementById("tournament-url").textContent;navigator.clipboard.writeText(t).then(()=>{c("✅ URLをコピーしました")}).catch(e=>{console.error("コピーエラー:",e),c("❌ コピーに失敗しました",!0)})};window.toggleTournamentStatus=async function(){if(w!==2){c("管理者権限が必要です",!0);return}const e=!(d.is_ended||!1),l=e?"終了":"再開";if(!confirm(`大会を${l}しますか？
${e?"終了すると釣果の入力ができなくなります。":"再開すると釣果の入力が可能になります。"}`))return;const{error:n}=await k.from("tournaments").update({is_ended:e}).eq("id",b);if(n){console.error("❌ 更新エラー:",n),c(`❌ ${l}に失敗しました`,!0);return}d.is_ended=e,te(),c(`✅ 大会を${l}しました`),ce()};function te(){const t=d.is_ended||!1,e=document.getElementById("tournament-status-display"),l=document.getElementById("toggle-tournament-btn");t?(e.innerHTML="🔴 終了",e.style.background="rgba(255, 107, 107, 0.2)",e.style.borderColor="#ff6b6b",e.style.color="#ff6b6b",l.innerHTML="▶️ 大会を再開",l.style.background="linear-gradient(135deg, #51cf66 0%, #37b24d 100%)"):(e.innerHTML="🟢 進行中",e.style.background="rgba(81, 207, 102, 0.2)",e.style.borderColor="#51cf66",e.style.color="#51cf66",l.innerHTML="⏸️ 大会を終了",l.style.background="linear-gradient(135deg, #ffd93d 0%, #ff6b6b 100%)")}function ce(){const t=d.is_ended||!1,e=document.getElementById("input-form");t&&w!==2&&(e.style.display="none",c("⚠️ 大会は終了しました",!0))}window.deleteTournament=async function(){if(w!==2){c("管理者権限が必要です",!0);return}const t=prompt(`大会を完全に削除します。
この操作は取り消せません。

削除する場合は、大会ID「`+b+"」を入力してください:");if(t!==b){t!==null&&c("❌ 大会IDが一致しません",!0);return}try{const{error:e}=await k.from("catches").delete().eq("tournament_id",b);if(e)throw e;const{error:l}=await k.from("players").delete().eq("tournament_id",b);if(l)throw l;const{error:n}=await k.from("tournaments").delete().eq("id",b);if(n)throw n;c("✅ 大会を削除しました"),setTimeout(()=>{window.location.href="/"},1500)}catch(e){console.error("❌ 削除エラー:",e),c("❌ 削除に失敗しました",!0)}};window.exportResults=async function(){if(w!==2){c("管理者権限が必要です",!0);return}try{const t=H||[],e=O,l=v||[];if(t.length===0){c("❌ エクスポートするデータがありません",!0);return}const{data:n,error:o}=await k.from("catches").select("*").eq("tournament_id",b).order("created_at",{ascending:!1});o&&console.error("釣果取得エラー:",o);const r=await ue(3),a=de(3);let i="";i+=`【大会情報】
`,i+=`大会名,"${d.name||"釣り大会"}"
`,i+=`作成日,${new Date().toLocaleDateString("ja-JP")}
`;const g={limit_total_len:"リミット合計長寸",limit_weight:"リミット合計重量",total_count:"総枚数",total_weight:"総重量"}[d.rule_type]||"リミット合計長寸",h=d.limit_count>0?`${d.limit_count}匹`:"無制限",m=new Set((n||[]).map(f=>f.zekken)).size,p=(n||[]).reduce((f,I)=>I.created_at?f?new Date(I.created_at)>new Date(f.created_at)?I:f:I:f,null),x=p?new Date(p.created_at).toLocaleString("ja-JP"):"-",u=`${g} / ${h==="無制限"?"無制限":`${h}リミット`}`;i+=`ルール,"${g}"
`,i+=`リミット匹数,${h}
`,i+=`参加者数,${l.length}名
`,i+=`検量済み人数,${m}名
`,i+=`総釣果,${(n||[]).length}枚
`,i+=`最終更新,"${x}"
`,i+=`集計ルール,"${u}"
`,i+=`
`,i+=`【順位表】
`,i+=`順位,ゼッケン番号,名前,所属,リミット合計長寸,1匹最大長寸,1匹最大重量,総枚数,総重量
`,t.forEach((f,I)=>{const y=l.find($=>$.zekken===f.zekken)||{};i+=`${I+1},${f.zekken},"${y.name||"未登録"}","${y.club||""}",${f.limit_total_len||0},${f.one_max_len||0},${f.one_max_weight||0},${f.total_count||0},${f.total_weight||0}
`}),i+=`
`,i+=`【特別賞】
`,console.log("🏆 特別賞チェック - biggestCatches:",e),console.log("🏆 特別賞チェック - smallestCatches:",r),e.length>0?(i+=`大物賞（長寸上位）
`,i+=`順位,ゼッケン番号,名前,所属,長寸(cm),重量(g)
`,e.forEach((f,I)=>{const y=l.find($=>$.zekken===f.zekken)||{};i+=`${I+1}位,${f.zekken}番,"${y.name||"未登録"}","${y.club||""}",${f.length},${f.weight||0}
`}),i+=`
`,console.log(`✅ 大物賞を${e.length}件追加しました`)):console.log("⚠️ 大物賞データなし"),r.length>0?(i+=`最小寸賞（長寸下位）
`,i+=`順位,ゼッケン番号,名前,所属,長寸(cm),重量(g)
`,r.forEach((f,I)=>{const y=l.find($=>$.zekken===f.zekken)||{};i+=`${I+1}位,${f.zekken}番,"${y.name||"未登録"}","${y.club||""}",${f.length},${f.weight||0}
`}),i+=`
`,console.log(`✅ 最小寸賞を${r.length}件追加しました`)):console.log("⚠️ 最小寸賞データなし"),a.length>0?(i+=`累計枚数賞（総釣果数上位）
`,i+=`順位,ゼッケン番号,名前,所属,累計枚数,最大長寸(cm),総重量(g)
`,a.forEach((f,I)=>{const y=l.find($=>$.zekken===f.zekken)||{};i+=`${I+1}位,${f.zekken}番,"${y.name||"未登録"}","${y.club||""}",${f.total_count||0},${f.max_len||0},${f.total_weight||0}
`}),i+=`
`,console.log(`✅ 累計枚数賞を${a.length}件追加しました`)):console.log("⚠️ 累計枚数賞データなし"),i+=`
`,n&&n.length>0&&(i+=`【全釣果データ】
`,i+=`ゼッケン番号,名前,所属,長寸(cm),重量(g),登録日時
`,n.forEach(f=>{const I=l.find($=>$.zekken===f.zekken)||{},y=new Date(f.created_at).toLocaleString("ja-JP");i+=`${f.zekken},"${I.name||"未登録"}","${I.club||""}",${f.length},${f.weight||0},"${y}"
`}));const C=d.name||"tournament",E=new Date().toISOString().split("T")[0],L=`${C}_完全版_${E}.csv`,P="\uFEFF",z=new Blob([P+i],{type:"text/csv;charset=utf-8;"}),_=document.createElement("a");_.href=URL.createObjectURL(z),_.download=L,_.click(),c("✅ CSVファイルをダウンロードしました")}catch(t){console.error("❌ エクスポートエラー:",t),c("❌ エクスポートに失敗しました",!0)}};document.addEventListener("DOMContentLoaded",function(){["zekken-number-input","length-input","weight-input"].forEach(e=>{const l=document.getElementById(e);l&&l.addEventListener("input",function(n){const o=n.target.value,r=re(o);o!==r&&(n.target.value=r)})})});let Q=null;function Me(t){const e=new Uint8Array(t),l=32768;let n="";for(let o=0;o<e.length;o+=l)n+=String.fromCharCode.apply(null,e.subarray(o,o+l));return btoa(n)}async function Ae(t){if(!Q){const e=await fetch("/fonts/NotoSansJP-Regular.ttf");if(!e.ok)throw new Error("日本語フォントを読み込めませんでした");Q=Me(await e.arrayBuffer())}t.addFileToVFS("NotoSansJP-Regular.ttf",Q),t.addFont("NotoSansJP-Regular.ttf","NotoSansJP","normal"),t.setFont("NotoSansJP","normal")}function D(t,e="-"){return t==null||t===""?e:String(t)}function Ne(t,e){return t.lastAutoTable?t.lastAutoTable.finalY:e}function V(t,e,l,n,o={}){const r=o.startY||Ne(t,24)+8;t.setFont("NotoSansJP","normal"),t.setFontSize(12),t.setTextColor(40,40,40),t.text(e,14,r),t.autoTable({startY:r+4,head:[l],body:n,theme:"grid",styles:{font:"NotoSansJP",fontStyle:"normal",fontSize:o.fontSize||8,cellPadding:2,lineColor:[220,220,220],lineWidth:.1,overflow:"linebreak",valign:"middle"},headStyles:{fillColor:o.headColor||[102,126,234],textColor:[255,255,255],font:"NotoSansJP",fontStyle:"normal"},alternateRowStyles:{fillColor:[248,249,250]},margin:{left:14,right:14},columnStyles:o.columnStyles||{},pageBreak:o.pageBreak||"auto"})}window.exportPDF=async function(){try{if(w!==2){c("❌ PDF出力には管理者権限が必要です",!0);return}if(c("📄 PDF生成中..."),typeof window.jspdf>"u"){c("❌ PDFライブラリが読み込まれていません",!0);return}const{jsPDF:t}=window.jspdf,e=new t({orientation:"portrait",unit:"mm",format:"a4"});if(typeof e.autoTable!="function"){c("❌ PDF表作成ライブラリが読み込まれていません",!0);return}await Ae(e);const l=H||[],n=O,o=v||[];if(l.length===0){c("❌ まだ釣果データがありません",!0);return}const{data:r,error:a}=await k.from("catches").select("*").eq("tournament_id",b).order("created_at",{ascending:!1});if(a)throw a;const i=r||[],g={limit_total_len:"リミット合計長寸",limit_weight:"リミット合計重量",total_count:"総枚数",total_weight:"総重量"}[d.rule_type]||"リミット合計長寸",h=d.limit_count>0?`${d.limit_count}匹リミット`:"無制限",m=d.name||"釣り大会",p=new Date().toLocaleString("ja-JP"),x=i.reduce((y,$)=>y?new Date($.created_at)>new Date(y.created_at)?$:y:$,null),u=x?new Date(x.created_at).toLocaleString("ja-JP"):"-",C=new Set(i.map(y=>y.zekken)).size;e.setFont("NotoSansJP","normal"),e.setFontSize(18),e.setTextColor(40,40,40),e.text(m,14,16),e.setFontSize(9),e.setTextColor(90,90,90),e.text(`作成日時: ${p}`,14,23),V(e,"大会情報",["項目","内容"],[["参加者数",`${o.length}名`],["検量済み人数",`${C}名`],["総釣果",`${i.length}枚`],["最終更新",u],["集計ルール",`${g} / ${h}`]],{startY:30,headColor:[81,207,102],columnStyles:{0:{cellWidth:42},1:{cellWidth:136}}}),V(e,"順位表",["順位","ゼッケン","名前","所属",g,"累計枚数","最大長寸","総重量"],l.map((y,$)=>{const B=o.find(S=>S.zekken===y.zekken)||{};return[`${$+1}位`,`${y.zekken}番`,D(B.name,"未登録"),D(B.club),U(d.rule_type,y[d.rule_type]),`${y.total_count||0}枚`,`${Number(y.max_len||0).toFixed(1)}cm`,`${y.total_weight||0}g`]}),{columnStyles:{0:{cellWidth:15,halign:"center"},1:{cellWidth:20,halign:"center"},2:{cellWidth:30},3:{cellWidth:30},4:{cellWidth:28,halign:"right"},5:{cellWidth:20,halign:"right"},6:{cellWidth:20,halign:"right"},7:{cellWidth:20,halign:"right"}}});const E=[];n.forEach((y,$)=>{const B=o.find(S=>S.zekken===y.zekken)||{};E.push(["大物賞",`${$+1}位`,`${y.zekken}番`,D(B.name,"未登録"),`長寸 ${y.length}cm${y.weight?` / 重量 ${y.weight}g`:""}`])}),(await ue(3)).forEach((y,$)=>{const B=o.find(S=>S.zekken===y.zekken)||{};E.push(["最小寸賞",`${$+1}位`,`${y.zekken}番`,D(B.name,"未登録"),`長寸 ${y.length}cm${y.weight?` / 重量 ${y.weight}g`:""}`])}),de(3).forEach((y,$)=>{const B=o.find(S=>S.zekken===y.zekken)||{};E.push(["累計枚数賞",`${$+1}位`,`${y.zekken}番`,D(B.name,"未登録"),`累計 ${y.total_count}枚 / 最大長寸 ${Number(y.max_len||0).toFixed(1)}cm`])}),E.length>0&&V(e,"特別賞",["賞","順位","ゼッケン","名前","内容"],E,{headColor:[245,87,108],columnStyles:{0:{cellWidth:28},1:{cellWidth:15,halign:"center"},2:{cellWidth:20,halign:"center"},3:{cellWidth:35},4:{cellWidth:85}}}),i.length>0&&(e.addPage(),e.setFont("NotoSansJP","normal"),V(e,"全釣果データ",["No.","ゼッケン","名前","所属","長寸","重量","登録日時"],i.map((y,$)=>{const B=o.find(me=>me.zekken===y.zekken)||{},S=new Date(y.created_at).toLocaleString("ja-JP",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"});return[String($+1),`${y.zekken}番`,D(B.name,"未登録"),D(B.club),`${y.length}cm`,`${y.weight||0}g`,S]}),{startY:16,headColor:[81,207,102],fontSize:7,columnStyles:{0:{cellWidth:12,halign:"center"},1:{cellWidth:20,halign:"center"},2:{cellWidth:32},3:{cellWidth:32},4:{cellWidth:20,halign:"right"},5:{cellWidth:20,halign:"right"},6:{cellWidth:40,halign:"center"}}}));const z=e.internal.getNumberOfPages();for(let y=1;y<=z;y++)e.setPage(y),e.setFont("NotoSansJP","normal"),e.setFontSize(8),e.setTextColor(120,120,120),e.text(`${y} / ${z}`,196,287,{align:"right"});const _=d.name||"tournament",f=new Date().toISOString().split("T")[0],I=`${_}_ranking_${f}.pdf`;e.save(I),c("✅ PDFファイルをダウンロードしました")}catch(t){console.error("❌ PDF生成エラー:",t),c("❌ PDF生成に失敗しました: "+t.message,!0)}};function de(t=3){return he(H,t)}async function ue(t=3){const{data:e,error:l}=await k.from("catches").select("*").eq("tournament_id",b).order("length",{ascending:!0}).order("weight",{ascending:!0});if(l||!e||e.length===0)return[];const n=[],o=new Set;for(const r of e)if(!o.has(r.zekken)&&(n.push(r),o.add(r.zekken),n.length>=t))break;return n}window.showMyTournaments=function(){document.getElementById("top-page").style.display="none",document.getElementById("tournament-list-page").style.display="block",Re()};window.backToTop=function(){document.getElementById("tournament-list-page").style.display="none",document.getElementById("top-page").style.display="block"};async function Re(){const t=JSON.parse(localStorage.getItem("myTournaments")||"[]"),e=document.getElementById("my-tournaments-list");if(t.length===0){e.innerHTML=`
            <div style="text-align: center; padding: 40px; color: #ccc;">
                <p style="font-size: 18px; margin-bottom: 10px;">📭 まだ大会がありません</p>
                <p style="font-size: 14px;">「➕ 新規作成」から大会を作成してください</p>
            </div>
        `;return}const l=[];for(const n of t){const{data:o,error:r}=await k.from("tournaments").select("*").eq("id",n).single();if(!r&&o){const{data:a,error:i}=await k.from("players").select("zekken",{count:"exact"}).eq("tournament_id",n),{data:s,error:g}=await k.from("catches").select("id",{count:"exact"}).eq("tournament_id",n);l.push({...o,playerCount:a?a.length:0,catchCount:s?s.length:0})}}l.sort((n,o)=>new Date(o.created_at)-new Date(n.created_at)),e.innerHTML=l.map(n=>{const r=n.is_ended||!1?'<span style="background: rgba(255,107,107,0.2); color: #ff6b6b; padding: 5px 10px; border-radius: 5px; font-size: 12px;">🔴 終了</span>':'<span style="background: rgba(81,207,102,0.2); color: #51cf66; padding: 5px 10px; border-radius: 5px; font-size: 12px;">🟢 進行中</span>',a=new Date(n.created_at).toLocaleDateString("ja-JP");return`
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
        `}).join("")}window.enterTournamentById=function(t){document.getElementById("tournament-id-input").value=t,enterTournament()};window.createNewTournament=function(){document.getElementById("tournament-list-page").style.display="none",document.getElementById("top-page").style.display="block",document.getElementById("new-tournament-id").focus()};function He(t){const e=JSON.parse(localStorage.getItem("myTournaments")||"[]");e.includes(t)||(e.push(t),localStorage.setItem("myTournaments",JSON.stringify(e)))}window.applyThemePreset=function(t){const e=t.dataset.primary,l=t.dataset.secondary;document.getElementById("primary-color").value=e,document.getElementById("primary-color-text").value=e,document.getElementById("secondary-color").value=l,document.getElementById("secondary-color-text").value=l,document.documentElement.style.setProperty("--primary-color",e),document.documentElement.style.setProperty("--secondary-color",l);const n=e.replace("#",""),o=parseInt(n.substr(0,2),16),r=parseInt(n.substr(2,2),16),a=parseInt(n.substr(4,2),16),s=(o*299+r*587+a*114)/1e3>180?"#1a1a1a":"#ffffff";document.documentElement.style.setProperty("--heading-color",s),document.querySelectorAll(".theme-preset").forEach(g=>{g.style.border="2px solid transparent",g.style.transform="scale(1)"}),t.style.border="2px solid white",t.style.transform="scale(1.05)"};function Oe(){const t=JSON.parse(localStorage.getItem("customTheme")||"{}");if(t.primaryColor){document.documentElement.style.setProperty("--primary-color",t.primaryColor);const e=document.getElementById("primary-color"),l=document.getElementById("primary-color-text");e&&(e.value=t.primaryColor),l&&(l.value=t.primaryColor);const n=t.primaryColor.replace("#",""),o=parseInt(n.substr(0,2),16),r=parseInt(n.substr(2,2),16),a=parseInt(n.substr(4,2),16),s=(o*299+r*587+a*114)/1e3>180?"#1a1a1a":"#ffffff";document.documentElement.style.setProperty("--heading-color",s)}if(t.secondaryColor){document.documentElement.style.setProperty("--secondary-color",t.secondaryColor);const e=document.getElementById("secondary-color"),l=document.getElementById("secondary-color-text");e&&(e.value=t.secondaryColor),l&&(l.value=t.secondaryColor)}qe()}window.saveTheme=function(){const t=document.getElementById("primary-color").value,e=document.getElementById("secondary-color").value,l={primaryColor:t,secondaryColor:e};localStorage.setItem("customTheme",JSON.stringify(l)),document.documentElement.style.setProperty("--primary-color",t),document.documentElement.style.setProperty("--secondary-color",e);const n=t.replace("#",""),o=parseInt(n.substr(0,2),16),r=parseInt(n.substr(2,2),16),a=parseInt(n.substr(4,2),16),s=(o*299+r*587+a*114)/1e3>180?"#1a1a1a":"#ffffff";document.documentElement.style.setProperty("--heading-color",s),c("✅ テーマを保存しました")};window.resetTheme=function(){confirm("テーマをデフォルトに戻しますか？")&&(localStorage.removeItem("customTheme"),document.documentElement.style.setProperty("--primary-color","#667eea"),document.documentElement.style.setProperty("--secondary-color","#764ba2"),document.getElementById("primary-color").value="#667eea",document.getElementById("primary-color-text").value="#667eea",document.getElementById("secondary-color").value="#764ba2",document.getElementById("secondary-color-text").value="#764ba2",document.querySelectorAll(".theme-preset").forEach(t=>{t.style.border="2px solid transparent",t.style.transform="scale(1)"}),c("✅ テーマをリセットしました"))};let R=null;window.handleLogoUpload=function(t){const e=t.target.files[0];if(!e)return;if(!e.type.startsWith("image/")){c("❌ 画像ファイルを選択してください",!0);return}const l=new FileReader;l.onload=function(n){const o=new Image;o.onload=function(){let i=o.width,s=o.height;i>200&&(s=200/i*s,i=200),s>80&&(i=80/s*i,s=80);const g=document.createElement("canvas");g.width=i,g.height=s,g.getContext("2d").drawImage(o,0,0,i,s),R=g.toDataURL("image/png",.9),document.getElementById("logo-preview").style.display="block",document.getElementById("logo-preview-img").src=R,c("✅ ロゴをプレビューしました（「💾 ロゴを保存」をクリックして保存してください）")},o.src=n.target.result},l.readAsDataURL(e)};window.saveLogo=async function(){if(!R&&!localStorage.getItem("customLogo")){c("⚠️ ロゴがアップロードされていません",!0);return}if(w!==2){c("⚠️ 管理者権限が必要です",!0);return}const t=R||localStorage.getItem("customLogo");try{const{error:e}=await k.from("tournaments").update({logo:t}).eq("id",b);if(e)throw e;localStorage.setItem("customLogo",t),R=null,document.querySelectorAll(".logo").forEach(n=>{n.src=t,n.classList.add("visible")}),c("✅ ロゴを保存しました（全ユーザーに反映されます）")}catch(e){console.error("ロゴ保存エラー:",e),c("❌ ロゴの保存に失敗しました",!0)}};window.removeLogo=async function(){if(confirm("ロゴを削除しますか？（全ユーザーに反映されます）")){if(w!==2){c("⚠️ 管理者権限が必要です",!0);return}try{const{error:t}=await k.from("tournaments").update({logo:null}).eq("id",b);if(t)throw t;localStorage.removeItem("customLogo"),R=null,document.querySelectorAll(".logo").forEach(l=>{l.src="",l.classList.remove("visible")}),document.getElementById("logo-preview").style.display="none",document.getElementById("logo-upload").value="",c("✅ ロゴを削除しました")}catch(t){console.error("ロゴ削除エラー:",t),c("❌ ロゴの削除に失敗しました",!0)}}};function qe(){const t=localStorage.getItem("customLogo");if(t){document.querySelectorAll(".logo").forEach(o=>{o.src=t,o.classList.add("visible")});const l=document.getElementById("logo-preview"),n=document.getElementById("logo-preview-img");l&&n&&(l.style.display="block",n.src=t)}}document.addEventListener("DOMContentLoaded",function(){const t=document.getElementById("primary-color"),e=document.getElementById("primary-color-text"),l=document.getElementById("secondary-color"),n=document.getElementById("secondary-color-text");t&&e&&(t.addEventListener("input",function(){e.value=this.value}),e.addEventListener("input",function(){t.value=this.value})),l&&n&&(l.addEventListener("input",function(){n.value=this.value}),n.addEventListener("input",function(){l.value=this.value})),Oe()});const je=window.createTournament;window.createTournament=async function(){const t=await je();if(t!==!1){const e=document.getElementById("new-tournament-id").value.trim();He(e)}return t};window.toggleRankingVisibility=async function(){if(w!==2){c("管理者権限が必要です",!0),document.getElementById("hide-ranking").checked=!1;return}const t=document.getElementById("hide-ranking").checked;console.log("🔒 順位非表示設定を更新:",t);const{data:e,error:l}=await k.from("tournaments").update({hide_ranking:t}).eq("id",b).select();if(l){console.error("❌ 順位非表示設定の保存エラー:",l),c("❌ 設定の保存に失敗しました",!0);return}d.hide_ranking=t,console.log("✅ CONFIG更新:",d);const n=document.getElementById("ranking-hidden-notice");n&&(n.style.display=t?"block":"none"),t?(c("🔒 順位表を非表示にしました（参加者から見えません）"),console.log("🔒 順位非表示に設定")):(c("🔓 順位表を表示に戻しました"),console.log("🔓 順位表示に設定")),await T()};console.log("✅ 順位表示制御機能を読み込みました");window.testSupabaseConnection=async function(){console.log("🔌 Supabase接続テスト開始..."),console.log("URL:",ee);try{const{data:t,error:e}=await k.from("tournaments").select("count").limit(1);return e?(console.error("❌ 接続エラー:",e),alert(`Supabase接続失敗

エラー: ${e.message}
コード: ${e.code}

Supabaseダッシュボードで以下を確認:
1. プロジェクトが一時停止していないか
2. RLSポリシーが設定されているか
3. API Keyが正しいか`),!1):(console.log("✅ Supabase接続成功"),alert(`✅ Supabase接続成功！

データベースに正常に接続できました。`),!0)}catch(t){return console.error("❌ ネットワークエラー:",t),alert(`ネットワークエラー

${t.message}

以下を確認してください:
1. インターネット接続
2. Supabaseプロジェクトの状態
3. ファイアウォール設定`),!1}};console.log("✅ Supabase接続テスト機能を読み込みました");console.log("💡 ヒント: testSupabaseConnection() を実行して接続をテストできます");window.showPlayerDetail=async function(t){console.log("📊 選手詳細表示:",t);const e=v.find(r=>r.zekken===t);if(!e){c("❌ 選手が見つかりません",!0);return}const{data:l,error:n}=await k.from("catches").select("*").eq("tournament_id",b).eq("zekken",t).order("created_at",{ascending:!1});if(n){console.error("❌ 釣果取得エラー:",n),c("❌ 釣果データの取得に失敗しました",!0);return}const o=We(l);Je(e,l,o)};function We(t){if(!t||t.length===0)return{totalCount:0,totalWeight:0,totalLength:0,maxLength:0,maxWeight:0,secondMaxLength:0,cumulativeCount:0};const e=t.map(i=>i.length),l=t.map(i=>i.weight||0),n=[...e].sort((i,s)=>s-i),o=[...l].sort((i,s)=>s-i),r=e.reduce((i,s)=>i+s,0),a=l.reduce((i,s)=>i+s,0);return{totalCount:t.length,totalWeight:Math.round(a),totalLength:r.toFixed(1),maxLength:n[0]?n[0].toFixed(1):"0.0",maxWeight:Math.round(o[0]||0),secondMaxLength:n[1]?n[1].toFixed(1):"0.0",cumulativeCount:t.length}}function Je(t,e,l){const n=ae(),o=n?"#1a1a1a":"white",r=n?"rgba(0, 0, 0, 0.1)":"rgba(255, 255, 255, 0.2)",a=n?"rgba(0, 0, 0, 0.2)":"rgba(255, 255, 255, 0.3)",i=n?"#333":"white",s=`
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
                            ${t.zekken}番: ${t.name}
                        </h2>
                        ${t.club?`<div style="margin-top: 5px; font-size: 16px; opacity: 0.9; color: ${o};">${t.club}</div>`:""}
                        ${t.reading?`<div style="margin-top: 3px; font-size: 14px; opacity: 0.7; color: ${o};">(${t.reading})</div>`:""}
                    </div>
                    <button onclick="closePlayerDetail()" style="
                        background: ${r};
                        border: 2px solid ${i};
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
                        <div style="font-size: 28px; font-weight: bold; color: ${o};">${l.cumulativeCount}枚</div>
                    </div>
                    <div style="background: ${n?"rgba(0,0,0,0.08)":"rgba(255,255,255,0.15)"}; padding: 15px; border-radius: 12px; border: 2px solid ${n?"rgba(0,0,0,0.2)":"rgba(255,255,255,0.3)"};">
                        <div style="font-size: 14px; opacity: 0.8; color: ${o};">総重量</div>
                        <div style="font-size: 28px; font-weight: bold; color: ${o};">${l.totalWeight}g</div>
                    </div>
                    <div style="background: ${n?"rgba(0,0,0,0.08)":"rgba(255,255,255,0.15)"}; padding: 15px; border-radius: 12px; border: 2px solid ${n?"rgba(0,0,0,0.2)":"rgba(255,255,255,0.3)"};">
                        <div style="font-size: 14px; opacity: 0.8; color: ${o};">最大長寸</div>
                        <div style="font-size: 28px; font-weight: bold; color: ${n?"#D4AF37":"#FFD700"};">${l.maxLength}cm</div>
                    </div>
                    <div style="background: ${n?"rgba(0,0,0,0.08)":"rgba(255,255,255,0.15)"}; padding: 15px; border-radius: 12px; border: 2px solid ${n?"rgba(0,0,0,0.2)":"rgba(255,255,255,0.3)"};">
                        <div style="font-size: 14px; opacity: 0.8; color: ${o};">最大重量</div>
                        <div style="font-size: 28px; font-weight: bold; color: ${n?"#D4AF37":"#FFD700"};">${l.maxWeight}g</div>
                    </div>
                    <div style="background: ${n?"rgba(0,0,0,0.08)":"rgba(255,255,255,0.15)"}; padding: 15px; border-radius: 12px; border: 2px solid ${n?"rgba(0,0,0,0.2)":"rgba(255,255,255,0.3)"};">
                        <div style="font-size: 14px; opacity: 0.8; color: ${o};">2番目長寸</div>
                        <div style="font-size: 24px; font-weight: bold; color: ${n?"#2E7D32":"#4CAF50"};">${l.secondMaxLength}cm</div>
                    </div>
                    <div style="background: ${n?"rgba(0,0,0,0.08)":"rgba(255,255,255,0.15)"}; padding: 15px; border-radius: 12px; border: 2px solid ${n?"rgba(0,0,0,0.2)":"rgba(255,255,255,0.3)"};">
                        <div style="font-size: 14px; opacity: 0.8; color: ${o};">累計獲得枚数</div>
                        <div style="font-size: 24px; font-weight: bold; color: ${n?"#2E7D32":"#4CAF50"};">${l.cumulativeCount}枚</div>
                    </div>
                </div>
                
                <!-- 全釣果リスト -->
                <div style="margin-bottom: 20px;">
                    <h3 style="color: ${o}; margin-bottom: 15px; font-size: 20px; border-bottom: 2px solid ${n?"rgba(0,0,0,0.2)":"rgba(255,255,255,0.3)"}; padding-bottom: 10px;">
                        📋 全釣果記録 (${e.length}件)
                    </h3>
                    <div style="max-height: 300px; overflow-y: auto;">
                        ${e.length===0?`<div style="text-align: center; padding: 20px; color: ${o}; opacity: 0.7;">まだ釣果がありません</div>`:e.map((g,h)=>{const m=e.length-h;return`
                                <div style="
                                    background: ${n?"rgba(0, 0, 0, 0.05)":"rgba(255, 255, 255, 0.1)"};
                                    padding: 15px;
                                    border-radius: 10px;
                                    margin-bottom: 10px;
                                    border-left: 4px solid ${h===0?n?"#D4AF37":"#FFD700":n?"rgba(0,0,0,0.2)":"rgba(255,255,255,0.3)"};
                                ">
                                    <div style="display: flex; justify-content: space-between; align-items: center;">
                                        <div>
                                            <div style="font-size: 18px; font-weight: bold; color: ${o};">
                                                ${m}匹目
                                                ${h===0?`<span style="color: ${n?"#D4AF37":"#FFD700"};">🏆 最新</span>`:""}
                                            </div>
                                            <div style="font-size: 14px; opacity: 0.7; color: ${o}; margin-top: 3px;">
                                                ${new Date(g.created_at).toLocaleString("ja-JP",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}
                                            </div>
                                        </div>
                                        <div style="text-align: right;">
                                            <div style="font-size: 24px; font-weight: bold; color: ${n?"#2E7D32":"#4CAF50"};">
                                                ${g.length.toFixed(1)}cm
                                            </div>
                                            ${g.weight>0?`
                                                <div style="font-size: 16px; color: ${o}; opacity: 0.9;">
                                                    ${Math.round(g.weight)}g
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
                    border: 2px solid ${i};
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
    `;document.body.insertAdjacentHTML("beforeend",s)}window.closePlayerDetail=function(t){if(t&&t.target.id!=="player-detail-modal")return;const e=document.getElementById("player-detail-modal");e&&(e.style.animation="fadeOut 0.3s ease",setTimeout(()=>e.remove(),300))};const ge=document.createElement("style");ge.textContent=`
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;document.head.appendChild(ge);console.log("✅ 選手詳細表示機能を読み込みました");

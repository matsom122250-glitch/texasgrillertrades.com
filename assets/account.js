(function(){var API='https://texasgriller.app.n8n.cloud/webhook/tgt-api';var q=new URLSearchParams(location.search);var t=q.get('t');
try{if(t)localStorage.setItem('tgt_t',t);else t=localStorage.getItem('tgt_t');}catch(e){}
var root=document.getElementById('acct');if(!root)return;
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function call(p){p.t=t;return fetch(API,{method:'POST',body:new URLSearchParams(p)}).then(function(r){return r.json()})}
if(!t){root.innerHTML='<p>Open this page from the <b>Manage subscription</b> link in your signup confirmation or in any brief. New here? <a href="/subscribe/">Sign up for the free daily brief</a>.</p>';return;}
function list(title,kind,arr){arr=arr||[];var h='<h3>'+title+'</h3>';if(!arr.length)return h+'<p class="muted">None yet.</p>';
return h+'<ul class="watch-list">'+arr.map(function(v){return '<li>'+esc(v)+' <button class="link" data-act="watch_remove" data-kind="'+kind+'" data-value="'+esc(v)+'">Remove</button></li>'}).join('')+'</ul>';}
function render(d){if(!d||!d.ok){root.innerHTML='<p class="err">'+esc((d&&d.message)||'We could not find that account link.')+'</p><p><a href="/subscribe/">Sign up for the free daily brief</a></p>';return;}
var a=d.account,h='';
if(q.get('welcome'))h+='<p class="ok">You\u2019re signed up for the free daily brief. Bookmark this page: it is how you manage your subscription.</p>';
if(q.get('done')==='confirm')h+='<p class="ok">Thanks, your email address is confirmed.</p>';
if(q.get('done')==='unsubscribe')h+='<p class="ok">You have been unsubscribed. You will not get any more emails.</p>';
if(d.message&&!q.get('welcome'))h+='<p class="ok">'+esc(d.message)+'</p>';
h+='<h2>Daily brief</h2><p><b>'+esc(a.email)+'</b><br>Status: '+(a.status==='active'?'<span class="b buy">subscribed</span>':'<span class="b sell">unsubscribed</span>')+'<br>Plan: '+(a.plan==='paid'?'Paid alerts':'Free')+'</p>';
h+=a.status==='active'?'<p><button data-act="unsubscribe">Unsubscribe from all emails</button></p>':'<p><button data-act="resubscribe">Resubscribe to the daily brief</button></p>';
h+='<h2>Paid alerts <span class="b">coming soon</span></h2><p>Watch members of Congress and tickers, and get an email when a watched member or ticker files, or when an insider cluster buy appears. Checkout is not open yet and nobody is charged. Watches you add here are saved and will start alerting when paid alerts launch.</p>';
h+=list('Members you watch','member',a.watch_members)+'<form id="addm" class="watch-form"><input name="value" list="tgt-members" placeholder="Member of Congress" maxlength="80" required aria-label="Member of Congress"><button>Watch member</button></form>';
h+=list('Tickers you watch','ticker',a.watch_tickers)+'<form id="addt" class="watch-form"><input name="value" placeholder="Ticker, e.g. NVDA" maxlength="8" required aria-label="Ticker"><button>Watch ticker</button></form>';
h+='<p class="fine">Alerts report public filings. They are not recommendations to buy or sell any security. Not investment advice.</p>';
root.innerHTML=h;bind();}
function fail(){root.insertAdjacentHTML('afterbegin','<p class="err">Could not reach the account service. Please try again.</p>')}
function bind(){root.querySelectorAll('button[data-act]').forEach(function(b){b.onclick=function(){b.disabled=true;call({action:b.getAttribute('data-act'),kind:b.getAttribute('data-kind')||'',value:b.getAttribute('data-value')||''}).then(render).catch(fail)}});
[['addm','member'],['addt','ticker']].forEach(function(p){var f=document.getElementById(p[0]);if(f)f.onsubmit=function(e){e.preventDefault();call({action:'watch_add',kind:p[1],value:f.elements['value'].value.trim()}).then(render).catch(fail)}});}
call({action:'get'}).then(render).catch(function(){root.innerHTML='<p class="err">Could not reach the account service. Please try again later.</p>'});})();

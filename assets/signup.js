(function(){var API='https://texasgriller.app.n8n.cloud/webhook/tgt-api';
document.querySelectorAll('form.signup-form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
var box=f.parentNode,msg=box.querySelector('.signup-msg'),b=f.querySelector('button'),email=f.elements.email.value.trim();if(!email)return;
b.disabled=true;msg.className='signup-msg';msg.textContent='Signing you up\u2026';
var body=new URLSearchParams({action:'subscribe',email:email,website:f.elements.website?f.elements.website.value:'',source:location.pathname});
fetch(API,{method:'POST',body:body}).then(function(r){return r.json()}).then(function(d){b.disabled=false;
if(d&&d.ok&&d.token){try{localStorage.setItem('tgt_t',d.token)}catch(x){}location.href='/account/?t='+encodeURIComponent(d.token)+'&welcome=1';return;}
msg.className='signup-msg '+(d&&d.ok?'ok':'err');msg.textContent=(d&&d.message)||'Something went wrong. Please try again.';})
.catch(function(){b.disabled=false;msg.className='signup-msg err';msg.textContent='Could not reach the signup service. Please try again later.';});});});})();

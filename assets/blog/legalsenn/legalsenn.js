/* Token-length switch on /blog/legalsenn/. Without JS the 512-token view and both tables stay readable. */
(()=>{
const box=document.querySelector('.ls-switch');
if(!box)return;
const data={256:['3.43%',254,'0.5730','0.5763'],512:['6.90%',510,'0.6192','0.6025']};
box.hidden=false;
box.querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>{
const [pct,tokens,base,model]=data[btn.dataset.length];
box.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));
document.querySelector('#ls-percent').textContent=pct;
document.querySelector('#ls-fill').style.width=pct;
document.querySelector('#ls-caption').textContent=tokens+' document tokens fit after reserving two positions. Legal-BERT scored '+base+' and LegalSENN scored '+model+'.';
}))
})();

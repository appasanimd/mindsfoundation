const $=i=>document.getElementById(i);
$('menuBtn').onclick=()=>{const o=$('drawer').classList.toggle('open');$('menuBtn').setAttribute('aria-expanded',o)};
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>document.querySelectorAll('.tab').forEach(x=>{x.setAttribute('aria-pressed',x===b);$('pane-'+x.dataset.pane).hidden=x!==b}));
const plg=document.querySelector('.plg-donate');
if(plg)new MutationObserver(()=>{$('pledgeFallback').hidden=!!plg.querySelector('iframe,form,button')}).observe(plg,{childList:true,subtree:true});

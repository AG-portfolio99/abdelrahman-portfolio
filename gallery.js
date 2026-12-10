const cards=[...document.querySelectorAll('.sample')];
const viewer=document.querySelector('#viewer');
const filters=[...document.querySelectorAll('[data-filter]')];
const more=document.querySelector('#load-more');
const status=document.querySelector('#gallery-status');
let activeBrand='All work',extraVisible=0,trigger;
function renderGallery(){
 const matching=cards.filter(card=>activeBrand==='All work'||card.dataset.brand===activeBrand);
 const highlights=matching.filter(card=>card.dataset.highlight==='true');
 const remaining=matching.filter(card=>card.dataset.highlight!=='true');
 const visible=new Set([...highlights,...remaining.slice(0,extraVisible)]);
 cards.forEach(card=>card.hidden=!visible.has(card));
 filters.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.filter===activeBrand)));
 status.textContent=`Showing ${visible.size} of ${matching.length} samples`;
 more.hidden=visible.size>=matching.length;
}
filters.forEach(button=>button.addEventListener('click',()=>{activeBrand=button.dataset.filter;extraVisible=0;renderGallery()}));
more.addEventListener('click',()=>{extraVisible+=12;renderGallery()});
cards.forEach(card=>card.addEventListener('click',()=>{
 trigger=card;
 document.querySelector('#viewer-image').src=card.dataset.src;
 document.querySelector('#viewer-image').alt=card.dataset.title+' for '+card.dataset.brand;
 document.querySelector('#viewer-caption').textContent=card.dataset.brand+' / '+card.dataset.title;
 viewer.showModal();
}));
document.querySelector('#close-viewer').addEventListener('click',()=>viewer.close());
viewer.addEventListener('click',event=>{if(event.target===viewer)viewer.close()});
viewer.addEventListener('close',()=>trigger?.focus());
renderGallery();

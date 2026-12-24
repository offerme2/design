'use strict';
// GTM dataLayer events for OOH site. No personal or form data is sent.
(()=>{
 window.dataLayer=window.dataLayer||[];
 const push=(event,params)=>{try{window.dataLayer.push(Object.assign({event},params||{}));if(typeof window.gtag==='function')window.gtag('event',event,params||{});}catch(e){}};
 document.addEventListener('change',e=>{
  const t=e.target;
  if(t.matches&&t.matches('input[data-inquiry]'))push(t.checked?'ooh_add_inquiry':'ooh_remove_inquiry',{ooh_id:t.dataset.inquiry});
  else if(t.id==='language')push('ooh_language',{ooh_lang:t.value});
 },true);
 document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('button');if(!b)return;
  if(b.id==='inquiryToggle')push('ooh_open_inquiry');
  else if(b.dataset.export)push('ooh_export_inquiry',{ooh_format:b.dataset.export});
  else if(b.dataset.removeInquiry)push('ooh_remove_inquiry',{ooh_id:b.dataset.removeInquiry});
  else if(b.matches('.primary[data-id]'))push('ooh_view_detail',{ooh_id:b.dataset.id});
 },true);
})();

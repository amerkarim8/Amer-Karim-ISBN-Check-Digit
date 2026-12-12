(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.ISBN=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function analyse(input){
  const n=String(input).trim().replace(/[\s-]/g,'').replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)<1776?1632:1776)));
  if(!/^\d{12,13}$/.test(n)) throw new Error('أدخل 12 رقمًا لحساب رقم التحقق، أو 13 رقمًا لفحصه. يمكن استخدام المسافات والشرطات.');
  if(!/^(978|979)/.test(n)) throw new Error('يجب أن يبدأ رقم ISBN-13 بالبادئة 978 أو 979.');
  const rows=Array.from(n.slice(0,12),(digit,i)=>{const weight=i%2?3:1;return {digit:Number(digit),weight,product:Number(digit)*weight};});
  const sum=rows.reduce((s,r)=>s+r.product,0),remainder=sum%10,check=(10-remainder)%10;
  const given=n.length===13?Number(n[12]):null;
  return {rows,sum,remainder,check,given,match:given===null?null:given===check,completed:n.slice(0,12)+check};
}
return {analyse};
}));

(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.Parity=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function build(raw){const s=String(raw).trim().replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)<1776?1632:1776)));if(!/^\d{1,2}$/.test(s)||+s<1||+s>64)throw Error('أدخل عدد الصفوف من 1 إلى 64.');const rows=[];let odd=0;for(let n=0;n<+s;n++){const row=[];for(let k=0;k<=n;k++){const val=n===0?1:((rows[n-1][k-1]||0)+(rows[n-1][k]||0))%2;row.push(val);odd+=val;}rows.push(row);}return {rows,odd,even:rows.length*(rows.length+1)/2-odd};}
return {build};
}));

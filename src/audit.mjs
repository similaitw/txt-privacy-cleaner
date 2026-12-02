export function audit(outputs,hits=[]){
 const bad=new Set();
 const rules=[
 /[A-Za-z][1289]\d{8}/g,
 /(?:\+886[- ]?9|09)\d{2}[- ]?\d{3}[- ]?\d{3}/g,
 /(?<!\d)0[2-8]\d?[- ]?\d{3,4}[- ]?\d{4}(?!\d)/g,
 /[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g,
 /[\p{Script=Han}]{2,3}[縣市][\p{Script=Han}]{1,6}[鄉鎮市區][\p{Script=Han}]{1,12}(?:路|街|大道)[^，。\r\n]{0,20}\d+號/gu,
 /^\[LINE\][ \t]+(?!\[群組_\d+\])(.+?)的聊天記錄/gm,
 /^\d{1,2}:\d{2}\t(?!\[人物_\d+\]\t)([^\t\r\n]+)\t/gm
 ];
 for(const t of outputs){for(const h of hits)if(h.state==='mask'&&t.includes(h.v))bad.add(h.v);
 for(const re of rules)for(const m of t.matchAll(re))bad.add(m[0]);}
 return [...bad];
}

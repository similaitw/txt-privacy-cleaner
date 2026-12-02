function scan(t){
 const hits=new Map();const add=(v,k,alias="")=>{if(v&&!hits.has(v))hits.set(v,{v,k,alias})};
 const rules=[
 ["身分證",/(?<![A-Za-z0-9])[A-Za-z][1289]\d{8}(?![A-Za-z0-9])/g],
 ["電話",/(?<!\d)(?:09\d{2}[- ]?\d{3}[- ]?\d{3}|(?:\+886|886)[- ]?9\d{2}[- ]?\d{3}[- ]?\d{3}|0[2-8][- ]?\d{7,8}|0[2-8]\d?[- ]\d{3,4}[- ]?\d{4})(?!\d)/g],
 ["電子郵件",/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g],
 ["地址",/(?:臺北市|台北市|新北市|桃園市|臺中市|台中市|臺南市|台南市|高雄市|基隆市|新竹市|嘉義市|宜蘭縣|新竹縣|苗栗縣|彰化縣|南投縣|雲林縣|嘉義縣|屏東縣|花蓮縣|臺東縣|台東縣|澎湖縣|金門縣|連江縣)[\p{Script=Han}]{1,5}[鄉鎮市區][\p{Script=Han}]{1,10}(?:大道|路|街)(?:[一二三四五六七八九十\d]+段)?(?:\d+巷)?(?:\d+弄)?\d+號(?:之\d+)?(?:\d+樓)?/gu]
 ];for(const [k,re] of rules)for(const m of t.matchAll(re))add(m[0],k);
 for(const m of t.matchAll(/^\[LINE\]\s*(.+?)的聊天記錄\s*$/gm))add(m[1],"群組");
 for(const m of t.matchAll(/^\d{1,2}:\d{2}\t([^\t\r\n]+)\t/gm))add(m[1],"人物");
 const surname="王李張陳林黃吳劉蔡楊許鄭謝洪郭邱曾廖賴徐周葉蘇莊呂江何蕭羅高潘簡朱鍾游彭詹胡施沈余趙梁柯翁魏孫戴方宋鄧杜傅侯曹薛丁卓馬";
 const re=new RegExp("(?:學生家長|家長|承辦人|聯絡人|申訴人|被申訴人)(?:姓名)?[是為：: ]*("+ "["+surname+"][\\p{Script=Han}]{1,2}?)(?=昨天|今天|明天|打電話|表示|說|[，。！？、\\s]|$)","gu");
 for(const m of t.matchAll(re))add(m[1],"人物");
 for(const m of t.matchAll(/(?:我是|任職於|就讀於|服務於|學校名稱[：:])([\p{Script=Han}]{2,10}?(?:國民中學|國中|國民小學|國小|高中|高職|大學|幼兒園))/gu))add(m[1],"學校");
 for(const h of [...hits.values()])if(h.k==="人物"&&h.v.length===3&&new RegExp("^["+surname+"]\\p{Script=Han}{2}$","u").test(h.v)){const v=h.v.slice(1)+"老師";if(t.includes(v))add(v,"人物",h.v)}
 return [...hits.values()];
}
function redact(t,hits){
 const map=new Map(),counts={};const replacements=new Map();
 for(const h of hits){const key=h.k+":"+(h.alias||h.v);if(!map.has(key)){counts[h.k]=(counts[h.k]||0)+1;map.set(key,"["+h.k+"_"+String(counts[h.k]).padStart(3,"0")+"]")}replacements.set(h.v,map.get(key)+(h.alias&&h.v.endsWith("老師")?"老師":""))}
 const keys=[...replacements.keys()].sort((a,b)=>b.length-a.length);if(!keys.length)return t;
 return t.replace(new RegExp(keys.map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"g"),m=>replacements.get(m));
}
export {scan,redact};

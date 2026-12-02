import assert from 'node:assert/strict';
import {scan,redact} from '../src/engine.mjs';
const fixture="[LINE] 羅中法務測試群的聊天記錄\n09:12\t王小明\t我是羅東國中的教師。\n09:13\t陳怡君\t小明老師你好，請問通知。\n承辦人是張雅婷，電話是0912-345-678。\n地址是宜蘭縣羅東鎮中正路100號。\n學生家長李佩珊昨天打電話給我，電話是02-2345-6789。\n測試地址：宜蘭縣羅東鎮中正路100號\n測試身分證：A123456780\n信箱：wang.test@example.com\n";
const out=redact(fixture,scan(fixture));
for(const value of ["羅中法務測試群","0912-345-678","02-2345-6789","A123456780","wang.test@example.com","李佩珊"]) assert.ok(!out.includes(value),value);
for(const value of ["我是[學校_001]的教師","[人物_001]老師你好","學生家長[人物_004]昨天","地址是[地址_001]","測試地址：[地址_001]","請問通知"]) assert.ok(out.includes(value),value);
console.log('12 regression assertions passed');

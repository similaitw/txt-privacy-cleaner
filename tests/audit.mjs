import assert from 'node:assert/strict';
import {audit} from '../src/audit.mjs';
for(const t of ["0912-345-678","02-2345-6789","+886 912 345 678","A123456780","wang.test@example.com","宜蘭縣羅東鎮中正路100號","[LINE] 測試群的聊天記錄","09:12\t王小明\t你好"]) assert.ok(audit([t]).length,t);
assert.deepEqual(audit(['[LINE] [群組_001]的聊天記錄\n09:12\t[人物_001]\t你好']),[]);
assert.ok(audit(['李佩珊'],[{v:'李佩珊',state:'mask'}]).length);
console.log('Audit tests passed');

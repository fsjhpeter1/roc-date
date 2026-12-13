import test from 'node:test'; import assert from 'node:assert/strict';
import {rocToGregorian,gregorianToRoc,parseRocDate} from '../src/index.js';
test('ROC 113 new year',()=>{const r=rocToGregorian(113,1,1);assert.equal(r.iso,'2024-01-01');assert.equal(r.weekday,'星期一');});
test('Gregorian to ROC',()=>{const r=gregorianToRoc(2024,2,29);assert.equal(r.rocYear,113);assert.equal(r.text,'民國113年2月29日');});
test('leap day validation',()=>{assert.throws(()=>rocToGregorian(112,2,29),RangeError);assert.equal(rocToGregorian(113,2,29).iso,'2024-02-29');});
test('parse text forms',()=>{assert.equal(parseRocDate('民國113年1月1日').iso,'2024-01-01');assert.equal(parseRocDate('113/01/01').iso,'2024-01-01');assert.throws(()=>parseRocDate('hello'),RangeError);});
test('before ROC rejected',()=>assert.throws(()=>gregorianToRoc(1911,12,31),RangeError));

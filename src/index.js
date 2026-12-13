const WEEKDAYS=['星期日','星期一','星期二','星期三','星期四','星期五','星期六'];
function isRealDate(y,m,d){
  if(![y,m,d].every(Number.isInteger)||m<1||m>12||d<1||d>31) return false;
  const dt=new Date(Date.UTC(y,m-1,d));
  return dt.getUTCFullYear()===y&&dt.getUTCMonth()===m-1&&dt.getUTCDate()===d;
}
const pad=n=>String(n).padStart(2,'0');
export function rocToGregorian(rocYear,month,day){
  if(!Number.isInteger(rocYear)||rocYear<1) throw new RangeError('ROC year must be a positive integer');
  const year=rocYear+1911;
  if(!isRealDate(year,month,day)) throw new RangeError('not a real calendar date');
  return {year,month,day,iso:`${year}-${pad(month)}-${pad(day)}`,weekday:WEEKDAYS[new Date(Date.UTC(year,month-1,day)).getUTCDay()]};
}
export function gregorianToRoc(year,month,day){
  if(!isRealDate(year,month,day)) throw new RangeError('not a real calendar date');
  const rocYear=year-1911;
  if(rocYear<1) throw new RangeError('date is before ROC year 1 (1912)');
  return {rocYear,month,day,text:`民國${rocYear}年${month}月${day}日`,weekday:WEEKDAYS[new Date(Date.UTC(year,month-1,day)).getUTCDay()]};
}
export function parseRocDate(text){
  const m=String(text).trim().match(/^(?:民國)?(\d{1,3})[年\/-](\d{1,2})[月\/-](\d{1,2})日?$/);
  if(!m) throw new RangeError('expected e.g. 113/01/01 or 民國113年1月1日');
  return rocToGregorian(Number(m[1]),Number(m[2]),Number(m[3]));
}

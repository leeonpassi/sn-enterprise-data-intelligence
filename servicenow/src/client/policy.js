const policy='intel-v1';
const fields={"source":["Source",["CRM","Billing"]],"account":["Account",["North","South"]],"contract":["Contract",["C1","C2"]],"tier":["Tier",["Premium","Standard","Expired"]],"age":["Age (h)",720]};
function evaluate(input){
 if(!input || !Array.isArray(input.rows)||Object.keys(input).length!==1) throw Error('batch');
 const rows=input.rows, keys=Object.keys(fields);
 if(!rows.length||rows.length>fields[keys[0]][1].length)throw Error('size');
 const ids=[];
 rows.forEach(r=>{
   if(!r||typeof r!=='object'||Object.keys(r).length!==keys.length)throw Error('row');
   keys.forEach(k=>{
     const limit=fields[k][1],v=r[k];
     if(Array.isArray(limit)?limit.indexOf(v)<0:!(typeof v==='number'&&v>=0&&v<=limit&&Math.floor(v)===v))throw Error('field');
   });
   if(ids.indexOf(r[keys[0]])!==-1)throw Error('duplicate');
   ids.push(r[keys[0]]);
 });
 const checks=[{id:'pair',passed:rows.length===2},
{id:'join',passed:rows.length===2&&rows[0].contract===rows[1].contract&&rows[0].account===rows[1].account},
{id:'fresh',passed:rows.every(r=>r.age<=24)},
{id:'tier',passed:rows.every(r=>r.tier==="Premium")}];
 const score=summarize(checks);
 const eligible=score.passed===score.total;
 return {decision:eligible?'MATCH':'HOLD',eligible,evidence:{checks,score}};
}

function summarize(checks){
 const failedIds=checks.filter(r=>!r.passed).map(r=>r.id);
 const total=checks.length,passed=total-failedIds.length;
 return {total,passed,failedIds,percent:Math.round(passed/total*100)};
}
export {policy,fields,evaluate};

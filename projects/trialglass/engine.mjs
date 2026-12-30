export const levels=['q025','q10','q25','q50','q75','q90','q975']
export function parse(text){
  const rows=text.trim().split(/\r?\n/).map(row=>row.split(',').map(n=>n.trim()?Number(n):NaN))
  if(rows.some(r=>r.length!==2||r.some(x=>!Number.isFinite(x)||Math.abs(x)>100)||r[1]<=0||r[1]<1e-6))throw Error('Use two numbers per line, between −100 and 100. Standard errors must be positive and at least 0.000001.')
  return rows
}
export function forecast(studies,tau,noise){
  if(!(tau>=0&&noise>0&&Number.isFinite(noise+tau)))throw Error('Invalid noise')
  let precision=1/9,total=0
  for(const [estimate,se] of studies){
    const w=1/(se*se+tau*tau)
    total+=w*estimate
    precision+=w
  }
  const mu=total/precision,sigma=Math.sqrt(1/precision+tau*tau+noise*noise)
  return {mu,sigma,values:[-1.959964,-1.281552,-.67449,0,.67449,1.281552,1.959964].map(z=>mu+sigma*z)}
}

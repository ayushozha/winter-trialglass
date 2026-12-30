import * as model from './engine.mjs'
const $=q=>document.querySelector(q)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function download(data){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
  a.download='trialglass.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
let table=false,state
function update(){
  const noise=Number($('#noise').value),tau=Number($('#tau').value)
  $('#tv').textContent=tau.toFixed(1)
  $('#nv').textContent=noise.toFixed(1)
  $('#view').textContent=table?'Show curve':'See quantiles'
  const out=$('#plot')
  try{
    state={noise,tau,studies:model.parse($('#studies').value)}
  }catch(e){$('#download').disabled=true;out.textContent=e.message;return}
  $('#download').disabled=false
  const {mu,sigma,values}=model.forecast(state.studies,tau,noise)
  const span=Math.max(8,Math.abs(mu)+sigma*3)
  const center=300+mu*260/span
  const curve=Array.from({length:301},(_,i)=>[2*i,212-185*Math.exp(-.5*((2*i-center)*span/260/sigma)**2)].join(',')).join(' ')
  const row=(a,b)=>'<div class="split row"><span>'+a+'</span><b>'+b+'</b></div>'
  out.innerHTML=table?'<p style="margin:28px 0">Forecast in percentage points</p>'+values.map((v,i)=>row(model.levels[i],v.toFixed(3))).join(''):
    '<div class="big">'+mu.toFixed(2)+' pp</div>Median estimate · '+state.studies.length+' studies'+
    '<svg viewBox="0 0 600 260" aria-label="Normal predictive density"><polygon points="0,212 '+curve+' 600,212" fill="#24595a"/><polyline points="'+curve+'" stroke="#b6f8c2" stroke-width="3" fill="none"/><path d="M300 10V212 M0 212H600" stroke="#96afa9" stroke-dasharray="5 4"/><path d="M'+center+' 27V212" stroke="#ffcf67" stroke-width="3"/>'+[-1,0,1].map(x=>'<text y="242" fill="white" text-anchor="middle" font-size="20" x="'+(300+260*x)+'">'+(x*span).toFixed(1)+'</text>').join('')+'</svg>'+
    row('95% interval',values[0].toFixed(2)+' to '+values[6].toFixed(2))
}
document.querySelectorAll('textarea,input').forEach(x=>x.oninput=update)
$('#view').onclick=()=>{table=!table;update()}
$('#reset').onclick=()=>{document.querySelectorAll('textarea,input').forEach(x=>x.value=x.defaultValue);table=false;update()}
$('#download').onclick=()=>download(state)
update()

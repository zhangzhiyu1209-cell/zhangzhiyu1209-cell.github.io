const blue='#2469a0', red='#cc543b', green='#147565', palette=[blue,red,green]
const months=DEMO.months.map(m=>m+'M')
const family=getComputedStyle(document.body).fontFamily
const axis={gridcolor:'#e0e8e3',zeroline:false,automargin:true,fixedrange:true}
function chart(id,data,x={},y={},opts={}){
 const node=$('#'+id)
 Plotly.react(node,data,{
  paper_bgcolor:'rgba(0,0,0,0)',plot_bgcolor:'rgba(0,0,0,0)',font:{family,size:14,color:'#2d5149'},
  hoverlabel:{font:{family,size:15}},margin:{t:15,r:18,l:55,b:48},xaxis:{...axis,...x},yaxis:{...axis,...y},
  legend:{orientation:'h',y:-.22,x:.5,xanchor:'center',font:{family,size:13}},...opts
 },{responsive:true,displayModeBar:false,displaylogo:false})
}
const title=text=>({text,font:{family,size:15}})
function explore(){
 const m=+$('#marker').value, k=+$('#month').value
 const g=['IH','Non-IH']
 chart('line',DEMO.groups.map(({n,stats},j)=>({
   type:'scatter',x:months,y:stats[2].map(v=>v[m]),customdata:n.map(v=>v[m]),name:g[j],line:{color:palette[j],width:3},marker:{size:8},
   hovertemplate:'%{x} · %{y:.2f}% · n=%{customdata}<extra>'+g[j]+'</extra>'
 })),{type:'category'},{title:title(L('中位数 (%)','Median (%)')),rangemode:'tozero'})
 chart('box',DEMO.groups.map(({stats,n},j)=>{
   const [min,q1,median,q3,max]=stats.map(v=>v[k][m])
   return {type:'box',name:g[j],x:[g[j]+' (n='+n[k][m]+')'],lowerfence:[min],q1:[q1],median:[median],q3:[q3],upperfence:[max],marker:{color:palette[j]},boxpoints:false,showlegend:false}
 }),{type:'category',title:title(months[k])},{title:title(L('细胞比例 (%)','Proportion (%)'))})
 chart('heat',[{type:'heatmap',x:DEMO.markers,y:DEMO.markers,z:DEMO.corr[k],zmin:-1,zmax:1,colorscale:[[0,red],[.5,'#fcfaf4'],[1,'#31716c']],xgap:1,ygap:1,
 texttemplate:'%{z:.2f}',textfont:{family,size:innerWidth<460?11:13},showscale:false,hovertemplate:months[k]+' · %{x} × %{y}<br>ρ = %{z:.3f}<extra></extra>'}],{tickangle:-35},{autorange:'reversed'})
}
$('#marker').onchange=$('#month').onchange=explore
function model(i){
 const data=DEMO.models[i]
 all('[data-model]').forEach((button,j)=>{button.classList.toggle('selected',j===i);button.setAttribute('aria-pressed',j===i)})
 $('#method').textContent=[
 L('弹性网逻辑回归将 L1 和 L2 惩罚结合，约束系数，再将线性得分映射为概率。','Elastic Net logistic regression uses L1 and L2 penalties to shrink coefficients and maps a linear score to a probability.'),
 L('随机森林对多棵随机抽样训练的决策树取平均，捕捉非线性关系。','Random Forest averages predictions across randomized decision trees to capture nonlinear relationships.'),
 L('XGBoost 逐轮添加浅树，通过优化损失逐步修正此前的预测。','XGBoost adds shallow trees sequentially to correct earlier predictions by minimizing a loss function.')][i]
 $('.metrics').innerHTML=['AUROC','AP',L('准确率','Accuracy'),L('灵敏度','Sensitivity'),L('特异度','Specificity'),'F1-score'].map((k,j)=>'<div>'+k+'<b>'+data.metrics[j].toFixed(3)+'</b></div>').join('')
 for(const key of ['roc','pr']){
   const traces=DEMO.models.map((v,j)=>({type:'scatter',x:v[key][0],y:v[key][1],mode:'lines',line:{color:palette[j],width:j===i?3:1.5,shape:key==='pr'?'vh':'linear'},opacity:j===i?1:.52,name:algorithms[j],hovertemplate:'(%{x:.3f}, %{y:.3f})<extra>'+algorithms[j]+'</extra>'}))
   chart(key,traces,{range:[0,1.01],title:title(key==='roc'?'False positive rate':'Recall')},{range:[0,1.02],title:title(key==='roc'?'True positive rate':'Precision')},{legend:{orientation:'h',y:-.3,font:{family,size:13}}})
 }
 $('.matrix').innerHTML='<h3>'+L('混淆矩阵','Confusion matrix')+'</h3><table><tr><th>'+L('实际 ↓ / 预测 →','Actual ↓ / Predicted →')+'</th><th>Non-IH</th><th>IH</th></tr>'+data.cm.map((r,j)=>'<tr><th>'+['Non-IH','IH'][j]+'</th>'+r.map((n,k)=>'<td class="'+(j===k?'hit':'')+'">'+n+'</td>').join('')+'</tr>').join('')+'</table>'
 $('#algo').value=i
 chart('importance',[{type:'bar',orientation:'h',y:['B-cell AUC','CD4 naive-like','CD10+ B mean'],x:data.importance,marker:{color:palette[i]},hovertemplate:'%{y} · %{x:.4f}<extra></extra>'}],{title:title('Δ AUROC')},{autorange:'reversed'},{margin:{l:108,r:18,t:8,b:50}})
}
all('[data-model]').forEach((b,i)=>b.onclick=()=>model(i))
$('#algo').onchange=e=>model(+e.target.value)
const sliders=all('input[type=range]')
function estimate(){
 let z=DEMO.demo.b
 sliders.forEach((slider,i)=>{
   const v=Number(slider.value)
   all('output')[i].textContent=v.toFixed(1)
   z+=v*DEMO.demo.w[i]
 })
 const chance=100/(1+Math.exp(-z))
 $('.prob strong').textContent=chance.toFixed(1)+'%'
 $('.prob i').style.width=chance+'%'
}
sliders.forEach(s=>s.oninput=estimate)
$('#reset').onclick=()=>{sliders.forEach(s=>s.value=s.defaultValue);estimate()}
explore();model(0);estimate()

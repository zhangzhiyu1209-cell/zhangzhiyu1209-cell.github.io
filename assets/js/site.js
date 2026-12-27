const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
let en=location.search.includes('lang=en')
const L=(zh,eng)=>en?eng:zh, T=pair=>L(...pair), P=PROFILE
const project=document.body.classList.contains('project')
const link=file=>file+(en?'?lang=en':'')
const nav=project?[['overview','概览','Overview'],['process','流程','Process'],['explore','探索','Explore'],['models','模型','Models'],['interpret','解释','Interpretation'],['demo','演示','Demo'],['summary','总结','Summary']]:[['home','首页','Home'],['about','关于','About'],['research','研究','Research'],['education','教育','Education'],['skills','技能','Skills'],['projects','项目','Projects']]
function heading(i,zh,eng){return `<div class="heading"><small>0${i} <i></i> ${eng}</small><h2>${L(zh,eng)}</h2></div>`}
const artwork=`<div class="art" aria-hidden="true"><svg viewBox="0 0 620 540"><defs><pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".9" fill="#6a9689" opacity=".28"/></pattern></defs>
<circle cx="310" cy="270" r="238" fill="url(#dots)"/>
<g fill="none" stroke="#8cafa3" stroke-width=".8"><circle cx="310" cy="270" r="210" stroke-dasharray="3 6"/><circle cx="310" cy="270" r="180"/><ellipse cx="309" cy="272" rx="297" ry="97" transform="rotate(-32 309 272)" stroke="#bb9658"/><path d="M40 270H580M310 22V518" stroke-dasharray="2 6"/><path d="M92 114h62l38 38M410 357l57 77h95M65 270h18m-9-9v18M308 57h12m-6-6v12M537 267h18m-9-9v18"/></g>
<g fill="#b18b49"><circle cx="154" cy="114" r="4"/><circle cx="310" cy="480" r="4"/><circle cx="127" cy="270" r="3"/><circle cx="546" cy="276" r="4"/><circle cx="562" cy="434" r="3"/></g></svg><img src="assets/images/cells.png" alt=""></div>`
function icon(i){return `<svg class="icon" viewBox="0 0 84 60" fill="none" stroke="currentColor" stroke-width="1.3">${[
'<circle cx="32" cy="28" r="22"/><circle cx="32" cy="28" r="14" stroke-dasharray="2 3"/><circle cx="58" cy="37" r="15"/><circle cx="32" cy="28" r="5" fill="#c7af80"/>',
'<path d="M22 16l11 10v12M44 16L33 26M48 35l8 8v11M66 35L56 43"/><circle cx="33" cy="26" r="22"/><circle cx="59" cy="16" r="5" fill="#c7af80"/>',
'<path d="M8 9c35 0 31 42 68 42M8 51c35 0 31-42 68-42M16 11v38M23 14v32M30 18v24M54 19v22M61 15v30M68 11v38"/><circle cx="42" cy="30" r="4" fill="#c7af80"/>'][i]}</svg>`}
function home(){
return `<section class="hero"><div><small><i></i> Hematology &nbsp; / &nbsp; Immunology</small>
<h1>${T(P.name)} <em>${L('Zhiyu Zhang','张芷钰')}</em></h1>
<h3>${L(P.school[0]+'<span class=divider> · </span>'+P.degree[0],'PhD Student in Hematology')}</h3>
<p class="aff">${L("PhD Student in Hematology<br>Peking University People's Hospital",P.school[1]+'<br>'+P.school[0]+'<span class=divider> · </span>'+P.degree[0])}</p>
<p class="keywords">${L('造血干细胞移植　·　免疫重建<span class=divider>　·　</span>移植物抗宿主病　·　单细胞多组学','Hematopoietic Stem Cell Transplantation · Immune Reconstitution · Graft-versus-Host Disease · Single-cell Multi-omics')}</p>
<div class="actions"><a class="button" href="#research">${L('研究方向','Research Interests')}　↓</a><a class="button outline" href="#projects">${L('探索项目','Explore Projects')}　↗</a></div></div>${artwork}</section>
<section id="about" class="split">${heading(1,'关于我','About Me')}<div class="prose">
<p>${L('我在北京大学人民医院攻读内科学（血液病学）博士学位，曾接受临床医学教育和住院医师规范化培训。我的研究关注异基因造血干细胞移植后的免疫重建、移植物抗宿主病以及 T 细胞的功能与命运。','I am a PhD student in hematology at Peking University People’s Hospital. My background includes clinical medical education and standardized residency training. I study immune recovery after allogeneic hematopoietic stem cell transplantation, graft-versus-host disease and T-cell fate.')}</p>
<p>${L('我结合临床队列研究、动物实验和多参数流式细胞术，利用单细胞转录组与染色质可及性分析，探索移植后免疫稳态如何形成，以及免疫相关并发症为何发生。','I combine clinical cohorts, animal models and multiparameter flow cytometry with single-cell transcriptomics and chromatin accessibility analyses to investigate how immune homeostasis develops and why immune complications arise.')}</p></div></section>
<section id="research">${heading(2,'研究方向','Research Interests')}<div class="three">${P.research.map(([z,e,u,v],i)=>`<article>${icon(i)}<small>0${i+1}</small><h3>${L(z,e)}</h3>${en?'':'<em>'+e+'</em>'}<p>${L(u,v)}</p></article>`).join('')}</div></section>
<section id="education" class="split">${heading(3,'教育经历','Education')}<div>${[P.degree,...P.education].map((k,i)=>`<div class="row"><h3>${T(k)}</h3>${!i?T(P.school):''}${en?'':'<em>'+k[1]+'</em>'}</div>`).join('')}</div></section>
<section id="skills" class="split">${heading(4,'专业技能','Technical Skills')}<div>${P.skills.map(([z,e,s])=>`<div class="row"><h3>${L(z,e)}</h3>${s}</div>`).join('')}</div></section>
<section id="projects">${heading(5,'研究项目','Research Projects')}<div class="feature"><small>Python　 /　 ${L('课程项目','Course Project')}</small><h2>${L('基于纵向免疫重建数据的移植后免疫稳态预测研究','Longitudinal Immune Reconstitution and Immune Homeostasis After Haploidentical Hematopoietic Stem Cell Transplantation')}</h2>
<p>${L('使用 Python 处理纵向免疫数据，完成统计分析、机器学习建模与模型解释。交互页面以独立模拟数据演示分析方法。','A Python workflow for longitudinal immune data, statistical analysis, machine learning and model interpretation. Explore the methods with synthetic data.')}</p>
<p class="tech">Python · Pandas · Scikit-learn · XGBoost · SHAP · Plotly</p><a class="button" href="${link('project.html')}">${L('查看项目','View Project')}　↗</a></div></section>`}
const algorithms=['Elastic Net','Random Forest','XGBoost']
function plot(id){return '<div class="plot" id="'+id+'"></div>'}
function select(id,title,arr){return `<label>${title} <select id="${id}">${arr.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')}</select></label>`}
function projectPage(){
const marks=['B / CD45','CD4 / CD3','CD8 / CD3','NK / CD45','CD4 naive-like / CD4','CD10+ B / B'], months=DEMO.months.map(k=>k+'M')
const code=`from io import StringIO
import pandas as pd
import numpy as np
from sklearn.impute import SimpleImputer

# Synthetic example / 模拟数据
df = pd.read_csv(StringIO("month,B_pct\\n1,2\\n3,5\\n6,11"))
print(df.isna().sum())
obs = df.dropna().sort_values("month")
if len(obs) >= 2:
    print(np.trapezoid(obs.B_pct, obs.month))
train = [[2.0], [np.nan], [6.0]]
imputer = SimpleImputer(strategy="median").fit(train)
print(imputer.transform([[np.nan]]))`
return `<section id="overview"><a class="back" href="${link('index.html')}">←　${L('返回个人主页','Back to home')}</a>
<small><i></i> Python　 /　 ${L('模拟数据实验','Synthetic data lab')}</small>
<h1>Immune Reconstitution <em>&amp;</em><br>Immune Homeostasis</h1>
<h3>${L('基于纵向免疫重建数据的移植后免疫稳态预测','Predicting post-transplant immune homeostasis from longitudinal measurements')}</h3>
<div class="notice">${L('本页仅使用独立生成的模拟数据。真实临床队列的分析结果仅用于非公开课程报告。','This page uses independently generated synthetic data. Clinical cohort results are reserved for a private course report.')}</div>
<div class="three">${[
['研究问题','Question','半相合造血干细胞移植后，免疫细胞恢复的速度各不相同。早期测量能否帮助区分后续达到免疫稳态的人群？','Immune subsets recover at different rates after haploidentical transplantation. Can early measurements distinguish later immune homeostasis?'],
['免疫稳态（IH）','Immune homeostasis (IH)','研究中指移植后一年内停用免疫抑制治疗，停药后无移植物抗宿主病、无复发生存超过一年。本页标签由模拟公式生成。','The research endpoint requires stopping immunosuppression within one year of transplant and maintaining GVHD-free, relapse-free survival for more than one year afterwards. Demo labels are synthetic.'],
['纵向设计','Longitudinal design','模拟 480 个样本在第 1、3、6、12 个月的免疫比例。用 Python 汇总四次访视，仅以前三次构造模型输入。','Python summarizes six immune proportions at months 1, 3, 6 and 12 for 480 synthetic samples. Only the first three visits contribute predictors.']
].map(([z,e,u,v])=>'<article><h3>'+L(z,e)+'</h3><p>'+L(u,v)+'</p></article>').join('')}</div></section>
<section id="process">${heading(1,'数据处理','Data Processing')}
<ol class="flow">${[['数据采集','Data Collection','NumPy · simulation'],['数据清洗','Data Cleaning','Pandas · dropna'],['缺失评估','Missing Value Assessment','NumPy · isfinite'],['纵向特征','Longitudinal Features','Mean · trapezoid'],['模型训练','Model Training','sklearn · Pipeline'],['模型评价','Model Evaluation','ROC · F1']].map(([z,e,s],i)=>`<li><small>0${i+1} →</small><b>${L(z,e)}</b>${s}</li>`).join('')}</ol>
<details><summary>${L('Python 示例 · 读取、缺失处理与曲线下面积','Python example · reading, missingness and AUC')}</summary><pre><code>${code}</code></pre></details></section>
<section id="explore">${heading(2,'交互式数据探索','Interactive Data Exploration')}
<p>${L('选择指标查看组内中位数及分布。时间点同时控制箱线图和相关性热图。悬停或轻触图形查看数值。','Choose a marker for medians and distributions. Month controls both the box plot and the correlation heatmap. Hover or tap for values.')}</p>
<div class="controls">${select('marker',L('免疫指标','Marker'),marks)}${select('month',L('访视','Visit'),months)}</div>
<div class="two"><div><h3>${L('免疫重建轨迹','Median trajectories')}</h3>${plot('line')}</div><div><h3>${L('组间分布','Group distributions')}</h3>${plot('box')}</div></div>
<div class="two"><div><h3>${L('指标相关性','Marker correlations')}</h3><p>${L('每个时间点单独计算 Spearman 秩相关。每对指标仅使用两者都有观测值的模拟样本。箱体为四分位区间，须线表示最小值与最大值。','Spearman correlations use pairwise complete observations within a single visit. Boxes show quartiles with minimum and maximum whiskers.')}</p>${marks.map((m,i)=>'<div class="key">'+DEMO.markers[i]+'　·　'+m+'</div>').join('')}</div>${plot('heat')}</div></section>
<section id="models">${heading(3,'机器学习','Machine Learning')}
<p>${L('以模拟标签分层划分 336 个训练样本与 144 个测试样本。中位数填补及标准化仅在训练集拟合。三种算法共用三个输入，分类阈值为 0.5。','A stratified split of synthetic data gives 336 training and 144 test samples. Median imputation and scaling use training data only. All models use the same three inputs and a 0.5 threshold.')}</p>
<div class="tabs">${algorithms.map((m,i)=>'<button data-model="'+i+'">'+m+'</button>').join('')}</div><p id="method"></p><div class="metrics"></div>
<div class="two"><div><h3>ROC</h3>${plot('roc')}</div><div><h3>Precision–Recall</h3>${plot('pr')}</div></div><div class="matrix"></div></section>
<section id="interpret">${heading(4,'模型解释','Model Interpretation')}
${select('algo',L('算法','Algorithm'),algorithms)}<p>${L('逐一打乱模拟测试集中的特征，计算 20 次置换后的平均 AUROC 下降量。下降越大，说明模型对该特征的依赖越强。','Mean AUROC decrease after 20 permutations per feature in the synthetic test set. A larger decrease suggests stronger model reliance.')}</p>${plot('importance')}</section>
<section id="demo">${heading(5,'交互预测演示','Interactive Prediction Demo')}
<p>${L('调节模拟输入，在浏览器内计算独立模拟 Elastic Net 模型的 IH 概率。输入不会上传或保存。','Adjust synthetic inputs to calculate the demo Elastic Net probability locally. Inputs are never uploaded or saved.')}</p>
<div class="two simulator"><div>${['B-cell AUC (% × month)','Month 3 CD4 naive-like (%)','Mean CD10+ B cells (%)'].map((m,i)=>`<label>${m}<output></output><input type="range" min="0" max="${DEMO.demo.limits[i]}" step="0.1" value="${DEMO.demo.initial[i]}"></label>`).join('')}<button id="reset">${L('重置','Reset')} ↺</button></div><div class="prob"><small>${L('模拟 IH 概率','Simulated IH probability')}</small><strong aria-live="polite"></strong><div><i></i></div></div></div>
<div class="notice">Educational demonstration using synthetic data. Not for clinical decision-making.${L('<br>仅用于模拟教学，不可用于临床决策。','')}</div></section>
<section id="summary" class="split">${heading(6,'小结','Summary')}<p>${L('本演示将 Python 数据清洗、纵向统计、特征构造、分类与置换解释串联起来。模拟分布和标签取决于生成规则，单次测试划分也有抽样波动。页面上的曲线、概率及排序不能作为医学证据。','This workflow connects Python data cleaning, longitudinal summaries, feature engineering, classification and permutation analysis. Distributions and labels depend on simulation rules, and a single split is subject to sampling variation. These results provide no clinical evidence.')}</p></section>`
}

document.documentElement.lang=en?'en':'zh-CN'
$('header').innerHTML=`<div class="bar"><a class="brand" href="${link('index.html')}"><img src="assets/images/mark.svg" alt="">Zhiyu Zhang</a>
<nav>${nav.map(([id,z,e])=>'<a href="#'+id+'">'+L(z,e)+'</a>').join('')}</nav>
<a class="language" href="?${en?'lang=zh':'lang=en'}${location.hash}">${en?'中文 / <b>EN</b>':'<b>中文</b> / EN'}</a>
<button class="menu" aria-expanded="false" aria-label="${L('导航','Menu')}">☰</button></div>`
$('main').innerHTML=project?projectPage():home()
$('footer').innerHTML='<a href="'+link('index.html')+'">Zhiyu Zhang　/　张芷钰</a><a href="#home">'+L('回到顶部','Back to top')+'　↑</a>'
function menu(open){
 $('nav').classList.toggle('open',open)
 $('.menu').setAttribute('aria-expanded',open)
 $('.menu').textContent=open?'×':'☰'
}
$('.menu').onclick=()=>menu(!$('nav').classList.contains('open'))
$('nav').onclick=()=>menu(false)
addEventListener('hashchange',()=>$('.language').href='?lang='+L('en','zh')+location.hash)
function highlight(){
 let index=0
 nav.forEach(([id],i)=>{if(document.getElementById(id).getBoundingClientRect().top<150)index=i})
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)index=nav.length-1
 all('nav a').forEach((a,i)=>a.classList.toggle('active',index===i))
}
addEventListener('scroll',highlight,{passive:true})
highlight()
if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView())

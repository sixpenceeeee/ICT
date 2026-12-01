document.addEventListener('DOMContentLoaded',function(){
  var app=document.querySelector('.app'),top=document.querySelector('.top'),layout=document.querySelector('.layout');
  if(!app||!top||!layout)return;
  top.querySelector('h1').innerHTML='<span class="pf-fix">师伴-</span><span class="pf-page">探究水沸腾时温度变化的特点</span>';
  var logo=document.createElement('img');logo.className='pf-logo';logo.src='logo.png';logo.alt='平台标志';top.insertBefore(logo,top.firstChild);
  var info=document.createElement('section');info.className='exp-info';info.id='sec-info';info.innerHTML='<div class="exp-tags"><span class="exp-tag">物理</span><span class="exp-tag">初中九年级</span><span class="exp-tag">教学演示（虚拟仿真）</span></div><div class="exp-goals"><strong class="exp-goals-title">学习目标</strong><ul><li>观察并记录水温随时间的变化</li><li>比较不同加热功率达到沸点所需的时间</li><li>识别气泡上升、液面破裂等沸腾现象</li><li>判断沸腾过程中温度保持约 100 ℃</li></ul></div>';
  app.insertBefore(info,layout);
  var record=document.createElement('section');record.className='exp-card exp-record';record.id='sec-record';record.innerHTML='<h2>⑤ 实验记录<span class="exp-hint">点击“记录当前数据”逐行追加</span></h2><div class="record-actions"><button id="recordNow" class="exp-btn">记录当前数据</button></div><div class="exp-table-wrap"><table id="recordTable"><thead><tr><th>序号</th><th>加热功率 / W</th><th>计时 / s</th><th>温度 / ℃</th><th>阶段</th></tr></thead><tbody><tr><td colspan="5" class="no-records">尚未记录数据</td></tr></tbody></table></div>';
  var teach=document.createElement('details');teach.className='exp-card exp-teach';teach.id='sec-teach';teach.innerHTML='<summary>⑥ 教学说明（原理 / 易错点 / 探究问题）</summary><div class="exp-body"><h3>探究问题</h3><p>改变加热功率，水的沸点是否改变？达到沸腾所需时间如何变化？</p><h3>模型说明</h3><p>本页固定标准大气压 101.3 kPa，沸点按约 100 ℃演示。加热功率影响升温速度，不改变温度平台。</p></div>';
  var conclusion=document.querySelector('.side>.panel:last-child');
  if(conclusion){conclusion.classList.add('exp-result-note');conclusion.removeAttribute('id');var result=document.querySelector('.side>.chart-card');if(result)result.appendChild(conclusion);}
  app.append(record,teach);
  var btn=document.getElementById('recordNow');btn.addEventListener('click',function(){var tr=document.querySelector('#recordTable tbody tr.no-records');if(tr)tr.remove();var row=document.querySelector('#recordTable tbody').insertRow();var clock=document.getElementById('timeRead').textContent.split(':');var seconds=Number(clock[0])*60+Number(clock[1]);var vals=[document.querySelectorAll('#recordTable tbody tr').length,document.getElementById('powerValue').textContent,seconds,document.getElementById('tempRead').textContent,document.getElementById('phaseRead').textContent];vals.forEach(function(v){var td=row.insertCell();td.textContent=v});});
});

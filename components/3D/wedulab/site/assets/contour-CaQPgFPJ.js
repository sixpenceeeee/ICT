/*! WeduLab © WY. 本站免费，未授权任何商业使用，禁止转卖与改名发布 · Free to use, not licensed for commercial use. https://wedulab.com/LICENSE.txt */
const l={等高线:"등고선","等高线地形 · 三维教学演示":"등고선 지형 · 3차원 수업 시연","上一节 (←)":"이전 (←)","下一节 (→)":"다음 (→)",重置视角:"시점 초기화",视角:"시점","课堂模式：放大舞台与讲解文字，收起课题列表":"수업 모드: 무대와 설명 텍스트를 확대하고 주제 목록을 숨깁니다",大屏:"큰 화면",全屏:"전체 화면",等高线地形图:"등고선 지형도",拖动绘制剖面线:"끌어 단면선 그리기",放大:"확대",悬停读取海拔:"올려 해발 읽기","比例 1:50 000":"축척 1:50 000",关闭:"닫기","VIEW · 显示设置":"VIEW · 표시 설정",等高距:"등고선 간격",地表:"지표면",实景:"실경",分层设色:"단채",坡度:"경사",垂直夸张:"수직 과장",阶梯模型:"계단 모형",地貌标注:"지형 표시",投影底图:"투영 밑지도",河湖:"하천·호수",植被:"식생",云影:"구름 그림자",自动旋转:"자동 회전",主峰:"주봉",山顶:"산정",中峰:"중봉",东峰:"동봉",鞍部:"안부",山脊:"능선",山谷:"골짜기",陡崖:"절벽",盆地:"분지",孤丘:"고립 언덕","WEDULAB   ·   等高线地形模型   ·   比例尺 1 : 50 000   ·   8 km × 8 km":"WEDULAB   ·   등고선 지형 모형   ·   축척 1 : 50 000   ·   8 km × 8 km","等高距 {0} m":"등고선 간격 {0} m","海拔 <b>{0}</b> m · 坡度 <b>{1}°</b>":"해발 <b>{0}</b> m · 경사 <b>{1}°</b>","A、B 不可通视":"A, B 서로 안 보임","A、B 可通视":"A, B 서로 보임","长 {0} km · 最高 {1} m · 最低 {2} m · 垂直夸张 ×{3}":"길이 {0} km · 최고 {1} m · 최저 {2} m · 수직 과장 ×{3}","等高面 {0} m":"등고면 {0} m","海平面 0 m":"해수면 0 m",海拔:"해발",相对高度:"상대 고도",穿越山脉:"산맥 횡단",横切两条河谷:"두 하곡 횡단",纵贯山脊:"능선 종단",穿过盆地:"분지 통과",穿过断层崖:"단층애 통과","主峰—中峰":"주봉—중봉",认识等高线地形图:"등고선 지형도 읽기",'\n      <p class="lead"><b>等高线</b>是地面上海拔相同的各点连成的闭合曲线。把立体的地表“压”成平面上的一圈圈线条，就能在一张纸上读出山的高低、坡的陡缓和地形的起伏。</p>\n      <div class="rule" data-k="THIS MODEL"><p>8 km × 8 km 虚拟山区<small>北部三座山峰连成东西向山脉，两条支流从鞍部南侧发源、在中南部汇合；东峰东南翼被断层切出一道陡崖；西南有盆地湖泊，南部还有一座孤丘。下方悬浮的是同一地区的等高线地形图。</small></p></div>\n      <div class="sec">操作</div>\n      <ul class="pts">\n        <li><b>拖动</b>旋转视角，<b>滚轮</b>缩放，<b>右键</b>平移。</li>\n        <li>鼠标<b>悬停地表</b>可读取该点海拔与坡度，左下角地形图同步显示位置。</li>\n        <li>在左下角地形图上<b>拖动</b>可绘制剖面线；<b>单击</b>可让镜头飞到该处。</li>\n        <li>键盘 <b>← →</b> 切换章节，适合投屏讲解。</li>\n      </ul>\n      <div class="sec">开始</div>\n      <div class="acts">{0}{1}</div>':`
      <p class="lead"><b>등고선</b>은 지면에서 해발 고도가 같은 점들을 이은 닫힌 곡선입니다. 입체적인 지면을 평면 위의 선들로 눌러 놓으면, 종이 한 장에서 산의 높낮이, 비탈의 가파름, 지형의 기복을 읽을 수 있습니다.</p>
      <div class="rule" data-k="THIS MODEL"><p>8 km × 8 km 가상 산지<small>북쪽의 봉우리 셋이 동서 방향 산맥을 이루고, 두 지류가 안부 남쪽에서 시작하여 중남부에서 합류합니다. 동쪽 봉우리 남동 사면은 단층으로 잘려 절벽이 있고, 남서쪽에 분지 호수가 있으며, 남쪽에 독립 언덕이 있습니다. 아래에 떠 있는 것은 같은 지역의 등고선 지형도입니다.</small></p></div>
      <div class="sec">조작</div>
      <ul class="pts">
        <li><b>끌기</b>로 시선을 회전하고, <b>휠</b>로 확대·축소하며, <b>오른쪽 버튼</b>으로 옮깁니다.</li>
        <li>마우스를 <b>지면에 올리면</b> 그 점의 해발 고도와 경사도를 읽고, 왼쪽 아래 지형도가 위치를 함께 보여 줍니다.</li>
        <li>왼쪽 아래 지형도에서 <b>끌면</b> 단면선을 그릴 수 있고, <b>클릭하면</b> 카메라가 그곳으로 이동합니다.</li>
        <li>키보드 <b>← →</b>로 장을 바꿉니다. 화면으로 설명할 때 적합합니다.</li>
      </ul>
      <div class="sec">시작</div>
      <div class="acts">{0}{1}</div>`,环绕观察:"둘러보기",进入第一节:"1절 시작",等高线的形成:"등고선의 형성",'\n      <p class="lead">用一组<b>间隔相等的水平面</b>去截切地表，每个水平面与地表的交线就是一条等高线；再把这些交线<b>垂直投影</b>到同一平面上，便得到等高线地形图。</p>\n      <div class="rng"><label>等高面海拔</label><input type="range" id="sliceR" min="0" max="950" step="1" value="{0}"><output id="sliceO">{1} m</output></div>\n      <div class="acts">\n        {2}{3}\n        {4}{5}\n      </div>\n      <div class="note">“<b>阶梯模型</b>”把每两条等高线之间的地表压平，就像把一层层等厚的硬纸板叠成山——这正是等高线的本质。</div>\n      <div class="sec">等高线的特征</div>\n      <ul class="pts">\n        <li><b>同线等高</b>：同一条等高线上各点的海拔相等。</li>\n        <li><b>同图等距</b>：同一幅图中，相邻等高线的高差（等高距）相同。</li>\n        <li><b>闭合曲线</b>：每条等高线都是闭合的，可能在图幅外闭合。</li>\n        <li><b>一般不相交</b>：只有在陡崖处才会重合。</li>\n      </ul>':`
      <p class="lead"><b>간격이 같은 수평면</b>으로 지표면을 자르면, 각 수평면과 지표면이 만나는 선이 등고선입니다. 이 교선을 <b>연직으로 투영</b>하여 한 평면에 모으면 등고선 지형도가 됩니다.</p>
      <div class="rng"><label>등고면 해발</label><input type="range" id="sliceR" min="0" max="950" step="1" value="{0}"><output id="sliceO">{1} m</output></div>
      <div class="acts">
        {2}{3}
        {4}{5}
      </div>
      <div class="note">“<b>계단 모형</b>”은 이웃한 등고선 사이의 지면을 평평하게 눌러, 두께가 같은 마분지를 층층이 쌓아 산을 만든 것과 같습니다. 이것이 등고선의 본질입니다.</div>
      <div class="sec">등고선의 특징</div>
      <ul class="pts">
        <li><b>같은 선은 같은 높이</b>: 한 등고선 위 모든 점의 해발은 같습니다.</li>
        <li><b>같은 도면은 같은 간격</b>: 한 도면에서 이웃한 등고선의 고도 차(등고선 간격)는 같습니다.</li>
        <li><b>폐곡선</b>: 모든 등고선은 닫혀 있으며, 도곽 밖에서 닫힐 수 있습니다.</li>
        <li><b>보통은 교차하지 않음</b>: 절벽에서만 겹칩니다.</li>
      </ul>`,扫描切面:"단면 훑기",投影到平面:"평면에 투영",切除上方:"윗부분 제거",海拔与相对高度:"해발과 상대 고도",'\n      <p class="lead"><b>海拔</b>（绝对高度）是地面某点高出海平面的垂直距离；<b>相对高度</b>是两个地点之间的海拔差。</p>\n      <div class="rule" data-k="FORMULA"><p>相对高度 = 海拔高 − 海拔低</p></div>\n      <div class="kv">\n        <div><small>主峰海拔</small><b>{0}<i>m</i></b></div>\n        <div><small>东峰海拔</small><b>{1}<i>m</i></b></div>\n        <div class="hl"><small>主峰 − 东峰</small><b>{2}<i>m</i></b></div>\n        <div><small>主峰 − 鞍部</small><b>{3}<i>m</i></b></div>\n      </div>\n      <div class="sec">读图估算</div>\n      <div class="formula">(a − b) − d &lt; ΔH &lt; (a − b) + d<small>某点位于 a～a+d、另一点位于 b～b+d 两条等高线之间</small></div>\n      <div class="note">等高距 d = {4} m 时：主峰落在 {5}～{6} m，东峰落在 {7}～{8} m，两峰相对高度范围 <b>{9}～{10} m</b>，真实值 {11} m 在其中。</div>\n      <div class="acts" style="margin-top:14px">{12}</div>':`
      <p class="lead"><b>해발</b>(절대 고도)은 지면의 한 점이 해수면보다 높은 연직 거리이고, <b>상대 고도</b>는 두 지점의 해발 차이입니다.</p>
      <div class="rule" data-k="FORMULA"><p>상대 고도 = 높은 해발 − 낮은 해발</p></div>
      <div class="kv">
        <div><small>주봉 해발</small><b>{0}<i>m</i></b></div>
        <div><small>동봉 해발</small><b>{1}<i>m</i></b></div>
        <div class="hl"><small>주봉 − 동봉</small><b>{2}<i>m</i></b></div>
        <div><small>주봉 − 안부</small><b>{3}<i>m</i></b></div>
      </div>
      <div class="sec">도면으로 추정</div>
      <div class="formula">(a − b) − d &lt; ΔH &lt; (a − b) + d<small>한 점은 a～a+d, 다른 점은 b～b+d의 두 등고선 사이에 있습니다</small></div>
      <div class="note">등고선 간격 d = {4} m일 때 주봉은 {5}～{6} m, 동봉은 {7}～{8} m에 있으며, 두 봉우리의 상대 고도 범위는 <b>{9}～{10} m</b>이고 실제 값 {11} m는 그 안에 있습니다.</div>
      <div class="acts" style="margin-top:14px">{12}</div>`,显示海平面:"해수면 표시",等高距与坡度:"등고선 간격과 경사",'\n      <p class="lead">相邻两条等高线之间的高差叫<b>等高距</b>。在同一幅图中，等高线越<b>密集</b>，坡度越陡；越<b>稀疏</b>，坡度越缓。</p>\n      <div class="rule" data-k="MNEMONIC"><p>密陡 · 疏缓<small>水平距离越短、升高同样的等高距，坡就越陡。</small></p></div>\n      <div class="sec">等高距</div>\n      <div class="seg" id="segInt2">{0}</div>\n      <div class="note">等高距越小，线条越多，地形表达越细致；较大的等高距只保留大致轮廓。每隔 4 条加粗的一条叫<b>计曲线</b>（本图为 {1} m 的整倍数）。</div>\n      <div class="sec">对比</div>\n      <div class="acts">{2}{3}{4}</div>\n      <div class="note">开启坡度着色后，蓝绿为缓坡、橙红为陡坡。把鼠标移到地表，对照左下角地形图上线条的疏密。</div>':`
      <p class="lead">이웃한 두 등고선 사이의 높이 차를 <b>등고선 간격</b>이라고 합니다. 같은 지도에서 등고선이 <b>촘촘할수록</b> 경사가 급하고, <b>성글수록</b> 경사가 완만합니다.</p>
      <div class="rule" data-k="MNEMONIC"><p>촘촘하면 급 · 성글면 완만<small>같은 등고선 간격을 오를 때 수평 거리가 짧을수록 경사가 급합니다.</small></p></div>
      <div class="sec">등고선 간격</div>
      <div class="seg" id="segInt2">{0}</div>
      <div class="note">등고선 간격이 작을수록 선이 많아 지형을 더 자세히 나타냅니다. 간격이 크면 대략적인 윤곽만 남습니다. 네 줄마다 굵게 그린 하나를 <b>계곡선</b>이라고 합니다(이 그림은 {1} m의 정수배입니다).</div>
      <div class="sec">비교</div>
      <div class="acts">{2}{3}{4}</div>
      <div class="note">경사 색을 켜면 청록은 완만한 비탈, 주황·빨강은 급한 비탈입니다. 마우스를 지면에 올리고 왼쪽 아래 지형도에서 선의 간격을 비교하십시오.</div>`,坡度着色:"경사 색",看最陡处:"최급경사 보기",看缓坡:"완경사 보기",山顶与盆地:"산정과 분지",'\n      <p class="lead">两者都表现为一组<b>闭合等高线</b>。数值<b>内高外低</b>为山顶，<b>内低外高</b>为盆地（洼地）。</p>\n      <div class="rule" data-k="MNEMONIC"><p>内高外低 → 山顶<br>内低外高 → 盆地</p></div>\n      <div class="kv"><div class="hl"><small>主峰海拔</small><b>{0}<i>m</i></b></div><div><small>盆地最低处</small><b>{1}<i>m</i></b></div></div>\n      <div class="sec">示坡线</div>\n      <ul class="pts">\n        <li>垂直于等高线的短线，<b>指向海拔较低的一侧</b>。</li>\n        <li>山顶的示坡线画在闭合线<b>外侧</b>，盆地的画在<b>内侧</b>——在左下角地形图中可以看到。</li>\n      </ul>\n      <div class="acts" style="margin-top:14px">{2}{3}{4}{5}{6}</div>':`
      <p class="lead">둘 다 <b>닫힌 등고선</b>의 묶음으로 나타납니다. 값이 <b>안쪽은 높고 바깥은 낮으면</b> 산정이고, <b>안쪽은 낮고 바깥은 높으면</b> 분지(낮은 곳)입니다.</p>
      <div class="rule" data-k="MNEMONIC"><p>안 높고 밖 낮음 → 산정<br>안 낮고 밖 높음 → 분지</p></div>
      <div class="kv"><div class="hl"><small>주봉 해발</small><b>{0}<i>m</i></b></div><div><small>분지 최저점</small><b>{1}<i>m</i></b></div></div>
      <div class="sec">경사 지시선</div>
      <ul class="pts">
        <li>등고선에 수직인 짧은 선이며, <b>해발이 낮은 쪽을 가리킵니다</b>.</li>
        <li>산정의 경사 지시선은 폐곡선의 <b>바깥쪽</b>에, 분지의 것은 <b>안쪽</b>에 그립니다. 왼쪽 아래 지형도에서 볼 수 있습니다.</li>
      </ul>
      <div class="acts" style="margin-top:14px">{2}{3}{4}{5}{6}</div>`,看主峰:"주봉 보기",看东峰:"동봉 보기",看孤丘:"고립 언덕 보기",看盆地:"분지 보기",盆地剖面:"분지 단면",山脊与山谷:"능선과 골짜기",'\n      <p class="lead">等高线向同一方向弯曲时：弯曲部分<b>凸向低处</b>为山脊，<b>凸向高处</b>为山谷。</p>\n      <div class="rule" data-k="MNEMONIC"><p>凸低为脊 · 凸高为谷</p></div>\n      <ul class="pts">\n        <li><b>山脊线</b>（金色）是<b>分水线</b>：雨水沿它向两侧分流。</li>\n        <li><b>山谷线</b>是<b>集水线</b>，河流多发育在山谷中（蓝色河流）。</li>\n        <li>河流的流向与山谷处等高线的<b>凸出方向相反</b>；本图两条支流都发源于北部鞍部，<b>自北向南</b>流，在中南部<b>汇合</b>。</li>\n      </ul>\n      <div class="acts" style="margin-top:14px">{0}{1}{2}</div>\n      <div class="sec">剖面对比</div>\n      <div class="acts">{3}</div>':`
      <p class="lead">등고선이 같은 방향으로 휠 때, 휜 부분이 <b>낮은 쪽을 향하면</b> 능선이고, <b>높은 쪽을 향하면</b> 골짜기입니다.</p>
      <div class="rule" data-k="MNEMONIC"><p>낮은 쪽으로 볼록하면 능선 · 높은 쪽으로 볼록하면 골짜기</p></div>
      <ul class="pts">
        <li><b>능선</b>(금색)은 <b>분수계</b>입니다. 빗물은 능선을 따라 양쪽으로 나뉩니다.</li>
        <li><b>골짜기선</b>은 <b>집수선</b>이며, 하천은 대개 골짜기에 생깁니다(파란색 하천).</li>
        <li>하천의 흐름은 골짜기 등고선의 <b>볼록한 방향과 반대</b>입니다. 이 그림의 두 지류는 모두 북쪽 안부에서 시작하여 <b>북에서 남으로</b> 흐르고, 중남부에서 <b>합류</b>합니다.</li>
      </ul>
      <div class="acts" style="margin-top:14px">{0}{1}{2}</div>
      <div class="sec">단면 비교</div>
      <div class="acts">{3}</div>`,看山脊:"능선 보기",看山谷:"골짜기 보기",山脊线:"능선",'\n      <p class="lead"><b>鞍部</b>是相邻两个山顶之间相对低洼的部位，形似马鞍。在图上表现为<b>两组闭合等高线之间</b>的部分。</p>\n      <div class="rule" data-k="FEATURE"><p>两山夹一低<small>比两侧山顶低，又比两侧山谷高。</small></p></div>\n      <div class="kv">\n        <div class="hl"><small>鞍部海拔</small><b>{0}<i>m</i></b></div>\n        <div><small>比主峰低</small><b>{1}<i>m</i></b></div>\n      </div>\n      <div class="note">本图山脉上有<b>两个鞍部</b>：主峰—中峰之间、中峰—东峰之间。鞍部是翻越山岭最省力的位置（常称“垭口”），也是修建翻山公路的首选；它常是山谷的源头——图中两条支流就发源于这两个鞍部南侧。</div>\n      <div class="acts" style="margin-top:14px">{2}{3}{4}</div>':`
      <p class="lead"><b>안부</b>는 이웃한 두 산꼭대기 사이의 상대적으로 낮은 곳으로, 말안장과 비슷합니다. 지도에서는 <b>두 조의 닫힌 등고선 사이</b>로 나타납니다.</p>
      <div class="rule" data-k="FEATURE"><p>두 산 사이의 낮은 곳<small>양쪽 산꼭대기보다 낮고, 양쪽 골짜기보다 높습니다.</small></p></div>
      <div class="kv">
        <div class="hl"><small>안부 해발</small><b>{0}<i>m</i></b></div>
        <div><small>주봉보다 낮음</small><b>{1}<i>m</i></b></div>
      </div>
      <div class="note">이 산맥에는 <b>안부 두 곳</b>이 있습니다. 주봉과 가운데 봉우리 사이, 가운데 봉우리와 동쪽 봉우리 사이입니다. 안부는 산줄기를 넘는 데 힘이 가장 적게 드는 곳이며, 산을 넘는 도로를 놓는 우선 위치입니다. 골짜기의 발원이 되기도 합니다. 그림의 두 지류는 이 두 안부 남쪽에서 시작합니다.</div>
      <div class="acts" style="margin-top:14px">{2}{3}{4}</div>`,"主峰—中峰鞍部":"주봉—중봉 안부","中峰—东峰鞍部":"중봉—동봉 안부",'\n      <p class="lead">多条等高线在某处<b>重合</b>的地方是陡崖。图上常用专门的陡崖符号表示，短齿指向崖下低处。本图<b>东峰</b>的东南翼被一条东北—西南走向的<b>断层</b>切断，下降盘一侧沉落，留下高耸的<b>断层崖</b>：崖高在中段最大，向两端逐渐消失，等高线也只在中段重合。</p>\n      <div class="formula">(n − 1)·d ≤ ΔH &lt; (n + 1)·d<small>n：重合的等高线条数　d：等高距</small></div>\n      <div class="kv">\n        <div><small>等高距 d</small><b>{0}<i>m</i></b></div>\n        <div><small>重合条数 n</small><b>{1}</b></div>\n        <div class="hl full"><small>陡崖相对高度范围</small><b>{2} ≤ ΔH &lt; {3}<i>m</i></b></div>\n      </div>\n      <div class="note">崖顶海拔：{4} ≤ H顶 &lt; {5} m；崖底海拔：{6} &lt; H底 ≤ {7} m。<br>本模型实际崖高约 <b>{8} m</b>，切换等高距看看 n 和范围怎样变化。</div>\n      <div class="acts" style="margin-top:14px">{9}{10}</div>':`
      <p class="lead">여러 등고선이 한곳에서 <b>겹치는</b> 곳이 절벽입니다. 도면에는 보통 절벽 기호를 쓰며, 짧은 톱니는 절벽 아래의 낮은 곳을 가리킵니다. 이 그림에서 <b>동봉</b>의 남동 사면은 북동—남서 방향의 <b>단층</b>으로 끊기고, 하반이 가라앉아 높은 <b>단층애</b>가 남습니다. 절벽 높이는 가운데가 가장 크고 양쪽 끝으로 갈수록 사라지며, 등고선도 가운데에서만 겹칩니다.</p>
      <div class="formula">(n − 1)·d ≤ ΔH &lt; (n + 1)·d<small>n: 겹친 등고선 수　d: 등고선 간격</small></div>
      <div class="kv">
        <div><small>등고선 간격 d</small><b>{0}<i>m</i></b></div>
        <div><small>겹친 수 n</small><b>{1}</b></div>
        <div class="hl full"><small>절벽 상대 고도 범위</small><b>{2} ≤ ΔH &lt; {3}<i>m</i></b></div>
      </div>
      <div class="note">절벽 정상 해발: {4} ≤ H_top &lt; {5} m. 절벽 바닥 해발: {6} &lt; H_base ≤ {7} m.<br>이 모형의 실제 절벽 높이는 약 <b>{8} m</b>입니다. 등고선 간격을 바꿔 보며 n과 범위가 어떻게 변하는지 살펴보십시오.</div>
      <div class="acts" style="margin-top:14px">{9}{10}</div>`,看陡崖:"절벽 보기",'\n      <p class="lead">剖面图反映沿某条直线方向的地势起伏。在地形图上确定剖面线，找出它与各等高线的<b>交点</b>，按比例标出交点海拔，再用平滑曲线连接。</p>\n      <ol class="steps"><li><i>01</i>定剖面线</li><li><i>02</i>找交点</li><li><i>03</i>定海拔</li><li><i>04</i>连曲线</li></ol>\n      <div class="note">剖面图中的金色小点，就是剖面线与各条等高线的交点。<br>在左下角地形图上<b>拖动</b>即可画出任意剖面。</div>\n      <div class="sec">通视判断</div>\n      <div class="note">从 A 点看 B 点，若两点连线被中间凸起的地形挡住，就<b>不能通视</b>；凸坡挡视线，凹坡则可以看到。</div>\n      <div class="sec">预设剖面</div>\n      <div class="acts">{0}</div>':`
      <p class="lead">단면도는 어떤 직선 방향을 따른 지형의 기복을 보여 줍니다. 지형도에서 단면선을 정하고, 각 등고선과의 <b>교점</b>을 찾아 비율에 맞게 고도를 표시한 뒤 매끄러운 곡선으로 연결합니다.</p>
      <ol class="steps"><li><i>01</i>단면선</li><li><i>02</i>교점</li><li><i>03</i>고도</li><li><i>04</i>곡선</li></ol>
      <div class="note">단면도 위의 금색 작은 점은 단면선과 각 등고선의 교점입니다.<br>왼쪽 아래 지형도에서 <b>끌면</b> 임의의 단면을 그릴 수 있습니다.</div>
      <div class="sec">시통 판단</div>
      <div class="note">A에서 B를 볼 때, 두 점의 연결선이 가운데 볼록한 지형에 가려지면 <b>시통되지 않습니다</b>. 볼록 사면은 시선을 막고, 오목 사면은 볼 수 있습니다.</div>
      <div class="sec">미리 정한 단면</div>
      <div class="acts">{0}</div>`,随堂检测:"형성 평가","闪烁标记处是哪种地形部位？":"깜빡이는 표시는 어떤 지형 부위입니까?","一组闭合等高线，数值内高外低。":"닫힌 등고선 묶음이며, 값은 안쪽이 높고 바깥쪽이 낮습니다.","等高线弯曲部分凸向低处。":"등고선이 굽은 부분이 낮은 쪽으로 볼록합니다.","等高线弯曲部分凸向高处，谷底发育河流。":"등고선이 굽은 부분이 높은 쪽으로 볼록하고, 골짜기 바닥에 하천이 발달합니다.","位于两个山顶之间的相对低处。":"두 산정 사이의 상대적으로 낮은 곳에 있습니다.","多条等高线在此重合。":"여러 등고선이 여기서 겹칩니다.","闭合等高线，数值内低外高。":"닫힌 등고선이며, 값은 안쪽이 낮고 바깥쪽이 높습니다.","东侧陡崖处有 {0} 条等高线重合，等高距为 {1} m，陡崖的相对高度范围是？":"동쪽 절벽에 등고선 {0}개가 겹치고 등고선 간격은 {1} m입니다. 절벽의 상대 고도 범위는 얼마입니까?","图中河流大致的流向是？":"그림의 하천은 대략 어느 방향으로 흐릅니까?",自北向南:"북에서 남으로",自南向北:"남에서 북으로",自西向东:"서에서 동으로",自东向西:"동에서 서로","两条支流都发源于北部鞍部南侧，山谷处等高线凸向北（高处），河流流向与凸出方向相反，向南汇合后流出图幅。":"두 지류는 모두 북쪽 안부의 남쪽에서 시작합니다. 골짜기의 등고선은 북쪽(높은 곳)으로 볼록하고, 하천은 볼록한 방향과 반대로 흘러 남쪽에서 합류한 뒤 도곽 밖으로 나갑니다.","全对！读图能力很扎实。":"모두 맞습니다! 도면 읽기가 단단합니다.","不错，回看错题对应的章节巩固一下。":"좋습니다. 틀린 문제에 해당하는 단원을 다시 보며 다져 보십시오.","建议从第 04 节开始再复习一遍。":"04절부터 다시 복습하시기를 권합니다.",再测一次:"다시 풀기",'<div class="qcard"><div class="qn">QUESTION {0} / {1} · 得分 {2}</div>\n    <h3>{3}</h3>\n    <div class="opts">{4}</div>\n    {5}\n  </div>\n  <div class="acts" style="margin-top:14px">{6}{7}</div>\n  <div class="note">标记会同时出现在三维模型与左下角的地形图上，可以对照两者判断。</div>':`<div class="qcard"><div class="qn">QUESTION {0} / {1} · 점수 {2}</div>
    <h3>{3}</h3>
    <div class="opts">{4}</div>
    {5}
  </div>
  <div class="acts" style="margin-top:14px">{6}{7}</div>
  <div class="note">표시는 3차원 모형과 왼쪽 아래 지형도에 함께 나타나므로, 둘을 대조하여 판단할 수 있습니다.</div>`,回答正确:"정답","答案：":"정답:",下一题:"다음 문제",查看成绩:"성적 보기",在三维中查看:"3D로 보기",'<div class="bar" style="background:linear-gradient(to top,{0})"></div><div class="ticks">{1}</div><div class="cap">SLOPE 坡度</div>':'<div class="bar" style="background:linear-gradient(to top,{0})"></div><div class="ticks">{1}</div><div class="cap">SLOPE 경사</div>','<div class="bar" style="background:linear-gradient(to top,{0})"></div><div class="ticks">{1}</div><div class="cap">ELEVATION 海拔 m</div>':'<div class="bar" style="background:linear-gradient(to top,{0})"></div><div class="ticks">{1}</div><div class="cap">ELEVATION 해발 m</div>','<div class="navh">CHAPTERS · 章节</div>':'<div class="navh">CHAPTERS · 단원</div>','<div class="navf"><kbd>←</kbd> <kbd>→</kbd> 切换章节<br><kbd>R</kbd> 重置视角　<kbd>F</kbd> 全屏</div>':'<div class="navf"><kbd>←</kbd> <kbd>→</kbd> 단원 전환<br><kbd>R</kbd> 시점 초기화　<kbd>F</kbd> 전체 화면</div>',"海拔 <b>{0} m</b><br>坡度 <b>{1}°</b>":"해발 <b>{0} m</b><br>경사 <b>{1}°</b>"};export{l as default};

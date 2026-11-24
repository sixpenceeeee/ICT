/*! WeduLab © WY. 本站免费，未授权任何商业使用，禁止转卖与改名发布 · Free to use, not licensed for commercial use. https://wedulab.com/LICENSE.txt */
const l={等高线:"等高線","等高线地形 · 三维教学演示":"等高線地形 · 三維教學演示","上一节 (←)":"上一節 (←)","下一节 (→)":"下一節 (→)",重置视角:"重置視角",视角:"視角","课堂模式：放大舞台与讲解文字，收起课题列表":"課堂模式：放大舞台與講解文字，收起課題列表",大屏:"大螢幕",全屏:"全屏",等高线地形图:"等高線地形圖",拖动绘制剖面线:"拖動繪製剖面線",放大:"放大",悬停读取海拔:"懸停讀取海拔","比例 1:50 000":"比例 1:50 000",关闭:"關閉","VIEW · 显示设置":"VIEW · 顯示設置",等高距:"等高距",地表:"地表",实景:"實景",分层设色:"分層設色",坡度:"坡度",垂直夸张:"垂直誇張",阶梯模型:"階梯模型",地貌标注:"地貌標註",投影底图:"投影底圖",河湖:"河湖",植被:"植被",云影:"雲影",自动旋转:"自動旋轉",主峰:"主峰",山顶:"山頂",中峰:"中峰",东峰:"東峰",鞍部:"鞍部",山脊:"山脊",山谷:"山谷",陡崖:"陡崖",盆地:"盆地",孤丘:"孤丘","WEDULAB   ·   等高线地形模型   ·   比例尺 1 : 50 000   ·   8 km × 8 km":"WEDULAB   ·   等高線地形模型   ·   比例尺 1 : 50 000   ·   8 km × 8 km","等高距 {0} m":"等高距 {0} m","海拔 <b>{0}</b> m · 坡度 <b>{1}°</b>":"海拔 <b>{0}</b> m · 坡度 <b>{1}°</b>","A、B 不可通视":"A、B 不可通視","A、B 可通视":"A、B 可通視","长 {0} km · 最高 {1} m · 最低 {2} m · 垂直夸张 ×{3}":"長 {0} km · 最高 {1} m · 最低 {2} m · 垂直誇張 ×{3}","等高面 {0} m":"等高面 {0} m","海平面 0 m":"海平面 0 m",海拔:"海拔",相对高度:"相對高度",穿越山脉:"穿越山脈",横切两条河谷:"橫切兩條河谷",纵贯山脊:"縱貫山脊",穿过盆地:"穿過盆地",穿过断层崖:"穿過斷層崖","主峰—中峰":"主峰—中峰",认识等高线地形图:"認識等高線地形圖",'\n      <p class="lead"><b>等高线</b>是地面上海拔相同的各点连成的闭合曲线。把立体的地表“压”成平面上的一圈圈线条，就能在一张纸上读出山的高低、坡的陡缓和地形的起伏。</p>\n      <div class="rule" data-k="THIS MODEL"><p>8 km × 8 km 虚拟山区<small>北部三座山峰连成东西向山脉，两条支流从鞍部南侧发源、在中南部汇合；东峰东南翼被断层切出一道陡崖；西南有盆地湖泊，南部还有一座孤丘。下方悬浮的是同一地区的等高线地形图。</small></p></div>\n      <div class="sec">操作</div>\n      <ul class="pts">\n        <li><b>拖动</b>旋转视角，<b>滚轮</b>缩放，<b>右键</b>平移。</li>\n        <li>鼠标<b>悬停地表</b>可读取该点海拔与坡度，左下角地形图同步显示位置。</li>\n        <li>在左下角地形图上<b>拖动</b>可绘制剖面线；<b>单击</b>可让镜头飞到该处。</li>\n        <li>键盘 <b>← →</b> 切换章节，适合投屏讲解。</li>\n      </ul>\n      <div class="sec">开始</div>\n      <div class="acts">{0}{1}</div>':`
      <p class="lead"><b>等高線</b>是地面上海拔相同的各點連成的閉合曲線。把立體的地表“壓”成平面上的一圈圈線條，就能在一張紙上讀出山的高低、坡的陡緩和地形的起伏。</p>
      <div class="rule" data-k="THIS MODEL"><p>8 km × 8 km 虛擬山區<small>北部三座山峰連成東西向山脈，兩條支流從鞍部南側發源、在中南部匯合；東峰東南翼被斷層切出一道陡崖；西南有盆地湖泊，南部還有一座孤丘。下方懸浮的是同一地區的等高線地形圖。</small></p></div>
      <div class="sec">操作</div>
      <ul class="pts">
        <li><b>拖動</b>旋轉視角，<b>滾輪</b>縮放，<b>右鍵</b>平移。</li>
        <li>鼠標<b>懸停地表</b>可讀取該點海拔與坡度，左下角地形圖同步顯示位置。</li>
        <li>在左下角地形圖上<b>拖動</b>可繪製剖面線；<b>單擊</b>可讓鏡頭飛到該處。</li>
        <li>鍵盤 <b>← →</b> 切換章節，適合投屏講解。</li>
      </ul>
      <div class="sec">開始</div>
      <div class="acts">{0}{1}</div>`,环绕观察:"環繞觀察",进入第一节:"進入第一節",等高线的形成:"等高線的形成",'\n      <p class="lead">用一组<b>间隔相等的水平面</b>去截切地表，每个水平面与地表的交线就是一条等高线；再把这些交线<b>垂直投影</b>到同一平面上，便得到等高线地形图。</p>\n      <div class="rng"><label>等高面海拔</label><input type="range" id="sliceR" min="0" max="950" step="1" value="{0}"><output id="sliceO">{1} m</output></div>\n      <div class="acts">\n        {2}{3}\n        {4}{5}\n      </div>\n      <div class="note">“<b>阶梯模型</b>”把每两条等高线之间的地表压平，就像把一层层等厚的硬纸板叠成山——这正是等高线的本质。</div>\n      <div class="sec">等高线的特征</div>\n      <ul class="pts">\n        <li><b>同线等高</b>：同一条等高线上各点的海拔相等。</li>\n        <li><b>同图等距</b>：同一幅图中，相邻等高线的高差（等高距）相同。</li>\n        <li><b>闭合曲线</b>：每条等高线都是闭合的，可能在图幅外闭合。</li>\n        <li><b>一般不相交</b>：只有在陡崖处才会重合。</li>\n      </ul>':`
      <p class="lead">用一組<b>間隔相等的水平面</b>去截切地表，每個水平面與地表的交線就是一條等高線；再把這些交線<b>垂直投影</b>到同一平面上，便得到等高線地形圖。</p>
      <div class="rng"><label>等高面海拔</label><input type="range" id="sliceR" min="0" max="950" step="1" value="{0}"><output id="sliceO">{1} m</output></div>
      <div class="acts">
        {2}{3}
        {4}{5}
      </div>
      <div class="note">“<b>階梯模型</b>”把每兩條等高線之間的地表壓平，就像把一層層等厚的硬紙板疊成山——這正是等高線的本質。</div>
      <div class="sec">等高線的特徵</div>
      <ul class="pts">
        <li><b>同線等高</b>：同一條等高線上各點的海拔相等。</li>
        <li><b>同圖等距</b>：同一幅圖中，相鄰等高線的高差（等高距）相同。</li>
        <li><b>閉合曲線</b>：每條等高線都是閉合的，可能在圖幅外閉合。</li>
        <li><b>一般不相交</b>：只有在陡崖處才會重合。</li>
      </ul>`,扫描切面:"掃描切面",投影到平面:"投影到平面",切除上方:"切除上方",海拔与相对高度:"海拔與相對高度",'\n      <p class="lead"><b>海拔</b>（绝对高度）是地面某点高出海平面的垂直距离；<b>相对高度</b>是两个地点之间的海拔差。</p>\n      <div class="rule" data-k="FORMULA"><p>相对高度 = 海拔高 − 海拔低</p></div>\n      <div class="kv">\n        <div><small>主峰海拔</small><b>{0}<i>m</i></b></div>\n        <div><small>东峰海拔</small><b>{1}<i>m</i></b></div>\n        <div class="hl"><small>主峰 − 东峰</small><b>{2}<i>m</i></b></div>\n        <div><small>主峰 − 鞍部</small><b>{3}<i>m</i></b></div>\n      </div>\n      <div class="sec">读图估算</div>\n      <div class="formula">(a − b) − d &lt; ΔH &lt; (a − b) + d<small>某点位于 a～a+d、另一点位于 b～b+d 两条等高线之间</small></div>\n      <div class="note">等高距 d = {4} m 时：主峰落在 {5}～{6} m，东峰落在 {7}～{8} m，两峰相对高度范围 <b>{9}～{10} m</b>，真实值 {11} m 在其中。</div>\n      <div class="acts" style="margin-top:14px">{12}</div>':`
      <p class="lead"><b>海拔</b>（絕對高度）是地面某點高出海平面的垂直距離；<b>相對高度</b>是兩個地點之間的海拔差。</p>
      <div class="rule" data-k="FORMULA"><p>相對高度 = 海拔高 − 海拔低</p></div>
      <div class="kv">
        <div><small>主峰海拔</small><b>{0}<i>m</i></b></div>
        <div><small>東峰海拔</small><b>{1}<i>m</i></b></div>
        <div class="hl"><small>主峰 − 東峰</small><b>{2}<i>m</i></b></div>
        <div><small>主峰 − 鞍部</small><b>{3}<i>m</i></b></div>
      </div>
      <div class="sec">讀圖估算</div>
      <div class="formula">(a − b) − d &lt; ΔH &lt; (a − b) + d<small>某點位於 a～a+d、另一點位於 b～b+d 兩條等高線之間</small></div>
      <div class="note">等高距 d = {4} m 時：主峰落在 {5}～{6} m，東峰落在 {7}～{8} m，兩峰相對高度範圍 <b>{9}～{10} m</b>，真實值 {11} m 在其中。</div>
      <div class="acts" style="margin-top:14px">{12}</div>`,显示海平面:"顯示海平面",等高距与坡度:"等高距與坡度",'\n      <p class="lead">相邻两条等高线之间的高差叫<b>等高距</b>。在同一幅图中，等高线越<b>密集</b>，坡度越陡；越<b>稀疏</b>，坡度越缓。</p>\n      <div class="rule" data-k="MNEMONIC"><p>密陡 · 疏缓<small>水平距离越短、升高同样的等高距，坡就越陡。</small></p></div>\n      <div class="sec">等高距</div>\n      <div class="seg" id="segInt2">{0}</div>\n      <div class="note">等高距越小，线条越多，地形表达越细致；较大的等高距只保留大致轮廓。每隔 4 条加粗的一条叫<b>计曲线</b>（本图为 {1} m 的整倍数）。</div>\n      <div class="sec">对比</div>\n      <div class="acts">{2}{3}{4}</div>\n      <div class="note">开启坡度着色后，蓝绿为缓坡、橙红为陡坡。把鼠标移到地表，对照左下角地形图上线条的疏密。</div>':`
      <p class="lead">相鄰兩條等高線之間的高差叫<b>等高距</b>。在同一幅圖中，等高線越<b>密集</b>，坡度越陡；越<b>稀疏</b>，坡度越緩。</p>
      <div class="rule" data-k="MNEMONIC"><p>密陡 · 疏緩<small>水平距離越短、升高同樣的等高距，坡就越陡。</small></p></div>
      <div class="sec">等高距</div>
      <div class="seg" id="segInt2">{0}</div>
      <div class="note">等高距越小，線條越多，地形表達越細緻；較大的等高距只保留大致輪廓。每隔 4 條加粗的一條叫<b>計曲線</b>（本圖為 {1} m 的整倍數）。</div>
      <div class="sec">對比</div>
      <div class="acts">{2}{3}{4}</div>
      <div class="note">開啟坡度著色後，藍綠為緩坡、橙紅為陡坡。把鼠標移到地表，對照左下角地形圖上線條的疏密。</div>`,坡度着色:"坡度著色",看最陡处:"看最陡處",看缓坡:"看緩坡",山顶与盆地:"山頂與盆地",'\n      <p class="lead">两者都表现为一组<b>闭合等高线</b>。数值<b>内高外低</b>为山顶，<b>内低外高</b>为盆地（洼地）。</p>\n      <div class="rule" data-k="MNEMONIC"><p>内高外低 → 山顶<br>内低外高 → 盆地</p></div>\n      <div class="kv"><div class="hl"><small>主峰海拔</small><b>{0}<i>m</i></b></div><div><small>盆地最低处</small><b>{1}<i>m</i></b></div></div>\n      <div class="sec">示坡线</div>\n      <ul class="pts">\n        <li>垂直于等高线的短线，<b>指向海拔较低的一侧</b>。</li>\n        <li>山顶的示坡线画在闭合线<b>外侧</b>，盆地的画在<b>内侧</b>——在左下角地形图中可以看到。</li>\n      </ul>\n      <div class="acts" style="margin-top:14px">{2}{3}{4}{5}{6}</div>':`
      <p class="lead">兩者都表現為一組<b>閉合等高線</b>。數值<b>內高外低</b>為山頂，<b>內低外高</b>為盆地（窪地）。</p>
      <div class="rule" data-k="MNEMONIC"><p>內高外低 → 山頂<br>內低外高 → 盆地</p></div>
      <div class="kv"><div class="hl"><small>主峰海拔</small><b>{0}<i>m</i></b></div><div><small>盆地最低處</small><b>{1}<i>m</i></b></div></div>
      <div class="sec">示坡線</div>
      <ul class="pts">
        <li>垂直於等高線的短線，<b>指向海拔較低的一側</b>。</li>
        <li>山頂的示坡線畫在閉合線<b>外側</b>，盆地的畫在<b>內側</b>——在左下角地形圖中可以看到。</li>
      </ul>
      <div class="acts" style="margin-top:14px">{2}{3}{4}{5}{6}</div>`,看主峰:"看主峰",看东峰:"看東峰",看孤丘:"看孤丘",看盆地:"看盆地",盆地剖面:"盆地剖面",山脊与山谷:"山脊與山谷",'\n      <p class="lead">等高线向同一方向弯曲时：弯曲部分<b>凸向低处</b>为山脊，<b>凸向高处</b>为山谷。</p>\n      <div class="rule" data-k="MNEMONIC"><p>凸低为脊 · 凸高为谷</p></div>\n      <ul class="pts">\n        <li><b>山脊线</b>（金色）是<b>分水线</b>：雨水沿它向两侧分流。</li>\n        <li><b>山谷线</b>是<b>集水线</b>，河流多发育在山谷中（蓝色河流）。</li>\n        <li>河流的流向与山谷处等高线的<b>凸出方向相反</b>；本图两条支流都发源于北部鞍部，<b>自北向南</b>流，在中南部<b>汇合</b>。</li>\n      </ul>\n      <div class="acts" style="margin-top:14px">{0}{1}{2}</div>\n      <div class="sec">剖面对比</div>\n      <div class="acts">{3}</div>':`
      <p class="lead">等高線向同一方向彎曲時：彎曲部分<b>凸向低處</b>為山脊，<b>凸向高處</b>為山谷。</p>
      <div class="rule" data-k="MNEMONIC"><p>凸低為脊 · 凸高為谷</p></div>
      <ul class="pts">
        <li><b>山脊線</b>（金色）是<b>分水線</b>：雨水沿它向兩側分流。</li>
        <li><b>山谷線</b>是<b>集水線</b>，河流多發育在山谷中（藍色河流）。</li>
        <li>河流的流向與山谷處等高線的<b>凸出方向相反</b>；本圖兩條支流都發源於北部鞍部，<b>自北向南</b>流，在中南部<b>匯合</b>。</li>
      </ul>
      <div class="acts" style="margin-top:14px">{0}{1}{2}</div>
      <div class="sec">剖面對比</div>
      <div class="acts">{3}</div>`,看山脊:"看山脊",看山谷:"看山谷",山脊线:"山脊線",'\n      <p class="lead"><b>鞍部</b>是相邻两个山顶之间相对低洼的部位，形似马鞍。在图上表现为<b>两组闭合等高线之间</b>的部分。</p>\n      <div class="rule" data-k="FEATURE"><p>两山夹一低<small>比两侧山顶低，又比两侧山谷高。</small></p></div>\n      <div class="kv">\n        <div class="hl"><small>鞍部海拔</small><b>{0}<i>m</i></b></div>\n        <div><small>比主峰低</small><b>{1}<i>m</i></b></div>\n      </div>\n      <div class="note">本图山脉上有<b>两个鞍部</b>：主峰—中峰之间、中峰—东峰之间。鞍部是翻越山岭最省力的位置（常称“垭口”），也是修建翻山公路的首选；它常是山谷的源头——图中两条支流就发源于这两个鞍部南侧。</div>\n      <div class="acts" style="margin-top:14px">{2}{3}{4}</div>':`
      <p class="lead"><b>鞍部</b>是相鄰兩個山頂之間相對低窪的部位，形似馬鞍。在圖上表現為<b>兩組閉合等高線之間</b>的部分。</p>
      <div class="rule" data-k="FEATURE"><p>兩山夾一低<small>比兩側山頂低，又比兩側山谷高。</small></p></div>
      <div class="kv">
        <div class="hl"><small>鞍部海拔</small><b>{0}<i>m</i></b></div>
        <div><small>比主峰低</small><b>{1}<i>m</i></b></div>
      </div>
      <div class="note">本圖山脈上有<b>兩個鞍部</b>：主峰—中峰之間、中峰—東峰之間。鞍部是翻越山嶺最省力的位置（常稱“埡口”），也是修建翻山公路的首選；它常是山谷的源頭——圖中兩條支流就發源於這兩個鞍部南側。</div>
      <div class="acts" style="margin-top:14px">{2}{3}{4}</div>`,"主峰—中峰鞍部":"主峰—中峰鞍部","中峰—东峰鞍部":"中峰—東峰鞍部",'\n      <p class="lead">多条等高线在某处<b>重合</b>的地方是陡崖。图上常用专门的陡崖符号表示，短齿指向崖下低处。本图<b>东峰</b>的东南翼被一条东北—西南走向的<b>断层</b>切断，下降盘一侧沉落，留下高耸的<b>断层崖</b>：崖高在中段最大，向两端逐渐消失，等高线也只在中段重合。</p>\n      <div class="formula">(n − 1)·d ≤ ΔH &lt; (n + 1)·d<small>n：重合的等高线条数　d：等高距</small></div>\n      <div class="kv">\n        <div><small>等高距 d</small><b>{0}<i>m</i></b></div>\n        <div><small>重合条数 n</small><b>{1}</b></div>\n        <div class="hl full"><small>陡崖相对高度范围</small><b>{2} ≤ ΔH &lt; {3}<i>m</i></b></div>\n      </div>\n      <div class="note">崖顶海拔：{4} ≤ H顶 &lt; {5} m；崖底海拔：{6} &lt; H底 ≤ {7} m。<br>本模型实际崖高约 <b>{8} m</b>，切换等高距看看 n 和范围怎样变化。</div>\n      <div class="acts" style="margin-top:14px">{9}{10}</div>':`
      <p class="lead">多條等高線在某處<b>重合</b>的地方是陡崖。圖上常用專門的陡崖符號表示，短齒指向崖下低處。本圖<b>東峰</b>的東南翼被一條東北—西南走向的<b>斷層</b>切斷，下降盤一側沉落，留下高聳的<b>斷層崖</b>：崖高在中段最大，向兩端逐漸消失，等高線也只在中段重合。</p>
      <div class="formula">(n − 1)·d ≤ ΔH &lt; (n + 1)·d<small>n：重合的等高線條數　d：等高距</small></div>
      <div class="kv">
        <div><small>等高距 d</small><b>{0}<i>m</i></b></div>
        <div><small>重合條數 n</small><b>{1}</b></div>
        <div class="hl full"><small>陡崖相對高度範圍</small><b>{2} ≤ ΔH &lt; {3}<i>m</i></b></div>
      </div>
      <div class="note">崖頂海拔：{4} ≤ H頂 &lt; {5} m；崖底海拔：{6} &lt; H底 ≤ {7} m。<br>本模型實際崖高約 <b>{8} m</b>，切換等高距看看 n 和範圍怎樣變化。</div>
      <div class="acts" style="margin-top:14px">{9}{10}</div>`,看陡崖:"看陡崖",'\n      <p class="lead">剖面图反映沿某条直线方向的地势起伏。在地形图上确定剖面线，找出它与各等高线的<b>交点</b>，按比例标出交点海拔，再用平滑曲线连接。</p>\n      <ol class="steps"><li><i>01</i>定剖面线</li><li><i>02</i>找交点</li><li><i>03</i>定海拔</li><li><i>04</i>连曲线</li></ol>\n      <div class="note">剖面图中的金色小点，就是剖面线与各条等高线的交点。<br>在左下角地形图上<b>拖动</b>即可画出任意剖面。</div>\n      <div class="sec">通视判断</div>\n      <div class="note">从 A 点看 B 点，若两点连线被中间凸起的地形挡住，就<b>不能通视</b>；凸坡挡视线，凹坡则可以看到。</div>\n      <div class="sec">预设剖面</div>\n      <div class="acts">{0}</div>':`
      <p class="lead">剖面圖反映沿某條直線方向的地勢起伏。在地形圖上確定剖面線，找出它與各等高線的<b>交點</b>，按比例標出交點海拔，再用平滑曲線連接。</p>
      <ol class="steps"><li><i>01</i>定剖面線</li><li><i>02</i>找交點</li><li><i>03</i>定海拔</li><li><i>04</i>連曲線</li></ol>
      <div class="note">剖面圖中的金色小點，就是剖面線與各條等高線的交點。<br>在左下角地形圖上<b>拖動</b>即可畫出任意剖面。</div>
      <div class="sec">通視判斷</div>
      <div class="note">從 A 點看 B 點，若兩點連線被中間凸起的地形擋住，就<b>不能通視</b>；凸坡擋視線，凹坡則可以看到。</div>
      <div class="sec">預設剖面</div>
      <div class="acts">{0}</div>`,随堂检测:"隨堂檢測","闪烁标记处是哪种地形部位？":"閃爍標記處是哪種地形部位？","一组闭合等高线，数值内高外低。":"一組閉合等高線，數值內高外低。","等高线弯曲部分凸向低处。":"等高線彎曲部分凸向低處。","等高线弯曲部分凸向高处，谷底发育河流。":"等高線彎曲部分凸向高處，谷底發育河流。","位于两个山顶之间的相对低处。":"位於兩個山頂之間的相對低處。","多条等高线在此重合。":"多條等高線在此重合。","闭合等高线，数值内低外高。":"閉合等高線，數值內低外高。","东侧陡崖处有 {0} 条等高线重合，等高距为 {1} m，陡崖的相对高度范围是？":"東側陡崖處有 {0} 條等高線重合，等高距為 {1} m，陡崖的相對高度範圍是？","图中河流大致的流向是？":"圖中河流大致的流向是？",自北向南:"自北向南",自南向北:"自南向北",自西向东:"自西向東",自东向西:"自東向西","两条支流都发源于北部鞍部南侧，山谷处等高线凸向北（高处），河流流向与凸出方向相反，向南汇合后流出图幅。":"兩條支流都發源於北部鞍部南側，山谷處等高線凸向北（高處），河流流向與凸出方向相反，向南匯合後流出圖幅。","全对！读图能力很扎实。":"全對！讀圖能力很紮實。","不错，回看错题对应的章节巩固一下。":"不錯，回看錯題對應的章節鞏固一下。","建议从第 04 节开始再复习一遍。":"建議從第 04 節開始再複習一遍。",再测一次:"再測一次",'<div class="qcard"><div class="qn">QUESTION {0} / {1} · 得分 {2}</div>\n    <h3>{3}</h3>\n    <div class="opts">{4}</div>\n    {5}\n  </div>\n  <div class="acts" style="margin-top:14px">{6}{7}</div>\n  <div class="note">标记会同时出现在三维模型与左下角的地形图上，可以对照两者判断。</div>':`<div class="qcard"><div class="qn">QUESTION {0} / {1} · 得分 {2}</div>
    <h3>{3}</h3>
    <div class="opts">{4}</div>
    {5}
  </div>
  <div class="acts" style="margin-top:14px">{6}{7}</div>
  <div class="note">標記會同時出現在三維模型與左下角的地形圖上，可以對照兩者判斷。</div>`,回答正确:"回答正確","答案：":"答案：",下一题:"下一題",查看成绩:"查看成績",在三维中查看:"在三維中查看",'<div class="bar" style="background:linear-gradient(to top,{0})"></div><div class="ticks">{1}</div><div class="cap">SLOPE 坡度</div>':'<div class="bar" style="background:linear-gradient(to top,{0})"></div><div class="ticks">{1}</div><div class="cap">SLOPE 坡度</div>','<div class="bar" style="background:linear-gradient(to top,{0})"></div><div class="ticks">{1}</div><div class="cap">ELEVATION 海拔 m</div>':'<div class="bar" style="background:linear-gradient(to top,{0})"></div><div class="ticks">{1}</div><div class="cap">ELEVATION 海拔 m</div>','<div class="navh">CHAPTERS · 章节</div>':'<div class="navh">CHAPTERS · 章節</div>','<div class="navf"><kbd>←</kbd> <kbd>→</kbd> 切换章节<br><kbd>R</kbd> 重置视角　<kbd>F</kbd> 全屏</div>':'<div class="navf"><kbd>←</kbd> <kbd>→</kbd> 切換章節<br><kbd>R</kbd> 重置視角　<kbd>F</kbd> 全屏</div>',"海拔 <b>{0} m</b><br>坡度 <b>{1}°</b>":"海拔 <b>{0} m</b><br>坡度 <b>{1}°</b>"};export{l as default};

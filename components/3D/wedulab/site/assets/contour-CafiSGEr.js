/*! WeduLab © WY. 本站免费，未授权任何商业使用，禁止转卖与改名发布 · Free to use, not licensed for commercial use. https://wedulab.com/LICENSE.txt */
const l={等高线:"等高線","等高线地形 · 三维教学演示":"等高線地形 · 三次元授業デモ","上一节 (←)":"前の節 (←)","下一节 (→)":"次の節 (→)",重置视角:"視点を戻す",视角:"視点","课堂模式：放大舞台与讲解文字，收起课题列表":"教室モード：舞台と解説の文字を拡大し、課題リストを非表示にする",大屏:"大画面",全屏:"全画面",等高线地形图:"等高線地形図",拖动绘制剖面线:"ドラッグして断面線を描く",放大:"拡大",悬停读取海拔:"重ねると標高を表示","比例 1:50 000":"縮尺 1:50 000",关闭:"閉じる","VIEW · 显示设置":"VIEW · 表示設定",等高距:"等高線間隔",地表:"地表",实景:"実景",分层设色:"段彩",坡度:"傾斜",垂直夸张:"鉛直誇張",阶梯模型:"階段モデル",地貌标注:"地形の注記",投影底图:"投影の基図",河湖:"河川・湖",植被:"植生",云影:"雲の影",自动旋转:"自動回転",主峰:"主峰",山顶:"山頂",中峰:"中峰",东峰:"東峰",鞍部:"鞍部",山脊:"尾根",山谷:"谷",陡崖:"崖",盆地:"盆地",孤丘:"孤立丘","WEDULAB   ·   等高线地形模型   ·   比例尺 1 : 50 000   ·   8 km × 8 km":"WEDULAB   ·   等高線地形モデル   ·   縮尺 1 : 50 000   ·   8 km × 8 km","等高距 {0} m":"等高線間隔 {0} m","海拔 <b>{0}</b> m · 坡度 <b>{1}°</b>":"標高 <b>{0}</b> m · 傾斜 <b>{1}°</b>","A、B 不可通视":"A、B は見通せない","A、B 可通视":"A、B は見通せる","长 {0} km · 最高 {1} m · 最低 {2} m · 垂直夸张 ×{3}":"長さ {0} km · 最高 {1} m · 最低 {2} m · 鉛直誇張 ×{3}","等高面 {0} m":"等高面 {0} m","海平面 0 m":"海面 0 m",海拔:"標高",相对高度:"比高",穿越山脉:"山脈を横断",横切两条河谷:"二つの谷を横断",纵贯山脊:"尾根を縦断",穿过盆地:"盆地を横断",穿过断层崖:"断層崖を横断","主峰—中峰":"主峰—中峰",认识等高线地形图:"等高線地形図を知る",'\n      <p class="lead"><b>等高线</b>是地面上海拔相同的各点连成的闭合曲线。把立体的地表“压”成平面上的一圈圈线条，就能在一张纸上读出山的高低、坡的陡缓和地形的起伏。</p>\n      <div class="rule" data-k="THIS MODEL"><p>8 km × 8 km 虚拟山区<small>北部三座山峰连成东西向山脉，两条支流从鞍部南侧发源、在中南部汇合；东峰东南翼被断层切出一道陡崖；西南有盆地湖泊，南部还有一座孤丘。下方悬浮的是同一地区的等高线地形图。</small></p></div>\n      <div class="sec">操作</div>\n      <ul class="pts">\n        <li><b>拖动</b>旋转视角，<b>滚轮</b>缩放，<b>右键</b>平移。</li>\n        <li>鼠标<b>悬停地表</b>可读取该点海拔与坡度，左下角地形图同步显示位置。</li>\n        <li>在左下角地形图上<b>拖动</b>可绘制剖面线；<b>单击</b>可让镜头飞到该处。</li>\n        <li>键盘 <b>← →</b> 切换章节，适合投屏讲解。</li>\n      </ul>\n      <div class="sec">开始</div>\n      <div class="acts">{0}{1}</div>':`
      <p class="lead"><b>等高線</b>は、地表面で標高が等しい点をつないだ閉曲線です。立体の地表を、平面上の何重もの線に「押しつぶす」と、一枚の紙の上で山の高低、斜面の緩急、地形の起伏が読み取れます。</p>
      <div class="rule" data-k="THIS MODEL"><p>8 km × 8 km の仮想山地<small>北部では三つの峰が東西の山脈につながり、二つの支流が鞍部の南側から発して中南部で合流します。東峰の南東側は断層で断崖になり、南西には盆地の湖、南部には孤立丘があります。下に浮かんでいるのは、同じ地域の等高線地形図です。</small></p></div>
      <div class="sec">操作</div>
      <ul class="pts">
        <li><b>ドラッグすると</b>視点が回転し、<b>ホイールで</b>拡大縮小し、<b>右クリックで</b>平行移動します。</li>
        <li>マウスを<b>地表に重ねると</b>、その点の標高と傾斜が読め、左下の地形図にも位置が同時に表示されます。</li>
        <li>左下の地形図で<b>ドラッグすると</b>断面線を引けます。<b>クリックすると</b>、カメラがその場所へ飛びます。</li>
        <li>キーボード <b>← →</b> で章を切り替えます。投影して説明するのに向いています。</li>
      </ul>
      <div class="sec">開始</div>
      <div class="acts">{0}{1}</div>`,环绕观察:"周囲から観察",进入第一节:"第1節へ進む",等高线的形成:"等高線のでき方",'\n      <p class="lead">用一组<b>间隔相等的水平面</b>去截切地表，每个水平面与地表的交线就是一条等高线；再把这些交线<b>垂直投影</b>到同一平面上，便得到等高线地形图。</p>\n      <div class="rng"><label>等高面海拔</label><input type="range" id="sliceR" min="0" max="950" step="1" value="{0}"><output id="sliceO">{1} m</output></div>\n      <div class="acts">\n        {2}{3}\n        {4}{5}\n      </div>\n      <div class="note">“<b>阶梯模型</b>”把每两条等高线之间的地表压平，就像把一层层等厚的硬纸板叠成山——这正是等高线的本质。</div>\n      <div class="sec">等高线的特征</div>\n      <ul class="pts">\n        <li><b>同线等高</b>：同一条等高线上各点的海拔相等。</li>\n        <li><b>同图等距</b>：同一幅图中，相邻等高线的高差（等高距）相同。</li>\n        <li><b>闭合曲线</b>：每条等高线都是闭合的，可能在图幅外闭合。</li>\n        <li><b>一般不相交</b>：只有在陡崖处才会重合。</li>\n      </ul>':`
      <p class="lead">一組の<b>間隔の等しい水平面</b>で地表を切ると、各水平面と地表との交線が一本の等高線になります。これらの交線を<b>鉛直に投影し</b>同じ平面に落とすと、等高線地形図が得られます。</p>
      <div class="rng"><label>等高面の標高</label><input type="range" id="sliceR" min="0" max="950" step="1" value="{0}"><output id="sliceO">{1} m</output></div>
      <div class="acts">
        {2}{3}
        {4}{5}
      </div>
      <div class="note">“<b>階段モデル</b>」は、隣り合う等高線のあいだの地表を平らに押しつぶしたもので、同じ厚さの厚紙を重ねて山を作るのと同じです。これが等高線の本質です。</div>
      <div class="sec">等高線の特徴</div>
      <ul class="pts">
        <li><b>同一線は同一高度</b>：同じ等高線上の各点の標高は等しいです。</li>
        <li><b>同一図は同一間隔</b>：同じ図では、隣り合う等高線の高度差（等高線間隔）は同じです。</li>
        <li><b>閉曲線</b>：等高線はどれも閉じており、図郭の外で閉じることもあります。</li>
        <li><b>ふつうは交わらない</b>：重なるのは断崖のところだけです。</li>
      </ul>`,扫描切面:"断面を走査",投影到平面:"平面へ投影",切除上方:"上部を切り取る",海拔与相对高度:"標高と比高",'\n      <p class="lead"><b>海拔</b>（绝对高度）是地面某点高出海平面的垂直距离；<b>相对高度</b>是两个地点之间的海拔差。</p>\n      <div class="rule" data-k="FORMULA"><p>相对高度 = 海拔高 − 海拔低</p></div>\n      <div class="kv">\n        <div><small>主峰海拔</small><b>{0}<i>m</i></b></div>\n        <div><small>东峰海拔</small><b>{1}<i>m</i></b></div>\n        <div class="hl"><small>主峰 − 东峰</small><b>{2}<i>m</i></b></div>\n        <div><small>主峰 − 鞍部</small><b>{3}<i>m</i></b></div>\n      </div>\n      <div class="sec">读图估算</div>\n      <div class="formula">(a − b) − d &lt; ΔH &lt; (a − b) + d<small>某点位于 a～a+d、另一点位于 b～b+d 两条等高线之间</small></div>\n      <div class="note">等高距 d = {4} m 时：主峰落在 {5}～{6} m，东峰落在 {7}～{8} m，两峰相对高度范围 <b>{9}～{10} m</b>，真实值 {11} m 在其中。</div>\n      <div class="acts" style="margin-top:14px">{12}</div>':`
      <p class="lead"><b>標高</b>（絶対高度）は、地表のある点から海面までの鉛直距離です。<b>比高</b>は、二つの地点の標高の差です。</p>
      <div class="rule" data-k="FORMULA"><p>比高 = 高いほうの標高 − 低いほうの標高</p></div>
      <div class="kv">
        <div><small>主峰の標高</small><b>{0}<i>m</i></b></div>
        <div><small>東峰の標高</small><b>{1}<i>m</i></b></div>
        <div class="hl"><small>主峰 − 東峰</small><b>{2}<i>m</i></b></div>
        <div><small>主峰 − 鞍部</small><b>{3}<i>m</i></b></div>
      </div>
      <div class="sec">図から見積もる</div>
      <div class="formula">(a − b) − d &lt; ΔH &lt; (a − b) + d<small>ある点は a～a+d、もう一つの点は b～b+d の二本の等高線のあいだにあります</small></div>
      <div class="note">等高線間隔 d = {4} m のとき、主峰は {5}～{6} m、東峰は {7}～{8} m にあり、二峰の比高の範囲は <b>{9}～{10} m</b>、真の値 {11} m はその中にあります。</div>
      <div class="acts" style="margin-top:14px">{12}</div>`,显示海平面:"海面を表示",等高距与坡度:"等高線間隔と傾斜",'\n      <p class="lead">相邻两条等高线之间的高差叫<b>等高距</b>。在同一幅图中，等高线越<b>密集</b>，坡度越陡；越<b>稀疏</b>，坡度越缓。</p>\n      <div class="rule" data-k="MNEMONIC"><p>密陡 · 疏缓<small>水平距离越短、升高同样的等高距，坡就越陡。</small></p></div>\n      <div class="sec">等高距</div>\n      <div class="seg" id="segInt2">{0}</div>\n      <div class="note">等高距越小，线条越多，地形表达越细致；较大的等高距只保留大致轮廓。每隔 4 条加粗的一条叫<b>计曲线</b>（本图为 {1} m 的整倍数）。</div>\n      <div class="sec">对比</div>\n      <div class="acts">{2}{3}{4}</div>\n      <div class="note">开启坡度着色后，蓝绿为缓坡、橙红为陡坡。把鼠标移到地表，对照左下角地形图上线条的疏密。</div>':`
      <p class="lead">隣り合う二本の等高線の高度差を<b>等高線間隔</b>といいます。同じ図では、等高線が<b>密</b>なほど傾斜は急で、<b>疎</b>なほど傾斜は緩やかです。</p>
      <div class="rule" data-k="MNEMONIC"><p>密は急 · 疎は緩<small>水平距離が短いほど、同じ等高線間隔を上がる斜面は急になります。</small></p></div>
      <div class="sec">等高線間隔</div>
      <div class="seg" id="segInt2">{0}</div>
      <div class="note">等高線間隔が小さいほど線は多くなり、地形は細かく表されます。大きい間隔では大まかな形だけが残ります。4本おきに太くした線を<b>計曲線</b>といいます（この図では {1} m の整数倍です）。</div>
      <div class="sec">比べる</div>
      <div class="acts">{2}{3}{4}</div>
      <div class="note">傾斜の色分けをオンにすると、青緑が緩斜面、橙赤が急斜面です。マウスを地表へ移し、左下の地形図の線の粗密と見比べてください。</div>`,坡度着色:"傾斜で着色",看最陡处:"最も急な所を見る",看缓坡:"緩斜面を見る",山顶与盆地:"山頂と盆地",'\n      <p class="lead">两者都表现为一组<b>闭合等高线</b>。数值<b>内高外低</b>为山顶，<b>内低外高</b>为盆地（洼地）。</p>\n      <div class="rule" data-k="MNEMONIC"><p>内高外低 → 山顶<br>内低外高 → 盆地</p></div>\n      <div class="kv"><div class="hl"><small>主峰海拔</small><b>{0}<i>m</i></b></div><div><small>盆地最低处</small><b>{1}<i>m</i></b></div></div>\n      <div class="sec">示坡线</div>\n      <ul class="pts">\n        <li>垂直于等高线的短线，<b>指向海拔较低的一侧</b>。</li>\n        <li>山顶的示坡线画在闭合线<b>外侧</b>，盆地的画在<b>内侧</b>——在左下角地形图中可以看到。</li>\n      </ul>\n      <div class="acts" style="margin-top:14px">{2}{3}{4}{5}{6}</div>':`
      <p class="lead">どちらも一組の<b>閉じた等高線</b>として現れます。数値が<b>内が高く外が低い</b>なら山頂、<b>内が低く外が高い</b>なら盆地（くぼ地）です。</p>
      <div class="rule" data-k="MNEMONIC"><p>内高外低 → 山頂<br>内低外高 → 盆地</p></div>
      <div class="kv"><div class="hl"><small>主峰の標高</small><b>{0}<i>m</i></b></div><div><small>盆地の最低点</small><b>{1}<i>m</i></b></div></div>
      <div class="sec">ケバ（傾斜方向線）</div>
      <ul class="pts">
        <li>等高線に垂直な短い線で、<b>標高の低い側を指します</b>。</li>
        <li>山頂ではケバを閉じた線の<b>外側</b>に、盆地では<b>内側</b>に描きます。左下の地形図で確認できます。</li>
      </ul>
      <div class="acts" style="margin-top:14px">{2}{3}{4}{5}{6}</div>`,看主峰:"主峰を見る",看东峰:"東峰を見る",看孤丘:"孤立丘を見る",看盆地:"盆地を見る",盆地剖面:"盆地の断面",山脊与山谷:"尾根と谷",'\n      <p class="lead">等高线向同一方向弯曲时：弯曲部分<b>凸向低处</b>为山脊，<b>凸向高处</b>为山谷。</p>\n      <div class="rule" data-k="MNEMONIC"><p>凸低为脊 · 凸高为谷</p></div>\n      <ul class="pts">\n        <li><b>山脊线</b>（金色）是<b>分水线</b>：雨水沿它向两侧分流。</li>\n        <li><b>山谷线</b>是<b>集水线</b>，河流多发育在山谷中（蓝色河流）。</li>\n        <li>河流的流向与山谷处等高线的<b>凸出方向相反</b>；本图两条支流都发源于北部鞍部，<b>自北向南</b>流，在中南部<b>汇合</b>。</li>\n      </ul>\n      <div class="acts" style="margin-top:14px">{0}{1}{2}</div>\n      <div class="sec">剖面对比</div>\n      <div class="acts">{3}</div>':`
      <p class="lead">等高線が同じ向きに曲がるとき、曲がった部分が<b>低い側へ凸</b>なら尾根、<b>高い側へ凸</b>なら谷です。</p>
      <div class="rule" data-k="MNEMONIC"><p>低へ凸は尾根 · 高へ凸は谷</p></div>
      <ul class="pts">
        <li><b>尾根線</b>（金色）は<b>分水界</b>です。雨水はこれに沿って両側へ分かれます。</li>
        <li><b>谷線</b>は<b>集水線</b>で、川は谷に沿ってできやすいです（青い川）。</li>
        <li>川の流向は、谷の等高線の<b>凸の向きと逆</b>です。この図の二つの支流はどちらも北部の鞍部に源があり、<b>北から南へ</b>流れ、中南部で<b>合流します</b>。</li>
      </ul>
      <div class="acts" style="margin-top:14px">{0}{1}{2}</div>
      <div class="sec">断面の比較</div>
      <div class="acts">{3}</div>`,看山脊:"尾根を見る",看山谷:"谷を見る",山脊线:"尾根線",'\n      <p class="lead"><b>鞍部</b>是相邻两个山顶之间相对低洼的部位，形似马鞍。在图上表现为<b>两组闭合等高线之间</b>的部分。</p>\n      <div class="rule" data-k="FEATURE"><p>两山夹一低<small>比两侧山顶低，又比两侧山谷高。</small></p></div>\n      <div class="kv">\n        <div class="hl"><small>鞍部海拔</small><b>{0}<i>m</i></b></div>\n        <div><small>比主峰低</small><b>{1}<i>m</i></b></div>\n      </div>\n      <div class="note">本图山脉上有<b>两个鞍部</b>：主峰—中峰之间、中峰—东峰之间。鞍部是翻越山岭最省力的位置（常称“垭口”），也是修建翻山公路的首选；它常是山谷的源头——图中两条支流就发源于这两个鞍部南侧。</div>\n      <div class="acts" style="margin-top:14px">{2}{3}{4}</div>':`
      <p class="lead"><b>鞍部</b>は、隣り合う二つの山頂のあいだの相対的に低い部分で、馬の鞍に似ています。図の上では<b>二組の閉じた等高線のあいだ</b>の部分です。</p>
      <div class="rule" data-k="FEATURE"><p>二つの山に挟まれた低み<small>両側の山頂より低く、両側の谷より高い位置です。</small></p></div>
      <div class="kv">
        <div class="hl"><small>鞍部の標高</small><b>{0}<i>m</i></b></div>
        <div><small>主峰より</small><b>{1}<i>m</i></b></div>
      </div>
      <div class="note">この図の山脈には<b>二つの鞍部</b>があります。主峰と中峰のあいだ、中峰と東峰のあいだです。鞍部は山を越えるのに最も楽な位置で（しばしば「峠」と呼ばれます）、山越えの道路を通す第一候補でもあります。谷の源になることも多く、図の二つの支流はこの二つの鞍部の南側から発しています。</div>
      <div class="acts" style="margin-top:14px">{2}{3}{4}</div>`,"主峰—中峰鞍部":"主峰—中峰の鞍部","中峰—东峰鞍部":"中峰—東峰の鞍部",'\n      <p class="lead">多条等高线在某处<b>重合</b>的地方是陡崖。图上常用专门的陡崖符号表示，短齿指向崖下低处。本图<b>东峰</b>的东南翼被一条东北—西南走向的<b>断层</b>切断，下降盘一侧沉落，留下高耸的<b>断层崖</b>：崖高在中段最大，向两端逐渐消失，等高线也只在中段重合。</p>\n      <div class="formula">(n − 1)·d ≤ ΔH &lt; (n + 1)·d<small>n：重合的等高线条数　d：等高距</small></div>\n      <div class="kv">\n        <div><small>等高距 d</small><b>{0}<i>m</i></b></div>\n        <div><small>重合条数 n</small><b>{1}</b></div>\n        <div class="hl full"><small>陡崖相对高度范围</small><b>{2} ≤ ΔH &lt; {3}<i>m</i></b></div>\n      </div>\n      <div class="note">崖顶海拔：{4} ≤ H顶 &lt; {5} m；崖底海拔：{6} &lt; H底 ≤ {7} m。<br>本模型实际崖高约 <b>{8} m</b>，切换等高距看看 n 和范围怎样变化。</div>\n      <div class="acts" style="margin-top:14px">{9}{10}</div>':`
      <p class="lead">何本もの等高線がどこかで<b>重なる</b>場所が断崖です。図では専用の断崖記号を使い、短い歯は崖下の低い側を指します。この図では<b>東峰</b>の南東側が、北東—南西方向の<b>断層</b>で切られ、低下側が沈んで、高くそびえる<b>断層崖</b>が残ります。崖の高さは中央で最大となり、両端へ向かって消え、等高線が重なるのも中央だけです。</p>
      <div class="formula">(n − 1)·d ≤ ΔH &lt; (n + 1)·d<small>n：重なった等高線の本数　d：等高線間隔</small></div>
      <div class="kv">
        <div><small>等高線間隔 d</small><b>{0}<i>m</i></b></div>
        <div><small>重なった本数 n</small><b>{1}</b></div>
        <div class="hl full"><small>断崖の比高の範囲</small><b>{2} ≤ ΔH &lt; {3}<i>m</i></b></div>
      </div>
      <div class="note">崖頂の標高：{4} ≤ H頂 &lt; {5} m、崖底の標高：{6} &lt; H底 ≤ {7} m。<br>このモデルの実際の崖の高さは約 <b>{8} m</b>。等高線間隔を切り替えて、n と範囲がどう変わるか見てみましょう。</div>
      <div class="acts" style="margin-top:14px">{9}{10}</div>`,看陡崖:"崖を見る",'\n      <p class="lead">剖面图反映沿某条直线方向的地势起伏。在地形图上确定剖面线，找出它与各等高线的<b>交点</b>，按比例标出交点海拔，再用平滑曲线连接。</p>\n      <ol class="steps"><li><i>01</i>定剖面线</li><li><i>02</i>找交点</li><li><i>03</i>定海拔</li><li><i>04</i>连曲线</li></ol>\n      <div class="note">剖面图中的金色小点，就是剖面线与各条等高线的交点。<br>在左下角地形图上<b>拖动</b>即可画出任意剖面。</div>\n      <div class="sec">通视判断</div>\n      <div class="note">从 A 点看 B 点，若两点连线被中间凸起的地形挡住，就<b>不能通视</b>；凸坡挡视线，凹坡则可以看到。</div>\n      <div class="sec">预设剖面</div>\n      <div class="acts">{0}</div>':`
      <p class="lead">断面図は、ある直線に沿った地勢の起伏を表します。地形図の上で断面線を決め、各等高線との<b>交点</b>を見つけ、交点の標高を縮尺に合わせて取り、滑らかな曲線で結びます。</p>
      <ol class="steps"><li><i>01</i>断面線を決める</li><li><i>02</i>交点を探す</li><li><i>03</i>標高を決める</li><li><i>04</i>曲線で結ぶ</li></ol>
      <div class="note">断面図の金色の小さな点は、断面線と各等高線との交点です。<br>左下の地形図で<b>ドラッグすると</b>任意の断面が描けます。</div>
      <div class="sec">見通しの判断</div>
      <div class="note">A から B を見るとき、二点を結ぶ線が途中の高まりに遮られると<b>見通しできません</b>。凸斜面は視線を遮り、凹斜面なら見通せます。</div>
      <div class="sec">用意された断面</div>
      <div class="acts">{0}</div>`,随堂检测:"確認テスト","闪烁标记处是哪种地形部位？":"点滅している印は、どの地形部位ですか？","一组闭合等高线，数值内高外低。":"閉じた等高線の一組で、数値は内側が高く、外側が低いです。","等高线弯曲部分凸向低处。":"等高線の曲がった部分が、低い側へ凸になっています。","等高线弯曲部分凸向高处，谷底发育河流。":"等高線の曲がった部分が高い側へ凸で、谷底には川があります。","位于两个山顶之间的相对低处。":"二つの山頂の間にある、相対的に低い場所です。","多条等高线在此重合。":"何本もの等高線が、ここで重なっています。","闭合等高线，数值内低外高。":"閉じた等高線で、数値は内側が低く、外側が高いです。","东侧陡崖处有 {0} 条等高线重合，等高距为 {1} m，陡崖的相对高度范围是？":"東側の崖で重なる等高線は {0} 本、等高線間隔は {1} m で、崖の比高の範囲は？","图中河流大致的流向是？":"図中の川のおおよその流向は？",自北向南:"北から南へ",自南向北:"南から北へ",自西向东:"西から東へ",自东向西:"東から西へ","两条支流都发源于北部鞍部南侧，山谷处等高线凸向北（高处），河流流向与凸出方向相反，向南汇合后流出图幅。":"二つの支流はどちらも北部の鞍部の南側に源があり、谷の等高線は北（高い側）へ凸です。川は凸の向きと逆に流れ、南へ合流してから図の外へ出ます。","全对！读图能力很扎实。":"全問正解です！地図を読む力がしっかりしています。","不错，回看错题对应的章节巩固一下。":"よくできました。間違えた問題の節を見直して定着させましょう。","建议从第 04 节开始再复习一遍。":"第 04 節から、もう一度復習してみてください。",再测一次:"もう一度テスト",'<div class="qcard"><div class="qn">QUESTION {0} / {1} · 得分 {2}</div>\n    <h3>{3}</h3>\n    <div class="opts">{4}</div>\n    {5}\n  </div>\n  <div class="acts" style="margin-top:14px">{6}{7}</div>\n  <div class="note">标记会同时出现在三维模型与左下角的地形图上，可以对照两者判断。</div>':`<div class="qcard"><div class="qn">QUESTION {0} / {1} · 得点 {2}</div>
    <h3>{3}</h3>
    <div class="opts">{4}</div>
    {5}
  </div>
  <div class="acts" style="margin-top:14px">{6}{7}</div>
  <div class="note">印は三次元モデルと左下の地形図の両方に同時に出ます。両方を見比べて判断できます。</div>`,回答正确:"正解","答案：":"答え：",下一题:"次の問題",查看成绩:"成績を見る",在三维中查看:"三次元で見る",'<div class="bar" style="background:linear-gradient(to top,{0})"></div><div class="ticks">{1}</div><div class="cap">SLOPE 坡度</div>':'<div class="bar" style="background:linear-gradient(to top,{0})"></div><div class="ticks">{1}</div><div class="cap">SLOPE 傾斜</div>','<div class="bar" style="background:linear-gradient(to top,{0})"></div><div class="ticks">{1}</div><div class="cap">ELEVATION 海拔 m</div>':'<div class="bar" style="background:linear-gradient(to top,{0})"></div><div class="ticks">{1}</div><div class="cap">ELEVATION 標高 m</div>','<div class="navh">CHAPTERS · 章节</div>':'<div class="navh">CHAPTERS · 章</div>','<div class="navf"><kbd>←</kbd> <kbd>→</kbd> 切换章节<br><kbd>R</kbd> 重置视角　<kbd>F</kbd> 全屏</div>':'<div class="navf"><kbd>←</kbd> <kbd>→</kbd> 章を切り替える<br><kbd>R</kbd> 視点をリセット　<kbd>F</kbd> 全画面</div>',"海拔 <b>{0} m</b><br>坡度 <b>{1}°</b>":"標高 <b>{0} m</b><br>傾斜 <b>{1}°</b>"};export{l as default};

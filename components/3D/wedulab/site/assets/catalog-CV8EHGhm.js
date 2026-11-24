/*! WeduLab © WY. 本站免费，未授权任何商业使用，禁止转卖与改名发布 · Free to use, not licensed for commercial use. https://wedulab.com/LICENSE.txt */
import{t}from"./index-Ch3WoReZ.js";import{M as y}from"./meta-BOm49RId.js";import{M}from"./meta-CGrxrTki.js";import{M as b}from"./meta-F6ZfdKOy.js";import{M as m}from"./meta-D1kcVqvc.js";import{M as x}from"./meta-DyN6XS5V.js";const $=[{name:t("物理"),color:"#0092c7"},{name:t("化学"),color:"#0f9e63"},{name:t("生物"),color:"#5aa62b"},{name:t("数学"),color:"#c9800f"},{name:t("地理"),color:"#1478c9"},{name:t("天文"),color:"#7d54d6"},{name:t("信息技术"),color:"#c43aa0"},{name:t("语文"),color:"#d9552f"},{name:t("英语"),color:"#a87a12"},{name:t("历史"),color:"#a06a2e"},{name:t("美术"),color:"#c8402c"}],g="#64768a",V=e=>($.find(i=>i.name===e)||{}).color||g,R=[{id:"stellar-lab",href:"/labs/stellar",name:"StellarLab",subtitle:t("恒星的一生"),subject:t("天文"),desc:t("从一团冷暗的分子云亲手坍缩出一颗恒星：看原恒星盘点火，拖动质量决定它一生的颜色、亮度与寿命，在赫罗图上画出它的轨迹；陪它膨胀成红巨星、抛出行星状星云，或看大质量星在超新星中壮烈谢幕，留下白矮星、中子星或黑洞；最后飞到大质量恒星留下的黑洞旁，看背景星空被引力透镜弯成爱因斯坦环，吸积盘的光被翻折成拱。黑洞画面由显卡逐条积分光的测地线实时渲染。"),points:[t("星云坍缩与恒星形成"),t("主序与赫罗图"),t("红巨星、超新星与恒星遗迹"),t("黑洞与引力透镜")],preview:"stellar",status:"live",hidden:!0},{id:"volt-lab",href:"/labs/volt",name:"VoltLab",subtitle:t("电路实验室"),subject:t("物理"),desc:t("电学虚拟实验台：自由搭建电路，实时观察电流、电压与元件状态，支持仪表测量与数据记录。"),points:[t("串并联电路"),t("欧姆定律"),t("电表使用"),t("电功率")],preview:"circuit",status:"live"},{id:"earth-lab",href:"/labs/earth",name:"EarthMotion",subtitle:t("地球运动实验室"),subject:t("地理"),desc:t("地球运动三维演示：自转与晨昏线、公转与黄赤交角、太阳直射点移动、昼夜长短、正午太阳高度与四季更替。"),points:[t("昼夜交替"),t("直射点移动"),t("昼夜长短"),t("正午太阳高度")],preview:"earth",status:"live"},{id:"cell-lab",href:"/labs/cell",name:"CellLab",subtitle:t("三维细胞实验室"),subject:t("生物"),desc:t("细胞三维结构：剖开的动物细胞与植物细胞、线粒体嵴与叶绿体基粒等细胞器详解、原核与真核细胞对比、流动镶嵌模型与物质跨膜运输、分泌蛋白合成与运输、马达蛋白与胞质环流，可切换荧光显微成像。"),points:[t("细胞器"),t("生物膜系统"),t("物质跨膜运输"),t("分泌蛋白")],preview:"cell",status:"live"},{id:"periodic-lab",href:"/labs/periodic",name:"PeriodicLab",subtitle:t("元素周期表实验室"),subject:t("化学"),desc:t("三维元素周期表：118 种元素升起成柱，看原子半径、电负性、电离能的周期律；拖动温度看物态变化，播放元素发现史，在长式表、螺旋与同心环之间变形，点开任一元素看原子结构与单质。"),points:[t("周期律"),t("电子层"),t("物态与温度"),t("元素发现史")],preview:"periodic",status:"live"},{id:"water-lab",href:"/labs/water",name:"WaterCycle",subtitle:t("水循环实验室"),subject:t("地理"),desc:t("水循环三维沙盘：从海洋、城市、水库、高山到内陆湖的剖面地形，粒子演示蒸发、水汽输送、降水、径流、下渗与地下径流，三类水循环、城市化与海绵城市、人类活动影响、水量平衡与随堂检测。"),points:[t("水循环环节"),t("三类水循环"),t("海绵城市"),t("水量平衡")],preview:"water",status:"live"},{id:"neuro-lab",href:"/labs/neuro",name:"NeuroLab",subtitle:t("机器怎样认出数字"),subject:t("信息技术"),desc:t("神经网络识别手写数字：在手写板上写一个数字，看信号在三维神经网络里逐层点亮、给出答案；亲手给一个神经元画权重，在浏览器里从随机权重开始现场训练，看卷积核扫过整张图，再看 AI 在旋转、平移和噪点面前怎样认错。"),points:[t("图像的数字化"),t("神经元与权重"),t("训练与梯度下降"),t("卷积网络")],preview:"neuro",status:"live"},{id:"logic-lab",href:"/labs/logic",name:"LogicLab",subtitle:t("从开关到 CPU：逻辑门与加法器"),subject:t("信息技术"),desc:t("从一只开关搭到一台 CPU：拨动串联、并联的开关和继电器，发现“与”“或”“非”；看信号沿发光的导线流过逻辑门，透视门里一只只通断的晶体管；亲手接线，只用与非门搭出所有的门，再搭出半加器、全加器，验证通过后封装成芯片；把四只全加器排成竖式，看进位一位一位传到最高位；最后按下时钟，看自己搭的加法器在一台 4 位小 CPU 里一条条执行程序，再拉远数一数一块芯片里有多少晶体管。"),points:[t("逻辑门与真值表"),t("二进制与进位"),t("半加器与全加器"),t("CPU 怎样执行指令")],preview:"logic",status:"live"},{id:"rocket-lab",href:"/labs/rocket",name:"RocketLab",subtitle:t("神舟发射与返回"),subject:t("物理"),desc:t("跟着长征二号F和神舟飞船走完一次真实任务：从酒泉卫星发射中心点火起飞，冲出大气、助推器与一二级分离、整流罩分离，进入轨道绕地球飞行，再入大气穿过黑障，开伞反推降落在东风着陆场。全程按真实参数计算飞行，可以改载荷、助推器、比冲、关机时刻、再入角和主伞面积，看火箭能不能入轨、返回舱能不能安全落地。"),points:[t("牛顿运动定律"),t("齐奥尔科夫斯基公式"),t("第一宇宙速度"),t("超重与失重")],preview:"rocket",status:"live"},{id:"eye-lab",href:x.href,name:"EyeLab",subtitle:x.subtitle,subject:x.subject,desc:x.desc,points:x.points,preview:"eye",status:"live"},{id:"arthistory-lab",href:"/labs/arthistory",name:"ArtHistory",subtitle:t("我们曾在此"),subject:t("美术"),desc:t("一镜到底飞跃人类艺术四万年：从冰期洞壁上喷绘的手印，到由光粒子重构的同一只手。十二处时代场景全部为实时三维构建：冰期洞穴、古埃及彩绘墓室、古希腊列柱与黑绘陶壶、拜占庭镶嵌画穹顶、北宋水墨山水、哥特式玫瑰花窗、文艺复兴透视长廊、印象派与后印象派的笔触星空、风格派红蓝黄构图、波普艺术手印墙，以及现代生成式光之手。镜头在每个时代驻足，配合代表作品、技法与历史背景解析；点击“下一步”继续飞行。"),points:[t("世界艺术的十二个时代"),t("代表作品与艺术家"),t("艺术材料与技法"),t("历史语境中的艺术")],preview:"arthistory",status:"live"},{id:"pea-lab",href:"/labs/pea",name:"PeaLab",subtitle:t("孟德尔的豌豆园"),subject:t("生物"),desc:t("写实的修道院豆园：七对相对性状长在豌豆植株上看得见，亲手去雄、套袋、授粉、挂牌，拖动时间轴看豌豆开花结荚，收获后在工作台剥荚分拣计数，用卡方检验验证 3 : 1、测交 1 : 1 与 9 : 3 : 3 : 1。"),points:[t("人工异花授粉"),t("分离定律"),t("自由组合定律"),t("假说—演绎法")],preview:"pea",status:"live"},{id:"immune-lab",href:"/labs/immune",name:"ImmuneLab",subtitle:t("体液免疫实验室"),subject:t("生物"),desc:t("体液免疫：走进淋巴结，看树突状细胞摄取、呈递抗原，辅助性 T 细胞与 B 细胞结合，B 细胞分裂分化为浆细胞和记忆细胞，Y 形抗体凝集病毒；关掉辅助性 T 细胞或细胞因子看后果；按时间轴接种疫苗、再次感染、感染变异株，实时画出初次与二次免疫的抗体曲线；还有皮肤剖面里的三道防线与过敏反应。"),points:[t("三道防线"),t("体液免疫的过程"),t("二次免疫与疫苗"),t("过敏反应")],preview:"immune",status:"live"},{id:"atp-lab",href:"/labs/atp",name:"ATPLab",subtitle:t("ATP 能量实验室"),subject:t("生物"),desc:t("细胞的能量“货币”：在暗室里亲手做萤火虫发光器实验，比较蒸馏水、葡萄糖、ATP 与煮沸对照；按 PubChem 三维结构旋转 ATP 分子、看水解时特殊化学键断裂；Ca²⁺ 载体蛋白的磷酸化循环与 ATP—ADP 动态平衡；线粒体内膜上旋转的 ATP 合酶。"),points:[t("ATP 是直接能源物质"),t("ATP 的结构"),t("ATP 与 ADP 的相互转化"),t("ATP 合酶")],preview:"atp",status:"live"},{id:"geo-lab",href:"/labs/geo",name:"GeoSpace",subtitle:t("立体几何实验室"),subject:t("数学"),desc:t("立体几何三维演示：几何体与欧拉公式、展开与折叠（正方体 11 种展开图）、三视图与斜二测画法、拖动三点截正方体、空间角的几何法与向量法对照、外接球与内切球（11 + 7 种模型）、正四面体专题，附随堂检测。"),points:[t("展开图"),t("截面"),t("空间角"),t("空间向量")],preview:"geo",status:"live"},{id:"contour-lab",href:"/labs/contour",name:"Contour 3D",subtitle:t("等高线地形实验室"),subject:t("地理"),desc:t("等高线三维教学演示：水平面切割与投影动画、阶梯模型、同步地形图、剖面图绘制与随堂检测。"),points:[t("等高线形成"),t("山顶·山脊·山谷"),t("鞍部·陡崖·盆地"),t("地形剖面图")],preview:"contour",status:"live"},{id:"atmos-lab",href:"/labs/atmos",name:"AtmosFlow",subtitle:t("大气环流实验室"),subject:t("地理"),desc:t("大气环流粒子演示：热力环流四步拆解、城市热岛与污染扩散实验、海陆风、山谷风，三维地球上的三圈环流、气压带风带及其季节移动。"),points:[t("热力环流"),t("海陆风·山谷风"),t("三圈环流"),t("气压带风带")],preview:"atmos",status:"live"},{id:"tide-lab",href:"/labs/tide",name:"TideLab",subtitle:t("潮汐的形成"),subject:t("地理"),desc:t("潮汐形成原因的三维演示：真实地球与月球，引力、惯性离心力与引潮力的箭头分解，随月球移动的潮汐隆起与等潮高线，一天两涨两落、大潮与小潮、日潮不等；角落的海岸小窗实时显示观测点的涨落、水尺读数与昼夜。"),points:[t("引潮力"),t("两次涨落"),t("大潮与小潮"),t("日潮不等")],preview:"tide",status:"live"},{id:"drift-lab",href:"/labs/drift",name:"TerraDrift",subtitle:t("海陆变迁实验室"),subject:t("地理"),desc:t("海陆的变迁：喜马拉雅海洋化石的剖面动画、台湾海峡冰期陆桥、魏格纳大陆漂移证据、泛大陆分裂的三维重建、六大板块与两大火山地震带。"),points:[t("沧海桑田"),t("大陆漂移"),t("板块构造"),t("火山地震带")],preview:"drift",status:"live"},{id:"river-lab",href:"/labs/river",name:"RiverLab",subtitle:t("流水地貌实验室"),subject:t("地理"),desc:t("看地貌一步步长出来：显卡实时计算水流、泥沙与岩石。暴雨落在抬升的高地上刻出 V 形谷和瀑布，山洪冲出山口堆成粗细分选的冲积扇，河曲在凹岸侵蚀、凸岸堆积中越来越弯直到裁弯成牛轭湖，泥沙入海推出三角洲、海平面下降留下阶地；最后飞越雅鲁藏布大峡谷、黄河乾坤湾与黄河三角洲的真实地形。"),points:[t("V 形谷与瀑布"),t("冲积扇"),t("河曲与牛轭湖"),t("三角洲与阶地")],preview:"river",status:"live"},{id:"karst-lab",href:"/labs/karst",name:"KarstLab",subtitle:t("地质构造与喀斯特沙盘"),subject:t("地理"),desc:t("一块可以剖开的岩层沙盘：西部看背斜、向斜和东倾正断层，读懂“背斜成谷、向斜成山”；东部看峰林、溶蚀洼地，跟着溪流从落水洞进入地下河和溶洞。移动剖面，点击任何地貌查看说明，再完成向导任务和随堂小测。"),points:[t("背斜与向斜"),t("地形倒置"),t("正断层"),t("喀斯特地貌")],preview:"karst",status:"live"},{id:"rock-lab",href:b.href,name:"RockLab",subtitle:b.subtitle,subject:b.subject,desc:b.desc,points:b.points,preview:"rock",status:"live"},{id:"typhoon-lab",href:"/labs/typhoon",name:"TyphoonLab",subtitle:t("飞进风眼"),subject:t("地理"),desc:t("亲手养出一场台风：调海温、风切变和纬度，看扰动发展或夭折；释放示踪粒子看地转偏向力怎样让它转起来；乘侦察机穿过眼墙进入宁静的风眼，再一路拉升到太空看清白色螺旋；最后用利奇马、山竹等真实路径判断城市何时风最大、风向怎样转，以及登陆之后为什么风弱了雨还大。"),points:[t("台风形成条件"),t("地转偏向力与旋向"),t("风眼、眼墙与螺旋雨带"),t("路径与登陆衰减")],preview:"typhoon",status:"live"},{id:"quake-lab",href:"/labs/quake",name:"QuakeLab",subtitle:t("穿透地球"),subject:t("地理"),desc:t("把地球剖开，看地震波怎样穿过它：调震源深度和震级比较震级与烈度；布设地震台看纵波先到、横波后到；用三个台站的 S−P 时差画圆定位震中；从 104° 以外消失的横波和 104°–143° 的影区推出液态外核与固态内核；拖动速度剖面找莫霍面和古登堡面；最后凭地震记录判断四颗陌生星球的内部结构。波的传播按 PREM 地球模型做射线追踪。"),points:[t("震源、震中、震级与烈度"),t("纵波与横波"),t("影区与地核"),t("莫霍面与古登堡面")],preview:"quake",status:"live"},{id:"micro-lab",href:"/labs/micro",name:"MicroLab",subtitle:t("显微镜实验室"),subject:t("生物"),desc:t("可以亲手操作的写实光学显微镜：转动粗细准焦螺旋、转换器、遮光器与反光镜，目镜视野按真实光学成像——倒像、景深、分辨率、离焦光晕、明场 / 暗场 / 相差；26 种玻片，覆盖规范操作、观察动植物细胞、质壁分离、有丝分裂、油镜、测微尺与血球计数板。"),points:[t("显微镜使用"),t("观察细胞"),t("质壁分离"),t("有丝分裂")],preview:"micro",status:"live"},{id:"dna-lab",href:"/labs/dna",name:"DNALab",subtitle:t("DNA 双螺旋实验室"),subject:t("生物"),desc:t("DNA 双螺旋结构：像沃森和克里克一样，调节螺距、半径和链数，让计算的 X 射线衍射图样与照片 51 号吻合；亲手组装脱氧核苷酸、按互补配对补全另一条链，再把“梯子”扭成右手双螺旋；按 PDB 1BNA 晶体结构生成任意序列的原子模型，点碱基对看氢键，碱基计算器实时验证查哥夫规则。"),points:[t("DNA 双螺旋结构"),t("碱基互补配对"),t("照片 51 号"),t("碱基比例计算")],preview:"dna",status:"live"},{id:"plant-lab",href:"/labs/plant",name:"PlantLab",subtitle:t("一颗豆子的一生"),subject:t("生物"),desc:t("玻璃温室里的根箱实验台，按真实生理模型延时摄影一株菜豆的一生：种子吸胀萌发、弯钩顶土、根沿玻璃向地生长，长出单叶与三出复叶，开蝶形花、结荚鼓粒。做萌发条件对照、黄化、根的向地性、金鱼藻放氧、绿叶在光下制造淀粉、套袋看蒸腾、达尔文与温特的胚芽鞘实验，光、水、温度、CO₂ 和肥料都会改变植株的样子。"),points:[t("种子萌发的条件"),t("光合作用"),t("蒸腾作用"),t("植物的向性")],preview:"plant",status:"live"},{id:"stomach-lab",href:"/labs/stomach",name:"StomachLab",subtitle:t("胃的结构与功能"),subject:t("生物"),desc:t("展台上的写实胃模型：先在半透明人体里找到胃的位置，再看贲门、胃底、胃体、幽门和两条弯；把胃壁像台阶一样一层层剥开，点一层看黏膜、黏膜下层、肌层、浆膜的显微结构，理解四种组织怎样构成一个器官；看蠕动把食物磨成食糜、一点点排进十二指肠，最后放大到胃腺，看胃蛋白酶在强酸里把蛋白质切成多肽。"),points:[t("消化系统的组成"),t("胃壁与四种组织"),t("胃的蠕动与排空"),t("胃液与蛋白质消化")],preview:"stomach",status:"live"},{id:"stem-lab",href:"/labs/stem",name:"StemLab",subtitle:t("细胞的分化"),subject:t("生物"),desc:t("同一个受精卵怎样变成各种细胞：看受精卵分裂、分化成三种鸡的细胞，用 DNA 和 mRNA 探针做分子杂交，发现细胞的 DNA 相同而 mRNA 不同；把胡萝卜组织培养成试管苗，调激素比例决定长根还是长芽；在显微操作台上做体细胞核移植，看克隆羊像谁；最后在沃丁顿地形上释放干细胞，加入 EPO，或者用 4 个基因把成纤维细胞重编程为 iPS 细胞。"),points:[t("细胞分化"),t("基因的选择性表达"),t("细胞的全能性"),t("干细胞")],preview:"stem",status:"live"},{id:"gene-lab",href:"/labs/gene",name:"GeneLab",subtitle:t("基因的表达"),subject:t("生物"),desc:t("基因怎样表达成蛋白质：看 RNA 聚合酶解开 DNA，亲手为模板链配对核糖核苷酸；在核糖体上为每个密码子挑选 tRNA，改动 β-珠蛋白 mRNA 的碱基，比较同义、错义、无义和移码突变；重做尼伦伯格的多聚 U 实验和克里克的移码实验，破译遗传密码；最后看中心法则的五种信息流动、药物阻断其中哪一步，以及 DNA 甲基化怎样改变小鼠的毛色。"),points:[t("遗传信息的转录"),t("翻译与密码子"),t("基因突变"),t("中心法则")],preview:"gene",status:"live"},{id:"eco-lab",href:"/labs/eco",name:"EcoLab",subtitle:t("一座小岛的生态系统"),subject:t("生物"),desc:t("一座小岛上的草、花、兔子、蜜蜂、小鸟和狐狸，加上土壤里的分解者，组成一个可以动手改变的生态系统：移除一个物种，看种群数量沿食物网连锁变化；调节分解者强度、抬起一块土壤，看枯落物、腐殖质和养分循环；再打开能量账本和能量金字塔，追踪能量怎样逐级流动。能量面板可在高中与初中视图间切换。"),points:[t("种群数量变化"),t("食物网"),t("物质循环与分解者"),t("能量流动")],preview:"eco",status:"live"},{id:"deeptime-lab",href:"/labs/deeptime",name:"DeepTime",subtitle:t("四十亿年"),subject:t("生物"),desc:t("一镜到底飞跃四十亿年生命演化史：从 45 亿年前炽热的岩浆之海，到冰期洞壁上的一记手印。十二处场景连贯穿行：热液喷口、叠层石浅滩、蓝天初现、雪球地球、埃迪卡拉纪早期动物、寒武纪珊瑚礁、鱼类登陆、石炭纪煤森林、二叠纪末火山灰、恐龙与陨石撞击，直至人类洞穴。可自由拖拽时间轴、在真实比例与对数刻度间切换，随时驻足环顾，实时仪表同步呈现数十亿年来氧气、二氧化碳与地球自转昼长的沧海桑田。"),points:[t("地质年代与时间尺度"),t("早期生命与大氧化事件"),t("生物大灭绝"),t("线性时间与对数时间")],preview:"deeptime",status:"live"},{id:"gas-lab",href:"/labs/gas",name:"GasLab",subtitle:t("气体制备实验室"),subject:t("化学"),desc:t("写实的化学实验台：加热高锰酸钾、分解过氧化氢制氧气，大理石与稀盐酸制二氧化碳。按“查装定点收离熄”一步步操作，故意做错会看到试管炸裂、倒吸；最后检验并验证两种气体的性质。"),points:[t("氧气的实验室制法"),t("二氧化碳的实验室制法"),t("排水法与排空气法"),t("气体的检验与验满")],preview:"gas",status:"live"},{id:"analysis-lab",href:"/labs/analysis",name:"AnalytLab",subtitle:t("化学分析实验室"),subject:t("化学"),desc:t("夜间分析实验室：亲手拧活塞控制滴速、半滴、摇瓶，在背光板前找酚酞终点，自己平视读数、填写记录本，平行测定盐酸浓度；pH 滴定曲线与误差分析；任意试剂滴进任意试管做离子检验，焰色反应透过钴玻璃看钾，最后鉴定一种未知的盐。"),points:[t("酸碱中和滴定"),t("滴定曲线与误差分析"),t("离子的检验"),t("焰色反应")],preview:"analysis",status:"live"},{id:"mechanism-lab",href:"/labs/mechanism",name:"Mechanism",subtitle:t("反应机理实验室"),subject:t("化学"),desc:t("反应机理三维动画：19 个反应逐步拆解——弯箭头表示电子转移，虚线表示过渡态，¹⁸O 同位素示踪酯化反应，覆盖高中有机、离子反应、氧化还原与大学有机机理。"),points:[t("酯化反应"),t("同位素示踪"),t("电子转移"),t("反应机理")],preview:"mechanism",status:"live"},{id:"catalyst-lab",href:"/labs/catalyst",name:"CatalystLab",subtitle:t("催化剂实验室"),subject:t("化学"),desc:t("原子尺度的铁表面上合成氨：催化剂怎样降低活化能、表面上的吸附—解离—加氢—脱附循环、为什么不改变平衡，以及选择性与催化剂中毒。"),points:[t("活化能"),t("表面催化"),t("化学平衡"),t("选择性与中毒")],preview:"catalyst",status:"live"},{id:"electro-lab",href:"/labs/electro",name:"ElectroLab",subtitle:t("原电池与电解池"),subject:t("化学"),desc:t("物理化学实验室里的电化学：电解水、铜锌原电池与盐桥、四种化学电源的拆解、电解池与放电顺序（先预测再验证）、电镀与精炼、串联电解的法拉第计算、铁钉生锈的对照实验；还能进入氯碱车间，看工业上怎样用电化学生产。每个电极都能点进微观透镜，看电子和离子怎样移动。"),points:[t("原电池的构成"),t("化学电源"),t("电解原理与放电顺序"),t("金属的腐蚀")],preview:"electro",status:"live"},{id:"vsepr-lab",href:"/labs/vsepr",name:"MoleCraft",subtitle:t("分子构型实验室"),subject:t("化学"),desc:t("分子构型三维演示：价层电子对斥力沙盒、孤对电子与键角、杂化轨道、分子极性、扩展八隅体与手性分子，内置近 30 个分子。"),points:[t("价层电子对互斥"),t("杂化轨道"),t("分子极性"),t("手性分子")],preview:"vsepr",status:"live"},{id:"orbital-lab",href:"/labs/orbital",name:"OrbitalLab",subtitle:t("原子轨道实验室"),subject:t("化学"),desc:t("原子轨道三维演示：电子云逐点“曝光”、s/p/d/f 轨道形状与相位、径向分布与节面、构造原理逐个填电子、1–36 号元素电子排布与量子数。"),points:[t("电子云"),t("轨道形状"),t("构造原理"),t("量子数")],preview:"orbital",status:"live"},{id:"reaction-lab",href:"/labs/reaction",name:"ReactionLab",subtitle:t("微型反应实验室"),subject:t("化学"),desc:t("化学反应微观演示：有效碰撞与取向、麦克斯韦–玻尔兹曼分布与活化分子、催化剂表面、浓度与压强、平衡的建立与移动、光照引发的链式爆炸。"),points:[t("有效碰撞"),t("反应速率"),t("化学平衡"),t("链式反应")],preview:"reaction",status:"live"},{id:"conic-lab",href:"/labs/conic",name:"ConicLab",subtitle:t("圆锥曲线实验室"),subject:t("数学"),desc:t("圆锥曲线演示：平面截对顶圆锥得到圆、椭圆、抛物线、双曲线，Dandelin 双球揭示焦点的来历；三种曲线的定义与方程、离心率连续变化、光学性质、直线与圆锥曲线的判别式。"),points:[t("圆锥截线"),t("焦点与离心率"),t("光学性质"),t("判别式")],preview:"conic",status:"live"},{id:"func-lab",href:"/labs/func",name:"FuncLab",subtitle:t("函数图像实验室"),subject:t("数学"),desc:t("函数图像演示：参数一拖，图像怎么平移、伸缩、翻折；指数与对数互为反函数；单位圆展开成正弦曲线与五点法；割线逼近切线、导函数与单调性极值；二分法求零点与定积分的黎曼和。"),points:[t("图像变换"),t("三角函数"),t("导数"),t("二分法")],preview:"func",status:"live"},{id:"construct-lab",href:"/labs/construct",name:"ConstructLab",subtitle:t("尺规作图实验室"),subject:t("数学"),desc:t("尺规作图闯关：只用圆规和直尺完成 12 个经典作图，交点自动生成，按步数评星，可回放最少步数解法；全等判定的翻折叠合演示与 SSA 反例；位似与相似比。"),points:[t("尺规作图"),t("全等判定"),t("相似"),t("闯关")],preview:"construct",status:"live"},{id:"pythagoras-lab",href:"/labs/pythagoras",name:"PythagoLab",subtitle:t("勾股定理实验室"),subject:t("数学"),desc:t("勾股定理：亲手把碎片拼进斜边上的正方形，赵爽弦图与刘徽出入相补，欧几里得证明的剪切变换，转动水槽让 a² 和 b² 的水倒满 c²，勾股数散点图。"),points:[t("拼图证明"),t("出入相补"),t("欧几里得"),t("勾股数")],preview:"pythagoras",status:"live"},{id:"wonder-lab",href:"/labs/wonder",name:"WonderLab",subtitle:t("数学奇观实验室"),subject:t("数学"),desc:t("趣味数学：随机跳跃长出谢尔宾斯基三角形，科赫雪花的无限周长，随风摇摆的分形树，三维莫比乌斯带上的蚂蚁、涂色与剪开，黄金分割小游戏与无限放大的螺旋，向日葵的黄金角；还有实时计算的洛伦兹吸引子：起点只差一亿分之一的两条轨道，也会指数分离（蝴蝶效应）。"),points:[t("分形"),t("莫比乌斯带"),t("黄金分割"),t("蝴蝶效应")],preview:"wonder",status:"live"},{id:"motion-lab",href:"/labs/motion",name:"MotionLab",subtitle:t("运动与力实验室"),subject:t("物理"),desc:t("写实三维力学实验台：打点计时器与纸带、光电门、气垫导轨、弹簧测力计，10 个课题覆盖匀变速直线运动、自由落体、牛顿第二定律、摩擦力、斜面、超重失重、机械能与动量守恒。"),points:[t("匀变速直线运动"),t("牛顿第二定律"),t("摩擦力"),t("动量守恒")],preview:"motion",status:"live"},{id:"machine-lab",href:"/labs/machine",name:"MachineLab",subtitle:t("简单机械实验室"),subject:t("物理"),desc:t("没有实验器材，就在真实的生活场景里做：建筑工地上用撬棍撬石块、在脚手架上用滑轮组吊砖、沿跳板把木箱拉上货车、看塔吊的力矩限制器；古代农家院里用辘轳打水、桔槔提水、杆秤称米。拉力计、吊秤实时读数，叠加画出力与力臂，算出机械效率。"),points:[t("杠杆平衡条件"),t("滑轮组"),t("斜面与轮轴"),t("机械效率")],preview:"machine",status:"live"},{id:"float-lab",href:"/labs/float",name:"FloatLab",subtitle:t("压强与浮力实验室"),subject:t("物理"),desc:t("在真实的港口和海底里学液体压强与浮力：深潜器一路下潜到马里亚纳海沟、船闸让货船升降 3 m、吊车把混凝土块放进海里称浮力、潜艇靠压载水舱浮沉、集装箱船越装越深直到载重线。海面是实时的波浪，船随浪起伏的姿态由浮力逐点算出。"),points:[t("液体压强与深度"),t("连通器与船闸"),t("阿基米德原理"),t("物体的浮沉条件")],preview:"float",status:"live"},{id:"thermo-lab",href:"/labs/thermo",name:"ThermoLab",subtitle:t("热学工作站"),subject:t("物理"),desc:t("傍晚工作室里的一台热力学工作站：玻璃气缸里能看见分子在跑，转动控制台上的旋钮加热、推拉活塞，两块屏幕实时画出 p–V 图和速率分布。十二个课题从分子热运动、压强的微观解释、三个气体实验定律，到压缩引火、热力学第一定律、剖开的四冲程汽油机、卡诺循环和第二定律的“倒放”。"),points:[t("分子热运动"),t("气体实验定律"),t("热力学第一定律"),t("热机与效率")],preview:"thermo",status:"live"},{id:"heat-lab",href:"/labs/heat",name:"HeatLab",subtitle:t("热与物态变化"),subject:t("物理"),desc:t("正午白色展厅里的传热与物态变化实验台：温度计的使用、海波与石蜡的熔化曲线、水的沸腾与气压、酒精蒸发致冷、碘锤升华凝华、比热容、铜铝铁玻璃棒的热传导、高锰酸钾画出的对流、黑罐白罐与保温瓶的热辐射。一键切换热成像看温度怎么传，或者切到原理线稿看标注。"),points:[t("熔化和凝固"),t("水的沸腾"),t("比热容"),t("热传递的三种方式")],preview:"heat",status:"live"},{id:"sound-lab",href:"/labs/sound",name:"SoundLab",subtitle:t("声现象"),subject:t("物理"),desc:t("午后物理实验室里的声现象实验台：敲音叉弹开乒乓球、敲鼓震起纸屑；把电铃放进真空罩一边抽气一边听；钢管、水、空气里的声速比赛；拨钢尺听音调、敲鼓看响度、用示波器比较四种乐器的音色；超声波测距和回声；最后用隔音罩、隔音板和耳罩把噪声降下来。所有声音都是现场合成的，可以真的听到。"),points:[t("声音的产生与传播"),t("音调、响度和音色"),t("回声与超声波"),t("噪声的控制")],preview:"sound",status:"live"},{id:"optics-lab",href:"/labs/optics",name:"OpticsLab",subtitle:t("光学实验室"),subject:t("物理"),desc:t("暗室光学实验台：激光、量角盘、半圆砖、三棱镜、光具座与光屏，12 个课题覆盖反射与折射、全反射与光纤、色散、凸透镜成像、眼睛与视力矫正、双缝干涉、衍射与光栅、薄膜干涉和偏振。"),points:[t("折射定律"),t("凸透镜成像"),t("双缝干涉"),t("光的偏振")],preview:"optics",status:"live"},{id:"photon-lab",href:"/labs/photon",name:"PhotonLab",subtitle:t("光电效应与光子"),subject:t("物理"),desc:t("光电效应与波粒二象性：紫外灯照射带负电的锌板，验电器的箔片慢慢合拢；用光电管、电源和灵敏电流计画出伏安特性曲线，找到饱和电流和遏止电压；像密立根那样用汞灯和滤光片测遏止电压，拟合直线求出普朗克常量；看单个光子在屏上一点点堆出干涉条纹，再让电子穿过石墨薄膜打出衍射环。"),points:[t("光电效应"),t("遏止电压"),t("普朗克常量"),t("波粒二象性")],preview:"photon",status:"live"},{id:"oracle-lab",href:y.href,name:"OracleLab",subtitle:y.subtitle,subject:y.subject,desc:y.desc,points:y.points,preview:"oracle",status:"live",locales:y.locales},{id:"verb-lab",href:m.href,name:"VerbLab",subtitle:m.subtitle,subject:m.subject,desc:m.desc,points:m.points,preview:"verb",status:"live",locales:m.locales},{id:"atom-lab",href:"/labs/atom",name:"AtomLab",subtitle:t("原子的结构与光谱"),subject:t("物理"),desc:t("1909—1914，打开原子的五年：在剖开的真空室里数 α 粒子打在荧光屏上的闪光，再穿越到原子尺度，看一个 α 粒子被原子核弹回；转动光栅分光计的望远镜，在目镜里找到氢的四条谱线，用巴耳末公式拟合出里德伯常量；向玻尔的氢原子发射光子，只有能量恰好的才被吸收，落回时发出的正是那几条谱线；扫描弗兰克—赫兹管，看电流等间距地跌落、氖管里一层层亮起光带。"),points:[t("α 粒子散射"),t("氢原子光谱"),t("能级跃迁"),t("弗兰克—赫兹实验")],preview:"atom",status:"live"},{id:"nucleus-lab",href:M.href,name:"NucleusLab",subtitle:M.subtitle,subject:M.subject,desc:M.desc,points:M.points,preview:"nucleus",status:"live"},{id:"wave-lab",href:"/labs/waves",name:"WaveLab",subtitle:t("振动与波实验室"),subject:t("物理"),desc:t("振动与波三维实验：弹簧振子与纸带记录、单摆测 g、受迫振动与共振曲线、绳波的形成与反射、驻波、水波槽干涉与衍射、多普勒效应（可听）、示波器与共鸣管，共 11 个课题。"),points:[t("简谐运动"),t("共振"),t("驻波"),t("多普勒效应")],preview:"waves",status:"live"},{id:"field-lab",href:"/labs/fields",name:"FieldLab",subtitle:t("电场与磁场实验室"),subject:t("物理"),desc:t("电场与磁场三维实验：可拖动电荷的电场线与等势面、电容器、示波管、铁屑显示的磁感线、安培力、洛伦兹力、质谱仪与回旋加速器、电磁感应与楞次定律、交流发电机，共 11 个课题。"),points:[t("电场线"),t("洛伦兹力"),t("电磁感应"),t("交流电")],preview:"fields",status:"live"},{id:"war-lab",href:"/labs/war",name:"WarTable",subtitle:t("真实地形上的著名战役"),subject:t("历史"),desc:t("中外古代著名战役的真实地形战役图：长平、巨鹿、官渡、赤壁、淝水，以及温泉关、高加米拉、坎尼、黑斯廷斯等世界古代与中世纪战役，在真实高程地形上用发光光点群推演兵团行军、交战与火攻夜袭，字幕逐句解说战局，附兵力变化、战役概况、胜负原因与随堂检测。"),points:[t("分阶段推演"),t("以少胜多"),t("地形与战法"),t("胜负原因")],preview:"war",status:"live"},{id:"atlas-lab",href:"/labs/atlas",name:"HistoryAtlas",subtitle:t("历代中国疆域变迁"),subject:t("历史"),desc:t("中国历代疆域变迁的真实地形动态地图：从秦统一到清朝前期，选取 16 个关键年份，把历代王朝与周边政权的疆域画在东亚真实地形上，两个时期之间的边界连续变形。可拖动时间轴或自动播放字幕解说，实时显示疆域面积与面积曲线，叠加都城、长城、都护府与行省注记，并能从战役标记进入战役沙盘。"),points:[t("疆域变迁"),t("并立政权"),t("都护府与行省"),t("疆域面积")],preview:"atlas",status:"live"},{id:"soon",name:t("更多实验筹备中"),subtitle:t("敬请期待"),subject:null,desc:t("新的教学工具正在开发，完成后会出现在这里。"),status:"soon"}],H={eye:e=>{const i=[];for(let a=0;a<26;a++){const r=a/26*Math.PI*1.05-.2,s=26,o=214,l=82,n=o+Math.cos(r)*s*.55,c=l+Math.sin(r)*s*.8,d=(.25+.6*Math.sin(Math.min(Math.PI,r+.3))).toFixed(2);i.push(`<path d="M${(n-9).toFixed(1)} ${(c+7).toFixed(1)}l14 -12" stroke="#2c2e33" stroke-opacity="${d}" stroke-width="1.3"><animate attributeName="stroke-dasharray" values="0 30;20 30;20 30" keyTimes="0;${(.1+a*.025).toFixed(3)};1" dur="5s" repeatCount="indefinite"/></path>`)}return`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <defs><radialGradient id="eyLamp"><stop offset="0" stop-color="#ffe2b0" stop-opacity=".95"/><stop offset="1" stop-color="#ffe2b0" stop-opacity="0"/></radialGradient>
        <clipPath id="eyBall"><circle cx="214" cy="82" r="27"/></clipPath></defs>
      <path d="M22 86c10-12 30-12 40 0-10 12-30 12-40 0z" fill="#f4efe5" stroke="${e}" stroke-width="2"/>
      <circle cx="42" cy="86" r="6" fill="#3b2d22"/><circle cx="42" cy="86" r="2.6" fill="#0b0908"/>
      <path d="M62 86L150 34M62 86L150 138M62 86L150 86" stroke="${e}" stroke-opacity=".35" stroke-dasharray="3 4"/>
      <rect x="150" y="30" width="124" height="112" fill="#f4efe5" fill-opacity=".9" stroke="#7a5a3c" stroke-width="5"/>
      <g clip-path="url(#eyBall)">${i.join("")}</g>
      <circle cx="214" cy="82" r="27" stroke="#2c2e33" stroke-width="1.6" stroke-opacity=".85"/>
      <path d="M188 112c16 8 44 8 58 -2" stroke="#2c2e33" stroke-opacity=".5" stroke-width="5"/>
      <g><animateTransform attributeName="transform" type="rotate" values="-18 214 82;18 214 82;-18 214 82" dur="9s" repeatCount="indefinite"/>
        <circle cx="290" cy="40" r="20" fill="url(#eyLamp)"/><circle cx="290" cy="40" r="5" fill="#fff6e2"/></g>
      <path d="M214 82h-8" stroke="${e}" stroke-width="2"/><circle cx="160" cy="132" r="4" fill="${e}"/>
    </svg>`},logic:e=>{const i=(s,o)=>`<path d="${s}" stroke="${e}" stroke-opacity=".28" stroke-width="2"/><path d="${s}" stroke="${e}" stroke-width="2.4" stroke-dasharray="14 160" stroke-linecap="round"><animate attributeName="stroke-dashoffset" values="14;-160" dur="2.6s" begin="${o}s" repeatCount="indefinite"/></path>`,a=(s,o,l=.75)=>[...s].map((n,c)=>`<text x="${236+c*17}" y="${o}" fill="${e}" fill-opacity="${n==="1"?l:l*.4}" font-size="17" font-family="ui-monospace,Menlo,monospace" text-anchor="middle">${n}</text>`).join(""),r=[0,1,2].map(s=>`<circle cx="${270-s*17}" cy="44" r="2.6" fill="#ffb347"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${(.15+s*.15).toFixed(2)};${(.2+s*.15).toFixed(2)};.85;1" dur="3.4s" repeatCount="indefinite"/></circle>`).join("");return`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      ${i("M36 62 H74 V74 H104",0)}${i("M36 110 H74 V98 H104",.3)}${i("M164 86 H192",1.2)}
      <rect x="18" y="52" width="20" height="20" rx="4" fill="${e}" fill-opacity=".85"/>
      <rect x="18" y="100" width="20" height="20" rx="4" fill="${e}" fill-opacity=".85"/>
      <path d="M104 58 H134 A28 28 0 0 1 134 114 H104 Z" fill="${e}" fill-opacity=".12" stroke="${e}" stroke-width="2"/>
      <circle cx="204" cy="86" r="11" fill="${e}" fill-opacity=".2" stroke="${e}" stroke-width="2"><animate attributeName="fill-opacity" values=".15;.15;.95;.95;.15" keyTimes="0;.5;.6;.9;1" dur="2.6s" repeatCount="indefinite"/></circle>
      ${r}
      ${a("0111",66)}${a("0001",90)}
      <text x="222" y="90" fill="${e}" fill-opacity=".6" font-size="15" font-family="ui-monospace,Menlo,monospace" text-anchor="middle">+</text>
      <path d="M214 100 H296" stroke="${e}" stroke-opacity=".5" stroke-width="1.4"/>
      <g><animate attributeName="opacity" values=".2;.2;1;1;.2" keyTimes="0;.6;.7;.92;1" dur="3.4s" repeatCount="indefinite"/>${a("1000",124,1)}</g>
    </svg>`},stellar:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none">
      <defs><radialGradient id="stg" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff6e0"/><stop offset="35%" stop-color="${e}" stop-opacity=".9"/><stop offset="100%" stop-color="${e}" stop-opacity="0"/></radialGradient></defs>
      <g fill="${e}" fill-opacity=".5">
        ${[[38,30],[84,58],[262,38],[292,96],[44,128],[238,138],[120,22],[206,20]].map(([i,a],r)=>`<circle cx="${i}" cy="${a}" r="${r%3?1.1:1.7}"><animate attributeName="opacity" values=".2;.8;.2" dur="${2+r%4*.7}s" repeatCount="indefinite"/></circle>`).join("")}
      </g>
      <ellipse cx="160" cy="88" rx="92" ry="30" stroke="${e}" stroke-opacity=".3" stroke-width="1" stroke-dasharray="3 5">
        <animateTransform attributeName="transform" type="rotate" values="-12 160 88;-12 160 88" dur="1s" repeatCount="indefinite"/>
      </ellipse>
      <circle cx="160" cy="88" r="34" fill="url(#stg)">
        <animate attributeName="r" values="30;38;30" dur="4s" repeatCount="indefinite"/>
      </circle>
      <circle cx="160" cy="88" r="13" fill="#fff3d8">
        <animate attributeName="r" values="12;14;12" dur="4s" repeatCount="indefinite"/>
      </circle>
      <g stroke="${e}" stroke-width="1.4" stroke-opacity=".65">
        <path d="M160 88 C120 74 84 78 52 96"><animate attributeName="stroke-opacity" values=".2;.7;.2" dur="3s" repeatCount="indefinite"/></path>
        <path d="M160 88 C200 102 238 98 270 80"><animate attributeName="stroke-opacity" values=".7;.2;.7" dur="3s" repeatCount="indefinite"/></path>
      </g>
      <circle cx="252" cy="86" r="4" fill="#0a0a12" stroke="${e}" stroke-width="1.4"/>
      <path d="M240 80 a13 8 0 0 1 24 0" stroke="${e}" stroke-opacity=".8" stroke-width="1.2" transform="rotate(-14 252 86)"/>
    </svg>`,neuro:e=>{const i=[[0,0],[1,0],[2,0],[3,0],[4,0],[4,1],[3,2],[3,3],[2,4],[2,5],[1,6]];let a="";for(let n=0;n<7;n++)for(let c=0;c<5;c++){const d=i.some(([f,p])=>f===c&&p===n);a+=`<rect x="${24+c*10}" y="${48+n*10}" width="8" height="8" rx="1" fill="${e}" fill-opacity="${d?.85:.1}"/>`}const r=[[128,6],[196,5],[262,4]],s=(n,c,d)=>[n,85+(d-(c-1)/2)*20];let o="",l="";return r.forEach(([n,c],d)=>{for(let f=0;f<c;f++){const[p,h]=s(n,c,f),v=d===0?[[76,60+f*9]]:Array.from({length:r[d-1][1]},(u,k)=>s(r[d-1][0],r[d-1][1],k));for(const[u,k]of v){const w=((d*.5+f*.08)%2).toFixed(2);o+=`<path d="M${u} ${k} C${(u+p)/2} ${k-14} ${(u+p)/2} ${h-14} ${p} ${h}" stroke="${e}" stroke-opacity=".22" stroke-width=".8"/>`,o+=`<path d="M${u} ${k} C${(u+p)/2} ${k-14} ${(u+p)/2} ${h-14} ${p} ${h}" stroke="${e}" stroke-width="1.2" stroke-dasharray="6 120" stroke-opacity=".9"><animate attributeName="stroke-dashoffset" values="6;-120" dur="2.4s" begin="${w}s" repeatCount="indefinite"/></path>`}l+=`<rect x="${p-5}" y="${h-5}" width="10" height="10" rx="2" fill="${e}" fill-opacity="${d===2&&f===1?.95:.35}"/>`}}),`<svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none">${a}${o}${l}<text x="284" y="90" fill="${e}" font-size="13" font-family="sans-serif">7</text></svg>`},tide:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round">
      <ellipse cx="120" cy="85" rx="62" ry="48" stroke="${e}" stroke-opacity=".55" stroke-width="1.6">
        <animate attributeName="rx" values="62;58;62" dur="6s" repeatCount="indefinite"/></ellipse>
      <ellipse cx="120" cy="85" rx="50" ry="44" stroke="${e}" stroke-opacity=".25" stroke-width="1"/>
      <circle cx="120" cy="85" r="38" fill="#2f6f9a" fill-opacity=".85"/>
      <path d="M120 47 A38 38 0 0 1 120 123 Z" fill="#000" fill-opacity=".35"/>
      <circle cx="268" cy="85" r="11" fill="#d9d6cf"/>
      <path d="M160 85 H252" stroke="${e}" stroke-opacity=".4" stroke-dasharray="3 5"/>
      <path d="M183 85 h22 m-6 -5 l6 5 l-6 5 M57 85 h-22 m6 -5 l-6 5 l6 5" stroke="#93c6ee" stroke-width="2"/>
      <circle cx="96" cy="58" r="3.5" fill="#e8c987">
        <animateTransform attributeName="transform" type="rotate" from="0 120 85" to="360 120 85" dur="8s" repeatCount="indefinite"/></circle>
    </svg>`,atlas:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      ${[0,1,2,3,4].map(i=>`<path d="M${20+i*70} 16 Q${30+i*70} 80 ${16+i*70} 150" stroke="#9a8a72" stroke-opacity=".22" stroke-width="1"/>`).join("")}
      <path d="M232 40 C262 52 270 92 252 120 C240 136 226 140 214 134" stroke="#3f7fae" stroke-opacity=".55" stroke-width="2"/>
      <path fill="${e}" fill-opacity=".22" stroke="${e}" stroke-width="1.6" d="M120 58 C150 44 196 44 214 60 C230 76 226 112 206 126 C184 140 146 138 126 124 C106 110 98 74 120 58 Z">
        <animate attributeName="d" dur="5s" repeatCount="indefinite" keyTimes="0;.4;.6;1" values="M120 58 C150 44 196 44 214 60 C230 76 226 112 206 126 C184 140 146 138 126 124 C106 110 98 74 120 58 Z;M60 50 C120 18 210 26 236 52 C252 74 230 116 208 130 C180 144 140 140 116 122 C80 100 30 70 60 50 Z;M60 50 C120 18 210 26 236 52 C252 74 230 116 208 130 C180 144 140 140 116 122 C80 100 30 70 60 50 Z;M120 58 C150 44 196 44 214 60 C230 76 226 112 206 126 C184 140 146 138 126 124 C106 110 98 74 120 58 Z"/></path>
      <path fill="#6f8db8" fill-opacity=".18" stroke="#6f8db8" stroke-opacity=".7" stroke-width="1.2" d="M96 30 C130 14 200 14 226 30 C214 40 180 44 150 46 C124 48 104 44 96 30 Z">
        <animate attributeName="opacity" dur="5s" repeatCount="indefinite" keyTimes="0;.4;.6;1" values="1;0;0;1"/></path>
      <circle cx="160" cy="92" r="3.5" fill="#fff" stroke="${e}" stroke-width="1.5"/>
      <path d="M40 158H280" stroke="#2a302e" stroke-opacity=".5" stroke-width="5"/>
      <path d="M40 158H280" stroke="${e}" stroke-width="5" stroke-dasharray="240" stroke-dashoffset="240"><animate attributeName="stroke-dashoffset" dur="5s" repeatCount="indefinite" keyTimes="0;.4;.6;1" values="240;120;120;240"/></path>
    </svg>`,war:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <defs><filter id="wg" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.4"/></filter></defs>
      ${[0,1,2,3,4,5].map(i=>`<path d="M${34+i*46} ${148-i%2*10} q14 -32 6 -60 q-6 -22 10 -44" stroke="#9a8a72" stroke-opacity=".45" stroke-width="1.1"/>`).join("")}
      <path d="M150 22 C142 52 168 78 156 104 C148 124 160 140 154 156" stroke="#3f7fae" stroke-opacity=".7" stroke-width="2.6"/>
      <path d="M86 46 C122 30 196 28 236 44 C262 56 268 98 246 120 C214 146 120 148 88 126 C62 108 60 62 86 46 Z" stroke="${e}" stroke-width="1.3" stroke-dasharray="3 3" stroke-opacity=".8"/>
      <path d="M100 102 C120 96 138 88 170 84" stroke="#ff8a1f" stroke-width="2.4" stroke-dasharray="80" stroke-dashoffset="80">
        <animate attributeName="stroke-dashoffset" values="80;0;0;80" keyTimes="0;.45;.85;1" dur="4s" repeatCount="indefinite"/></path>
      <circle cx="94" cy="104" r="12" fill="#ff9a3c" fill-opacity=".35" filter="url(#wg)"/>
      ${[[88,106],[92,98],[98,110],[84,100],[96,104],[90,112],[102,100]].map(([i,a])=>`<circle cx="${i}" cy="${a}" r="2" fill="#f07a12"/>`).join("")}
      <circle cx="210" cy="81" r="13" fill="#45cfff" fill-opacity=".35" filter="url(#wg)"/>
      ${[[206,78],[212,72],[216,82],[200,84],[210,88],[220,76],[204,74],[214,92]].map(([i,a])=>`<circle cx="${i}" cy="${a}" r="2" fill="#1597d6"/>`).join("")}
      <circle cx="176" cy="84" r="6" stroke="#c8432f" stroke-width="1.3"><animate attributeName="r" values="4;16" dur="1.8s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.8s" repeatCount="indefinite"/></circle>
    </svg>`,fields:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round">
      ${[-60,-35,-12,12,35,60].map(i=>`<path d="M110 85C150 ${85+i*1.1} 170 ${85+i*1.1} 210 85" stroke="${e}" stroke-width="1.4" stroke-opacity=".7"/>`).join("")}
      ${[0,1,2,3,4,5,6,7].map(i=>{const a=i/8*Math.PI*2;return`<path d="M${110-Math.cos(a)*14} ${85+Math.sin(a)*14}L${110-Math.cos(a)*40} ${85+Math.sin(a)*40}" stroke="${e}" stroke-width="1.2" stroke-opacity="${Math.cos(a)>.3?.6:0}"/>`}).join("")}
      <circle cx="110" cy="85" r="11" fill="#d64a3a"/><path d="M105 85h10M110 80v10" stroke="#fff" stroke-width="2"/>
      <circle cx="210" cy="85" r="11" fill="#3a6fd6"/><path d="M205 85h10" stroke="#fff" stroke-width="2"/>
      <circle r="3.5" fill="#ffd25a"><animateMotion dur="2.8s" repeatCount="indefinite" path="M110 85C150 47 170 47 210 85"/></circle>
      <circle r="3.5" fill="#ffd25a"><animateMotion dur="2.8s" begin="-1.4s" repeatCount="indefinite" path="M110 85C150 123 170 123 210 85"/></circle>
    </svg>`,waves:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round">
      <path d="M40 26H120" stroke="#2a302e" stroke-width="2"/>
      <g><animateTransform attributeName="transform" type="translate" values="0 0;0 18;0 0" dur="1.6s" repeatCount="indefinite"/>
        <path d="M80 26${Array.from({length:10},(i,a)=>`l${a%2?-8:8} 4`).join("")}" stroke="#2a302e" stroke-width="1.3" stroke-linejoin="round"/>
        <rect x="70" y="66" width="20" height="22" rx="3" fill="#c9800f"/></g>
      ${[0,1,2].map(i=>`<circle cx="230" cy="70" r="${12+i*22}" stroke="${e}" stroke-width="1.6" stroke-opacity="${.8-i*.22}"><animate attributeName="r" values="${12+i*22};${34+i*22}" dur="1.8s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values="${.8-i*.22};${.58-i*.22}" dur="1.8s" repeatCount="indefinite"/></circle>`).join("")}
      <circle cx="230" cy="70" r="5" fill="${e}"/>
      <path d="M20 140c15-22 30-22 45 0s30 22 45 0 30-22 45 0 30 22 45 0 30-22 45 0 30 22 45 0" stroke="${e}" stroke-width="2.4" stroke-dasharray="320" stroke-dashoffset="320"><animate attributeName="stroke-dashoffset" values="320;0" dur="3s" repeatCount="indefinite"/></path>
    </svg>`,photon:e=>{const i=[0,1,2].map(r=>`<path d="M20 ${40+r*18} q10 -8 20 0 t20 0 t20 0 t20 0" stroke="${e}" stroke-width="1.8" stroke-opacity=".85"><animateTransform attributeName="transform" type="translate" values="0 0;30 0" dur="1.6s" begin="${(r*.4).toFixed(1)}s" repeatCount="indefinite"/></path>`).join(""),a=[0,1,2,3].map(r=>`<circle r="3.5" fill="#7fd8ff"><animateMotion dur="1.8s" begin="${(r*.45).toFixed(2)}s" repeatCount="indefinite" path="M128 ${48+r*12} C150 ${40+r*12} 170 ${30+r*10} 196 ${26+r*8}"/></circle>`).join("");return`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round">
      ${i}
      <rect x="120" y="30" width="8" height="84" rx="1.5" fill="#a9b0b6"/>
      ${a}
      <path d="M206 146 H300 M222 154 V92" stroke="${e}" stroke-opacity=".35" stroke-width="1"/>
      <path d="M206 146 C222 146 224 144 228 132 C236 108 250 100 300 100" stroke="${e}" stroke-width="2"/>
    </svg>`},river:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M0 150 L320 150" stroke="${e}" stroke-opacity=".2"/>
      <path d="M210 150 q50 -10 110 -4 l0 24 l-110 0z" fill="#d9c28c" fill-opacity=".55"/>
      <path d="M8 40 C60 30 70 90 120 80 S170 30 200 70 S240 140 300 145" stroke="#5fb8ad" stroke-width="7" stroke-opacity=".9">
        <animate attributeName="d" dur="6s" repeatCount="indefinite" values="M8 40 C60 30 70 90 120 80 S170 30 200 70 S240 140 300 145;M8 40 C66 26 64 100 124 86 S176 24 204 72 S236 140 300 145;M8 40 C60 30 70 90 120 80 S170 30 200 70 S240 140 300 145"/>
      </path>
      <path d="M8 40 C60 30 70 90 120 80 S170 30 200 70 S240 140 300 145" stroke="#e9fffb" stroke-width="1.4" stroke-dasharray="6 14" stroke-opacity=".8">
        <animate attributeName="stroke-dashoffset" values="40;0" dur="1.2s" repeatCount="indefinite"/>
      </path>
      <path d="M96 98 q20 6 34 -4" stroke="#ec7a64" stroke-width="2.4" stroke-opacity=".8"/>
      <path d="M104 64 q14 -6 26 2" stroke="#4f8cff" stroke-width="2.4" stroke-opacity=".8"/>
    </svg>`,typhoon:e=>{const i=a=>{const r=[];for(let s=0;s<=40;s++){const o=s/40*5.2+a*2*Math.PI/3,l=9*Math.exp(.36*(s/40)*5.2);r.push(`${(160+l*Math.cos(o)).toFixed(1)} ${(85-l*Math.sin(o)*.92).toFixed(1)}`)}return`M${r.join("L")}`};return`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <defs>
        <radialGradient id="tyCdo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#9db4cc" stop-opacity=".9"/><stop offset=".6" stop-color="#b9cadb" stop-opacity=".6"/><stop offset="1" stop-color="#b9cadb" stop-opacity="0"/></radialGradient>
      </defs>
      <g>
        <animateTransform attributeName="transform" type="rotate" values="0 160 85;-360 160 85" dur="26s" repeatCount="indefinite"/>
        <g stroke="${e}" stroke-opacity=".55">
          <path d="${i(0)}" stroke-width="9"/>
          <path d="${i(1)}" stroke-width="6" stroke-opacity=".55"/>
          <path d="${i(2)}" stroke-width="4" stroke-opacity=".4"/>
        </g>
        <ellipse cx="160" cy="85" rx="40" ry="37" fill="url(#tyCdo)"/>
      </g>
      <circle cx="160" cy="85" r="6.5" fill="#1d3550"/>
      <circle cx="160" cy="85" r="6.5" stroke="${e}" stroke-opacity=".9" stroke-width="1.6"/>
      <path d="M24 150C70 132 118 112 156 89" stroke="#f2b33d" stroke-width="1.6" stroke-dasharray="4 5">
        <animate attributeName="stroke-dashoffset" values="18;0" dur="1.1s" repeatCount="indefinite"/>
      </path>
      <circle r="2.6" fill="#f2b33d">
        <animateMotion dur="5s" repeatCount="indefinite" path="M24 150C70 132 118 112 156 89"/>
      </circle>
    </svg>`},arthistory:e=>{const i=["#8a3a1a","#c9962e","#c8642a","#e0aa30","#2a2c30","#1a3fd0","#96493a","#e8a070","#1d3a8a","#d81e10","#ff2f86"],a="M-7 4c2-2 9-2 12 1 1 5 0 10-2 14h-10c-2-4-3-9 0-15z",r='<rect x="-7" y="-10" width="3.4" height="15" rx="1.7"/><rect x="-2.6" y="-13" width="3.4" height="18" rx="1.7"/><rect x="1.8" y="-11" width="3.2" height="16" rx="1.6"/><rect x="5.8" y="-6" width="2.8" height="11" rx="1.4"/><rect x="-14" y="4" width="3.6" height="11" rx="1.8" transform="rotate(-50 -12 9)"/>',s="M58 92C90 70 110 112 140 92S190 64 214 88S250 108 262 88",o=[];for(let l=0;l<46;l++){const n=l*2.39996,c=3+l%9*2.1;o.push(`<circle cx="${(276+Math.cos(n)*c*.7).toFixed(1)}" cy="${(86+Math.sin(n)*c).toFixed(1)}" r="1.1" fill="#ffd38a"><animate attributeName="opacity" values=".25;1;.25" dur="${(2+l%5*.4).toFixed(1)}s" repeatCount="indefinite"/></circle>`)}return`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <defs><radialGradient id="ahSpray"><stop offset="0" stop-color="#b03c18" stop-opacity=".85"/><stop offset="1" stop-color="#b03c18" stop-opacity="0"/></radialGradient>
        <radialGradient id="ahGlow"><stop offset="0" stop-color="#ffcf80" stop-opacity=".45"/><stop offset="1" stop-color="#ffcf80" stop-opacity="0"/></radialGradient></defs>
      <circle cx="40" cy="86" r="30" fill="url(#ahSpray)"/>
      <g transform="translate(40 88) scale(1.25)" fill="#1a120c">${`<path d="${a}"/>`}${r}</g>
      ${i.map((l,n)=>`<rect x="${78+n*15.5}" y="128" width="12" height="18" rx="1.5" fill="${l}" fill-opacity=".85"/>`).join("")}
      <path d="${s}" stroke="${e}" stroke-opacity=".35" stroke-width="1.6" stroke-dasharray="2 6"/>
      <circle r="3.2" fill="#fff3df"><animateMotion dur="7s" repeatCount="indefinite" path="${s}"/></circle>
      ${[0,1,2,3,4].map(l=>`<circle cx="${80+l*45}" cy="${[78,101,80,95,86][l]}" r="2.2" fill="${e}"/>`).join("")}
      <circle cx="276" cy="86" r="30" fill="url(#ahGlow)"/>
      ${o.join("")}
    </svg>`},deeptime:e=>{const i=["#7a2a14","#1d3a46","#5a7a6a","#a0522d","#dfe8f0","#6a6248","#4a8a8a","#5a6a3a","#2e4a22","#8a3a22","#4a6a2a","#b8bcc0"],a="M20 96C52 70 70 118 102 92S150 58 178 84S228 120 252 88S288 70 300 78";return`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <defs><linearGradient id="dtFade" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>
      ${i.map((r,s)=>`<rect x="${20+s*23.3}" y="128" width="23.6" height="${18+s%3*4}" fill="${r}" fill-opacity=".75"/>`).join("")}
      <rect x="20" y="128" width="280" height="30" fill="url(#dtFade)"/>
      <path d="${a}" stroke="${e}" stroke-opacity=".35" stroke-width="2" stroke-dasharray="2 6"/>
      <path d="${a}" stroke="#ffb45c" stroke-width="2.2" stroke-dasharray="40 400">
        <animate attributeName="stroke-dashoffset" values="40;-400" dur="6s" repeatCount="indefinite"/>
      </path>
      ${i.map((r,s)=>`<line x1="${31.7+s*23.3}" y1="122" x2="${31.7+s*23.3}" y2="128" stroke="${e}" stroke-opacity=".6" stroke-width="1.4"/>`).join("")}
      <circle r="4" fill="#fff2d8"><animateMotion dur="6s" repeatCount="indefinite" path="${a}"/></circle>
      <circle cx="80" cy="104" r="3" stroke="#7fe0ff" stroke-width="1.4"><animate attributeName="cy" values="110;60" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="3s" repeatCount="indefinite"/></circle>
      <g transform="translate(286 44) scale(.9)" fill="#c0603a" fill-opacity=".85">
        <path d="M-7 4c2-2 9-2 12 1 1 5 0 10-2 14h-10c-2-4-3-9 0-15z"/>
        <rect x="-7" y="-10" width="3.4" height="15" rx="1.7"/><rect x="-2.6" y="-13" width="3.4" height="18" rx="1.7"/><rect x="1.8" y="-11" width="3.2" height="16" rx="1.6"/><rect x="5.8" y="-6" width="2.8" height="11" rx="1.4"/>
        <rect x="-14" y="4" width="3.6" height="11" rx="1.8" transform="rotate(-50 -12 9)"/>
      </g>
    </svg>`},quake:e=>{const s=c=>`M${160-c} 150A${c} ${c} 0 0 1 ${160+c} 150`,o=(c,d=135)=>[(160+d*Math.sin(c*Math.PI/180)).toFixed(1),(150-d*Math.cos(c*Math.PI/180)).toFixed(1)],l=(c,d)=>{const[f,p]=o(c,131),[h,v]=o(d,131);return`M${f} ${p}A131 131 0 0 1 ${h} ${v}`},n=(c,d)=>{const[f,p]=o(c);return`<path d="M${f} ${(+p-5).toFixed(1)}l4.5 7.5h-9z" fill="${e}"><animate attributeName="fill-opacity" values=".35;1;.35" dur="3s" begin="${(d*.6).toFixed(1)}s" repeatCount="indefinite"/></path>`};return`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <defs>
        <clipPath id="qkClip"><path d="${s(128)}Z"/></clipPath>
        <radialGradient id="qkCore" cx="50%" cy="100%" r="100%"><stop offset="0" stop-color="#fff0c8"/><stop offset=".35" stop-color="#ffb04a"/><stop offset="1" stop-color="#e2551c"/></radialGradient>
      </defs>
      <path d="${s(128)}Z" fill="#b98c6a" fill-opacity=".38"/>
      <path d="${s(128*.94)}Z" fill="#8f4a2c" fill-opacity=".42"/>
      <path d="${s(128*.546)}Z" fill="url(#qkCore)" fill-opacity=".9"/>
      <path d="${s(128*.19)}Z" fill="#fff4d8"/>
      <g clip-path="url(#qkClip)">
        <circle cx="160" cy="26" r="10" stroke="#3fb6e8" stroke-width="2.4"><animate attributeName="r" values="6;150" dur="4s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values="1;0" dur="4s" repeatCount="indefinite"/></circle>
        <circle cx="160" cy="26" r="6" stroke="#e8467a" stroke-width="2.4"><animate attributeName="r" values="4;86" dur="4s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values="1;0" dur="4s" repeatCount="indefinite"/></circle>
      </g>
      <path d="${s(128)}" stroke="${e}" stroke-opacity=".7" stroke-width="1.6"/>
      <path d="${l(104,143)}" stroke="#e8467a" stroke-width="2.2" stroke-dasharray="3 4"/>
      <path d="${l(-143,-104)}" stroke="#e8467a" stroke-width="2.2" stroke-dasharray="3 4"/>
      <line x1="20" y1="150" x2="300" y2="150" stroke="${e}" stroke-opacity=".35"/>
      <circle cx="160" cy="26" r="4" fill="#ff7a3c"/>
      ${[38,-70,160].map(n).join("")}
    </svg>`},karst:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8 150V88C40 118 62 118 92 76C112 50 132 52 156 74L204 84V150Z" fill="#b0a68e" fill-opacity=".55"/>
      <g stroke="#7a5f43" stroke-opacity=".75" stroke-width="2">
        <path d="M8 104C36 72 62 72 90 104S132 136 150 112"/>
        <path d="M8 122C36 90 62 90 90 122S132 154 150 130"/>
        <path d="M8 140C36 108 62 108 90 140"/>
      </g>
      <path d="M150 62L188 150" stroke="${e}" stroke-width="2.4"/>
      <path d="M180 112V84L312 84V150H188" fill="#c6c0ae" fill-opacity=".6"/>
      <g fill="#a7a596" stroke="#6f6e62" stroke-opacity=".6"><path d="M204 84c2-34 8-40 14-40s10 8 12 40z"/><path d="M238 84c2-22 7-28 11-28s9 6 10 28z"/><path d="M276 84c2-40 8-48 13-48s10 10 12 48z"/></g>
      <path d="M150 62L188 150" stroke="#fff6e0" stroke-width="1.2" stroke-dasharray="10 78" stroke-opacity=".9">
        <animate attributeName="stroke-dashoffset" values="88;0" dur="3.6s" repeatCount="indefinite"/>
      </path>
      <path d="M186 80C200 80 212 82 226 84V122H304" stroke="#5fa8bd" stroke-width="3" stroke-opacity=".85"/>
      <path d="M186 80C200 80 212 82 226 84V122H304" stroke="#e9fffb" stroke-width="1.2" stroke-dasharray="4 8">
        <animate attributeName="stroke-dashoffset" values="24;0" dur="1.2s" repeatCount="indefinite"/>
      </path>
      <ellipse cx="226" cy="85" rx="5" ry="1.6" fill="#5fa8bd" fill-opacity=".5">
        <animate attributeName="rx" values="3;6;3" dur="1.6s" repeatCount="indefinite"/>
        <animate attributeName="fill-opacity" values=".7;.2;.7" dur="1.6s" repeatCount="indefinite"/>
      </ellipse>
      <g fill="#efe4c8"><path d="M254 108l3 10l3 -10z"/><path d="M272 108l3 12l3 -12z"/><path d="M262 124l3 -8l3 8z"/><path d="M286 108v14h4v-14z"/></g>
      <circle cx="257" r="1.3" fill="#bfe6f0">
        <animate attributeName="cy" values="118;118;121" keyTimes="0;.55;1" dur="2.2s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.2;.9;1" dur="2.2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="275" r="1.3" fill="#bfe6f0">
        <animate attributeName="cy" values="120;120;122.5" keyTimes="0;.6;1" dur="2.9s" begin="1.1s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.2;.9;1" dur="2.9s" begin="1.1s" repeatCount="indefinite"/>
      </circle>
    </svg>`,eco:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M0 136 q40 -6 80 0 t80 0 t80 0 t80 0" stroke="#5fb8d6" stroke-width="2" stroke-opacity=".6">
        <animate attributeName="d" dur="4s" repeatCount="indefinite" values="M0 136 q40 -6 80 0 t80 0 t80 0 t80 0;M0 136 q40 6 80 0 t80 0 t80 0 t80 0;M0 136 q40 -6 80 0 t80 0 t80 0 t80 0"/>
      </path>
      <path d="M36 134 C70 92 250 92 284 134 q-124 16 -248 0z" fill="${e}" fill-opacity=".28" stroke="${e}" stroke-opacity=".6"/>
      <path d="M96 106v-30" stroke="#8a6a44" stroke-width="5"/>
      <circle cx="96" cy="60" r="24" fill="${e}" fill-opacity=".55"/>
      <g stroke="${e}" stroke-width="2"><path d="M136 110v-8M144 112v-10M152 110v-7M204 112v-8M212 110v-9"/></g>
      <path d="M232 106v-14" stroke="${e}" stroke-width="2"/>
      <circle cx="232" cy="88" r="5" fill="#f2b84b"/>
      <circle r="2.6" fill="#e0a020"><animateMotion dur="3s" repeatCount="indefinite" path="M232 72 a14 10 0 1 1 -1 0z"/></circle>
      <g fill="#fffaf0" stroke="#8d7a68" stroke-width="1.6"><ellipse cx="176" cy="106" rx="11" ry="7"/><ellipse cx="186" cy="99" rx="5" ry="4.5"/><path d="M186 95l-2 -10M190 95l1 -10"/></g>
      <path d="M134 40 H254" stroke="${e}" stroke-opacity=".35" stroke-dasharray="3 5"/>
      <g fill="#fff" stroke="${e}" stroke-width="1.6"><circle cx="134" cy="40" r="6"/><circle cx="194" cy="40" r="6"/><circle cx="254" cy="40" r="6"/></g>
      <circle r="3" fill="#f2b84b"><animateMotion dur="2.4s" repeatCount="indefinite" path="M134 40 H254"/></circle>
    </svg>`,verb:e=>{const i='font-family="ui-rounded,Arial Rounded MT Bold,Helvetica Neue,Arial,sans-serif" font-weight="800" font-size="22"',a="#1f2347",r=(s,o)=>`<rect x="${s}" y="50" width="${o}" height="32" rx="7" fill="#fff" stroke="${a}" stroke-width="2.5"/>`;return`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <rect x="16" y="26" width="288" height="72" rx="14" fill="#fff6e6" stroke="${a}" stroke-width="3"/>
      <path d="M30 101h260" stroke="${a}" stroke-width="4" stroke-opacity=".9"/>
      ${r(40,72)}${r(124,56)}${r(192,62)}
      <text x="52" y="73" fill="${a}" ${i}>Do</text>
      <g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.45;.55;.9;1" dur="4s" repeatCount="indefinite"/>
        <rect x="80" y="54" width="27" height="24" rx="5" fill="#ffc94a" stroke="${a}" stroke-width="2"/><text x="83" y="73" fill="${a}" ${i}>es</text></g>
      <text x="134" y="73" fill="${a}" ${i}>Mia</text>
      <text x="200" y="73" fill="${a}" ${i}>walk</text>
      <g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;-80 -30;-160 0;-160 0;0 0" keyTimes="0;.2;.35;.5;.9;1" dur="4s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="1;1;1;0;0;1" keyTimes="0;.2;.45;.5;.95;1" dur="4s" repeatCount="indefinite"/>
        <rect x="248" y="54" width="20" height="24" rx="5" fill="#ffc94a" stroke="${a}" stroke-width="2"/><text x="252" y="73" fill="${a}" ${i}>s</text></g>
      <rect x="40" y="128" width="240" height="8" rx="4" fill="#fff6e6" stroke="${a}" stroke-width="2.5"/>
      <rect x="112" y="126" width="58" height="12" rx="6" fill="#ffb04a" stroke="${a}" stroke-width="2.5"/>
      <path d="M210 132v-28" stroke="${a}" stroke-width="3"/><path d="M210 104h24l-6 6 6 6h-24z" fill="#e5484d" stroke="${a}" stroke-width="2.5"/>
      <circle cx="140" cy="118" r="7" fill="#ffd23f" stroke="${a}" stroke-width="2.5"><animate attributeName="cx" values="120;160;120" dur="5s" repeatCount="indefinite"/></circle>
    </svg>`},oracle:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M160 18c34 0 52 10 56 30 14 4 18 16 16 36-2 22-8 30-16 34-4 22-26 36-56 36s-52-14-56-36c-8-4-14-12-16-34-2-20 2-32 16-36 4-20 22-30 56-30z" fill="#efe4cc" fill-opacity=".9" stroke="${e}" stroke-opacity=".5"/>
      <path d="M160 22v128" stroke="#a88a5c" stroke-opacity=".5"/>
      <path d="M128 52v56" stroke="#2b1a0e" stroke-width="3" stroke-dasharray="60" stroke-dashoffset="60"><animate attributeName="stroke-dashoffset" values="60;0;0" keyTimes="0;.4;1" dur="3.2s" repeatCount="indefinite"/></path>
      <path d="M128 76l22-8" stroke="#2b1a0e" stroke-width="2.6" stroke-dasharray="26" stroke-dashoffset="26"><animate attributeName="stroke-dashoffset" values="26;26;0;0" keyTimes="0;.4;.6;1" dur="3.2s" repeatCount="indefinite"/></path>
      <g stroke="#c0392b" stroke-width="2.4"><path d="M178 56h34"/><path d="M186 64v10M204 64v10M195 62v14M186 84v10M204 84v10M195 82v14"/></g>
    </svg>`,nucleus:()=>{const e=[-58,-30,-4,24,52].map((a,r)=>{const s=a*Math.PI/180,o=46+r%2*8,l=(70+Math.cos(s)*o).toFixed(1),n=(96+Math.sin(s)*o).toFixed(1);return`<path d="M70 96L${l} ${n}" stroke="#f3f6fa" stroke-width="4.2" stroke-opacity="0"><animate attributeName="stroke-opacity" values="0;.85;.55;0" keyTimes="0;.08;.6;1" dur="3.6s" begin="${(r*.7).toFixed(1)}s" repeatCount="indefinite"/></path>`}).join(""),i=["M150 120c18 -8 22 -28 40 -30s20 14 36 8 10 -26 26 -30","M170 60c14 10 30 4 38 18s-6 26 8 34 26 -4 30 8"].map((a,r)=>`<path d="${a}" stroke="#cfe6ff" stroke-width="1.4" stroke-opacity="0" stroke-dasharray="3 2.2"><animate attributeName="stroke-opacity" values="0;.8;.4;0" keyTimes="0;.1;.6;1" dur="4.2s" begin="${(.9+r*1.6).toFixed(1)}s" repeatCount="indefinite"/></path>`).join("");return`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <rect x="8" y="8" width="304" height="154" rx="10" fill="#06080c"/>
      <rect x="14" y="14" width="4" height="142" rx="2" fill="#bcd8ff" fill-opacity=".55"/>
      <rect x="18" y="14" width="80" height="142" fill="url(#nlGlow)"/>
      <defs><linearGradient id="nlGlow" x1="0" x2="1"><stop offset="0" stop-color="#9cc4ff" stop-opacity=".16"/><stop offset="1" stop-color="#9cc4ff" stop-opacity="0"/></linearGradient></defs>
      <circle cx="66" cy="96" r="4" fill="#8a93a0"/>
      ${e}${i}
      <path d="M40 22L292 150" stroke="#e9eef6" stroke-width="1.1" stroke-opacity="0" stroke-dasharray="1.6 2.4"><animate attributeName="stroke-opacity" values="0;0;.9;.5;0" keyTimes="0;.45;.5;.8;1" dur="5s" repeatCount="indefinite"/></path>
      <path d="M220 150h60" stroke="#8a93a0" stroke-opacity=".7"/><path d="M220 146v8M250 148v4M280 146v8" stroke="#8a93a0" stroke-opacity=".7"/>
    </svg>`},rock:()=>{const i=[["M189 121L189 119L205 89L220 90L232 114L230 117L209 127Z","#8e9096"],["M233 74L220 90L205 89L198 83L195 69L207 57L228 63Z","#d8d4c8"],["M195 69L198 83L169 89L170 57L175 57Z","#c9a24e"],["M292 62L292 146L250 113L261 77Z","#4d6da4"],["M261 77L250 113L232 114L220 90L233 74Z","#a04f3c"],["M189 119L189 121L159 155L152 155L152 96L166 94Z","#6d9568"],["M152 15L188 15L190 39L175 57L170 57L152 49Z","#e7e2d3"],["M292 29L292 62L261 77L233 74L228 63L233 45Z","#7d4a78"],["M215 155L159 155L189 121L209 127Z","#5f6168"],["M292 146L292 155L239 155L230 117L232 114L250 113Z","#b9b4a6"],["M207 57L195 69L175 57L190 39L205 47Z","#3f5f93"],["M205 89L189 119L166 94L169 89L198 83Z","#cf8a4a"],["M218 15L292 15L292 29L233 45L221 32Z","#9aa0a8"],["M239 155L215 155L209 127L230 117Z","#d6c07a"],["M170 57L169 89L166 94L152 96L152 49Z","#596e9e"],["M221 32L233 45L228 63L207 57L205 47Z","#c66e55"],["M188 15L218 15L221 32L205 47L190 39Z","#e2ddd0"]].map(([r,s],o)=>`<path d="${r}" fill="${s}" fill-opacity=".86"/>`+(o%3===0?`<path d="${r}" fill="#07080a" opacity="0"><animate attributeName="opacity" values="0;.92;0;0" keyTimes="0;.25;.5;1" dur="6s" begin="${(o*.37%6).toFixed(2)}s" repeatCount="indefinite"/></path>`:"")).join(""),a=Array.from({length:36},(r,s)=>{const o=s*Math.PI/18;return`<path d="M${(222+Math.cos(o)*64).toFixed(1)} ${(85+Math.sin(o)*64).toFixed(1)}L${(222+Math.cos(o)*(s%9?67:70)).toFixed(1)} ${(85+Math.sin(o)*(s%9?67:70)).toFixed(1)}"/>`}).join("");return`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <defs><clipPath id="rkField"><circle cx="222" cy="85" r="60"/></clipPath></defs>
      <path d="M22 118L30 86L52 70L82 72L104 88L110 114L92 132L50 136Z" fill="#9c958b"/>
      <path d="M88 76L104 88L110 114L98 126Z" fill="#c3bdb2"/>
      <g fill="#2b2a2c"><circle cx="44" cy="96" r="2.4"/><circle cx="66" cy="112" r="2"/><circle cx="78" cy="90" r="2.6"/><circle cx="56" cy="122" r="1.6"/><circle cx="38" cy="114" r="1.8"/></g>
      <g fill="#d8a593" fill-opacity=".8"><path d="M58 84l6 2-2 6-6-1z"/><path d="M80 112l7 1-1 7-6-2z"/><path d="M36 102l5 0 1 5-5 1z"/></g>
      <g fill="#eeebe4" fill-opacity=".7"><circle cx="70" cy="100" r="2"/><circle cx="50" cy="106" r="1.6"/><circle cx="90" cy="102" r="1.4"/></g>
      <path d="M122 92h18" stroke="#8d8f94" stroke-width="1.2" stroke-dasharray="2 3"/>
      <circle cx="222" cy="85" r="62" fill="#07080a"/>
      <g clip-path="url(#rkField)"><g>
        <animateTransform attributeName="transform" type="rotate" values="0 222 85;90 222 85" dur="24s" repeatCount="indefinite"/>
        ${i}
        <g stroke="#07080a" stroke-opacity=".28" stroke-width=".9"><path d="M176 92l18 -6M178 98l20 -7M181 104l20 -7"/></g>
      </g></g>
      <g stroke="#e8e4da" stroke-opacity=".28" stroke-width=".6"><path d="M162 85H282M222 25V145"/></g>
      <g stroke="#8d8f94" stroke-opacity=".6" stroke-width=".8">${a}</g>
    </svg>`},atom:e=>{const i=[0,1,2,3].map(r=>`<circle r="2.6" fill="#ffb35c"><animateMotion dur="2.2s" begin="${(r*.5).toFixed(1)}s" repeatCount="indefinite" path="M14 ${48+r*22} L190 ${48+r*22+(r===1?-10:r===2?12:0)}"/></circle>`).join(""),a=[[656.3,"#ff3b2a"],[486.1,"#22d3ff"],[434,"#5a5cff"],[410.2,"#8a3dff"]].map(([r,s])=>`<rect x="${(212+(r-400)/300*96).toFixed(1)}" y="48" width="3" height="74" fill="${s}"><animate attributeName="opacity" values=".35;1;.35" dur="2.4s" begin="${((656.3-r)/120).toFixed(2)}s" repeatCount="indefinite"/></rect>`).join("");return`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round">
      <circle cx="104" cy="92" r="38" stroke="${e}" stroke-opacity=".35"/>
      <circle cx="104" cy="92" r="3.5" fill="#fff1cf"/>
      <circle cx="104" cy="92" r="9" fill="#ffd98a" fill-opacity=".25"/>
      ${i}
      <circle r="2.8" fill="#ffd27a"><animateMotion dur="2.6s" repeatCount="indefinite" keyPoints="0;0.55;1" keyTimes="0;0.6;1" path="M14 93 L96 92 L14 70"/></circle>
      <path d="M206 128 H312" stroke="${e}" stroke-opacity=".35"/>
      ${a}
    </svg>`},optics:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 98H118" stroke="#e8e4da" stroke-width="3" stroke-opacity=".9"/>
      <path d="M22 98H118" stroke="#e8e4da" stroke-width="9" stroke-opacity=".18"/>
      <path d="M118 128L150 52L182 128Z" fill="${e}" fill-opacity=".14" stroke="#2a302e" stroke-width="1.6"/>
      ${[["#d64032",-8],["#e8892a",-2],["#d9b31f",4],["#3aa35a",10],["#2f7fd0",16],["#6a4bc4",22]].map(([i,a],r)=>`<path d="M163 ${96+r*1.2}L298 ${70+a*3.2}" stroke="${i}" stroke-width="2.6" stroke-opacity=".9" stroke-dasharray="160" stroke-dashoffset="160"><animate attributeName="stroke-dashoffset" values="160;0;0;160" keyTimes="0;.35;.85;1" dur="4.5s" begin="${r*.08}s" repeatCount="indefinite"/></path>`).join("")}
      <path d="M300 34V150" stroke="#2a302e" stroke-width="2"/>
      <g opacity=".55">${Array.from({length:9},(i,a)=>`<path d="M40 ${30+a*3}c8 -4 16 4 24 0s16 4 24 0" stroke="${e}" stroke-width="1" stroke-opacity="${.25+a%3*.15}"/>`).join("")}</g>
    </svg>`,machine:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 150H300" stroke="#2a302e" stroke-width="2"/>
      <path d="M120 22H200" stroke="#2a302e" stroke-width="4"/>
      <circle cx="160" cy="38" r="11" stroke="#2a302e" stroke-width="2.2"/><circle cx="160" cy="38" r="2.4" fill="#2a302e"/>
      <path d="M160 22V27" stroke="#2a302e" stroke-width="2"/>
      <g><animateTransform attributeName="transform" type="translate" values="0 0;0 -46;0 -46;0 0" keyTimes="0;.55;.8;1" dur="4.8s" repeatCount="indefinite"/>
        <path d="M149 38V120" stroke="#2a302e" stroke-width="1.4"/>
        <rect x="135" y="120" width="28" height="22" rx="2" fill="${e}" fill-opacity=".9"/>
        <path d="M139 127H159M139 134H159" stroke="#2a302e" stroke-opacity=".35"/></g>
      <path d="M171 38V70" stroke="#2a302e" stroke-width="1.4"><animate attributeName="d" values="M171 38V70;M171 38V116;M171 38V116;M171 38V70" keyTimes="0;.55;.8;1" dur="4.8s" repeatCount="indefinite"/></path>
      <g><animateTransform attributeName="transform" type="translate" values="0 0;0 46;0 46;0 0" keyTimes="0;.55;.8;1" dur="4.8s" repeatCount="indefinite"/>
        <rect x="165" y="70" width="12" height="20" rx="3" fill="#e8b31c" stroke="#2a302e" stroke-width="1"/></g>
      <path d="M40 150L64 132L88 150" fill="#2a302e" fill-opacity=".12" stroke="#2a302e" stroke-width="1.4"/>
      <g><animateTransform attributeName="transform" type="rotate" values="-8 64 132;6 64 132;6 64 132;-8 64 132" keyTimes="0;.55;.8;1" dur="4.8s" repeatCount="indefinite"/>
        <path d="M22 132H106" stroke="#2a302e" stroke-width="3"/>
        <rect x="16" y="112" width="20" height="20" fill="#2a302e" fill-opacity=".55"/></g>
      <path d="M232 150L292 112V150Z" fill="${e}" fill-opacity=".14" stroke="#2a302e" stroke-width="1.4"/>
      <g><animateTransform attributeName="transform" type="translate" values="0 0;34 -21;34 -21;0 0" keyTimes="0;.55;.8;1" dur="4.8s" repeatCount="indefinite"/>
        <rect x="236" y="134" width="16" height="12" transform="rotate(-32 244 140)" fill="#2a302e" fill-opacity=".7"/></g>
    </svg>`,rocket:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M-10 168C60 120 180 96 330 104" stroke="#2a302e" stroke-opacity=".18" stroke-width="1.2" stroke-dasharray="3 4"/>
      <path d="M0 150H320" stroke="#2a302e" stroke-opacity=".3"/>
      <path d="M150 150V96M146 150V102M154 150V102" stroke="#2a302e" stroke-opacity=".35"/>
      <g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;20 -118" keyTimes="0;.25;1" keySplines="0 0 1 1;.55 0 .9 .6" calcMode="spline" dur="4.8s" repeatCount="indefinite"/>
        <g><animateTransform attributeName="transform" type="rotate" values="0 166 120;0 166 120;14 166 120" keyTimes="0;.35;1" dur="4.8s" repeatCount="indefinite"/>
          <path d="M162 150c-6 10 -6 22 4 34c10 -12 10 -24 4 -34Z" fill="${e}" fill-opacity=".9"><animate attributeName="opacity" values="0;0;1;1" keyTimes="0;.18;.22;1" dur="4.8s" repeatCount="indefinite"/></path>
          <path d="M163 150c-3 6 -3 12 3 19c6 -7 6 -13 3 -19Z" fill="#fff4d6"><animate attributeName="opacity" values="0;0;1;1" keyTimes="0;.18;.22;1" dur="4.8s" repeatCount="indefinite"/></path>
          <path d="M162 150V96l4 -14l4 14v54Z" fill="#2a302e" fill-opacity=".85"/>
          <path d="M166 82v-10" stroke="#2a302e" stroke-width="1.6"/>
          <path d="M154 150v-26l4 -6v32ZM178 150v-26l-4 -6v32Z" fill="#2a302e" fill-opacity=".6"/>
          <rect x="163" y="104" width="6" height="4" fill="${e}"/></g></g>
      <g fill="#2a302e" fill-opacity=".14"><circle cx="120" cy="148" r="14"><animate attributeName="r" values="0;0;22;26" keyTimes="0;.2;.6;1" dur="4.8s" repeatCount="indefinite"/></circle>
        <circle cx="200" cy="148" r="12"><animate attributeName="r" values="0;0;18;24" keyTimes="0;.22;.65;1" dur="4.8s" repeatCount="indefinite"/></circle></g>
    </svg>`,heat:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M40 150H280" stroke="#2a302e" stroke-opacity=".3"/>
      <rect x="96" y="140" width="88" height="10" rx="3" fill="#2a302e" fill-opacity=".7"/>
      <path d="M110 144h60" stroke="${e}" stroke-width="2.2"><animate attributeName="stroke-opacity" values=".3;1;.3" dur="2.4s" repeatCount="indefinite"/></path>
      <path d="M108 70V136h64V70" stroke="#2a302e" stroke-width="1.6"/>
      <rect x="110" y="96" width="60" height="40" fill="#2f7fd0" fill-opacity=".14"/>
      ${[0,1,2,3,4].map(i=>`<circle cx="${120+i*10}" cy="132" r="1.6" fill="#2a302e" fill-opacity=".45"><animate attributeName="cy" values="132;98" dur="${1.6+i*.25}s" begin="${i*.3}s" repeatCount="indefinite"/><animate attributeName="r" values="1.4;3.4" dur="${1.6+i*.25}s" begin="${i*.3}s" repeatCount="indefinite"/></circle>`).join("")}
      <path d="M150 40V128" stroke="#2a302e" stroke-width="2"/><circle cx="150" cy="130" r="3.4" fill="${e}"/>
      <path d="M150 128V74" stroke="${e}" stroke-width="2"><animate attributeName="d" values="M150 128V110;M150 128V74;M150 128V74" keyTimes="0;.6;1" dur="4.8s" repeatCount="indefinite"/></path>
      <path d="M210 120c12 -2 22 -10 30 -24s16 -22 30 -22" stroke="#2a302e" stroke-opacity=".5" stroke-width="1.4"/>
      <path d="M210 120V60M210 120H272" stroke="#2a302e" stroke-opacity=".3"/>
      <path d="M210 112l14 -18h22l14 -18" stroke="${e}" stroke-width="1.8" stroke-dasharray="80" stroke-dashoffset="80"><animate attributeName="stroke-dashoffset" values="80;0;0" keyTimes="0;.7;1" dur="4.8s" repeatCount="indefinite"/></path>
    </svg>`,sound:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M40 150H280" stroke="#2a302e" stroke-opacity=".3"/>
      <rect x="62" y="126" width="72" height="22" rx="2" fill="#b98a55" fill-opacity=".7" stroke="#2a302e" stroke-opacity=".4"/>
      <path d="M92 126V104M86 104V52M98 104V52M86 104c0 6 12 6 12 0" stroke="#2a302e" stroke-width="2.4"/>
      <path d="M118 30V58" stroke="#2a302e" stroke-opacity=".5"/>
      <g><animateTransform attributeName="transform" type="rotate" values="0 118 30;18 118 30;0 118 30" dur="1.2s" repeatCount="indefinite"/>
        <path d="M118 30V58" stroke="#2a302e" stroke-width=".8"/><circle cx="118" cy="64" r="7" fill="#f4f1ea" stroke="#2a302e" stroke-opacity=".5"/></g>
      ${[0,1,2,3].map(i=>`<circle cx="92" cy="70" r="10" stroke="${e}" stroke-width="1.6"><animate attributeName="r" values="10;120" dur="3.2s" begin="${i*.8}s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values=".9;0" dur="3.2s" begin="${i*.8}s" repeatCount="indefinite"/></circle>`).join("")}
      <rect x="196" y="88" width="88" height="56" rx="5" fill="#2a302e" fill-opacity=".85"/>
      <rect x="202" y="94" width="52" height="40" rx="2" fill="#06120c"/>
      <path d="M204 114 C210 100 216 100 222 114 S234 128 240 114 S250 100 252 108" stroke="#7dffa8" stroke-width="1.6"><animate attributeName="d" values="M204 114 C210 100 216 100 222 114 S234 128 240 114 S250 100 252 108;M204 114 C207 104 210 104 213 114 S219 124 222 114 S228 104 231 114 S237 124 240 114 S246 104 252 112;M204 114 C210 100 216 100 222 114 S234 128 240 114 S250 100 252 108" dur="4s" repeatCount="indefinite"/></path>
      ${[0,1,2].map(i=>`<circle cx="${266+i%2*8}" cy="${100+i*12}" r="3" fill="${i===2?e:"#c9ccd0"}"/>`).join("")}
    </svg>`,electro:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M40 150H280" stroke="#2a302e" stroke-opacity=".3"/>
      <path d="M72 78V150H168V78" stroke="#2a302e" stroke-width="1.6"/>
      <rect x="74" y="104" width="92" height="44" fill="#2f7fd0" fill-opacity=".16"/>
      <rect x="92" y="62" width="9" height="76" fill="#a9b3bb" stroke="#2a302e" stroke-opacity=".5"/>
      <rect x="138" y="62" width="9" height="76" fill="#d27a4c" stroke="#2a302e" stroke-opacity=".5"/>
      ${[0,1,2,3].map(i=>`<circle cx="${142+i%2*3}" cy="132" r="2.2" fill="#fff" stroke="#2a302e" stroke-opacity=".4"><animate attributeName="cy" values="132;106" dur="${1.4+i*.3}s" begin="${i*.35}s" repeatCount="indefinite"/></circle>`).join("")}
      <path d="M96 62V36H143V62" stroke="#2a302e" stroke-width="1.6"/>
      <circle cx="120" cy="36" r="9" fill="#f4f1ea" stroke="#2a302e" stroke-width="1.4"/>
      <path d="M120 42L125 31" stroke="${e}" stroke-width="1.6"><animateTransform attributeName="transform" type="rotate" values="-30 120 42;25 120 42;-30 120 42" dur="3.2s" repeatCount="indefinite"/></path>
      <circle r="2.6" fill="${e}"><animateMotion dur="2.4s" repeatCount="indefinite" path="M96 62V36H143V62"/></circle>
      <path d="M196 140h84M206 140V70M270 140V70" stroke="#2a302e" stroke-opacity=".35"/>
      <rect x="210" y="92" width="56" height="48" fill="#e9c25a" fill-opacity=".18"/>
      <path d="M226 140V96M250 140V96" stroke="#2a302e" stroke-width="3"/>
      <path d="M226 96V74H250V96" stroke="${e}" stroke-width="1.6" stroke-dasharray="4 3"><animate attributeName="stroke-dashoffset" values="0;-14" dur="1s" repeatCount="indefinite"/></path>
    </svg>`,thermo:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M40 150H280" stroke="#2a302e" stroke-opacity=".3"/>
      <rect x="112" y="138" width="96" height="12" rx="3" fill="#2a302e" fill-opacity=".75"/>
      <path d="M128 142h64" stroke="${e}" stroke-width="2.4"><animate attributeName="stroke-opacity" values=".2;1;1;.2" keyTimes="0;.35;.65;1" dur="4.8s" repeatCount="indefinite"/></path>
      <path d="M126 136V36M194 136V36" stroke="#2a302e" stroke-width="1.8"/>
      <path d="M126 136H194" stroke="#2a302e" stroke-width="1.8"/>
      <g><animateTransform attributeName="transform" type="translate" values="0 0;0 -34;0 -34;0 0" keyTimes="0;.4;.65;1" dur="4.8s" repeatCount="indefinite"/>
        <rect x="128" y="84" width="64" height="8" fill="#c9800f" fill-opacity=".9"/>
        <path d="M160 84V40" stroke="#2a302e" stroke-width="2"/></g>
      ${[[140,120],[172,112],[152,104],[182,126],[136,100],[166,128]].map(([i,a],r)=>`<circle cx="${i}" cy="${a}" r="3.4" fill="${r%2?e:"#2f7fd0"}" fill-opacity=".85"><animateTransform attributeName="transform" type="translate" values="0 0;${r%3*4-4} ${-6-r*3};${4-r%2*8} ${-16-r*2};0 0" dur="${2.4+r*.3}s" repeatCount="indefinite"/></circle>`).join("")}
      <path d="M216 120c18 -4 34 -22 40 -50" stroke="#2a302e" stroke-opacity=".5" stroke-width="1.4"/>
      <path d="M216 120V64H262" stroke="#2a302e" stroke-opacity=".3"/>
      <circle cx="226" cy="102" r="3" fill="${e}"><animate attributeName="cx" values="246;226;226;246" keyTimes="0;.4;.65;1" dur="4.8s" repeatCount="indefinite"/><animate attributeName="cy" values="84;102;102;84" keyTimes="0;.4;.65;1" dur="4.8s" repeatCount="indefinite"/></circle>
      <text x="264" y="68" font-family="Times New Roman,serif" font-style="italic" font-size="12" fill="#2a302e">V</text>
      <text x="206" y="62" font-family="Times New Roman,serif" font-style="italic" font-size="12" fill="#2a302e">p</text>
    </svg>`,float:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <rect x="0" y="62" width="320" height="108" fill="${e}" fill-opacity=".08"/>
      <path d="M0 62c20 -5 40 5 60 0s40 5 60 0 40 5 60 0 40 5 60 0 40 5 60 0 40 5 60 0" stroke="#2a302e" stroke-width="1.6">
        <animateTransform attributeName="transform" type="translate" values="0 0;-40 0" dur="3s" repeatCount="indefinite"/></path>
      <g><animateTransform attributeName="transform" type="translate" values="0 -4;0 4;0 -4" dur="5.4s" repeatCount="indefinite"/>
        <path d="M44 50H176L166 74H58Z" fill="#2a302e" fill-opacity=".8"/>
        <path d="M44 50H176L172 60H50Z" fill="${e}" fill-opacity=".9"/>
        <rect x="58" y="22" width="14" height="28" fill="#2a302e" fill-opacity=".55"/>
        ${[0,1,2,3,4].map(i=>`<rect x="${80+i*17}" y="38" width="15" height="12" fill="${["#c9800f","#2f7fd0","#d64032","#3aa35a","#c9800f"][i]}" fill-opacity=".85"/>`).join("")}
        ${[0,1,2].map(i=>`<rect x="${97+i*17}" y="26" width="15" height="12" fill="${["#2f7fd0","#d64032","#3aa35a"][i]}" fill-opacity=".85"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${.2+i*.15};${.25+i*.15};.9;1" dur="5.4s" repeatCount="indefinite"/></rect>`).join("")}</g>
      <g><animateTransform attributeName="transform" type="translate" values="0 0;0 46;0 46;0 0" keyTimes="0;.45;.7;1" dur="6s" repeatCount="indefinite"/>
        <path d="M200 96c0 -7 12 -9 36 -9h40c10 0 16 4 16 9s-6 9 -16 9h-40c-24 0 -36 -2 -36 -9Z" fill="#2a302e" fill-opacity=".75"/>
        <path d="M240 87v-7h14v7" fill="#2a302e" fill-opacity=".75"/>
        <path d="M262 112V124" stroke="${e}" stroke-width="2"/><path d="M258 120l4 5 4 -5" stroke="${e}" stroke-width="2"/>
        <path d="M228 88V76" stroke="#2a302e" stroke-opacity=".5" stroke-width="2"/><path d="M224 80l4 -5 4 5" stroke="#2a302e" stroke-opacity=".5" stroke-width="2"/></g>
      <g stroke="#2a302e" stroke-opacity=".35">${[0,1,2,3].map(i=>`<path d="M${20+i*6} ${84+i*18}h${10+i*6}"/>`).join("")}</g>
    </svg>`,motion:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M30 104H262" stroke="#2a302e" stroke-width="3"/>
      <path d="M30 110H262" stroke="#2a302e" stroke-opacity=".25" stroke-width="1"/>
      ${Array.from({length:24},(i,a)=>`<path d="M${34+a*9.6} 110v${a%5?3:6}" stroke="#2a302e" stroke-opacity=".35"/>`).join("")}
      <circle cx="272" cy="94" r="10" stroke="#2a302e" stroke-width="1.8"/>
      <g><animateTransform attributeName="transform" type="translate" values="0 0;150 0;150 0" keyTimes="0;.7;1" keySplines=".55 0 1 1;0 0 1 1" calcMode="spline" dur="3.6s" repeatCount="indefinite"/>
        <path d="M60 84H242" stroke="#2a302e" stroke-width="1" stroke-dasharray="2 3"/>
        <rect x="40" y="80" width="46" height="18" rx="3" fill="${e}" fill-opacity=".9"/>
        <rect x="46" y="74" width="34" height="6" rx="1.5" fill="#2a302e" fill-opacity=".55"/>
        <circle cx="50" cy="101" r="3.6" fill="#2a302e"/><circle cx="76" cy="101" r="3.6" fill="#2a302e"/></g>
      <g><animateTransform attributeName="transform" type="translate" values="0 0;0 52;0 52" keyTimes="0;.7;1" keySplines=".55 0 1 1;0 0 1 1" calcMode="spline" dur="3.6s" repeatCount="indefinite"/>
        <path d="M282 94v12" stroke="#2a302e" stroke-width="1"/>
        <rect x="276" y="106" width="12" height="16" rx="2" fill="#c9800f"/></g>
      <g fill="${e}">${[0,6,24,54,96,150].map((i,a)=>`<circle cx="${63+i}" cy="136" r="2.2" fill-opacity="${.35+a*.12}"/>`).join("")}</g>
      <path d="M48 136H262" stroke="#2a302e" stroke-opacity=".15" stroke-width="10"/>
      <path d="M40 54l46-34" stroke="#d0452f" stroke-width="1.8" stroke-dasharray="60" stroke-dashoffset="60"><animate attributeName="stroke-dashoffset" values="60;0;0" keyTimes="0;.7;1" dur="3.6s" repeatCount="indefinite"/></path>
      <path d="M40 54h50M40 54V16" stroke="#2a302e" stroke-opacity=".4" stroke-width="1"/>
      <text x="92" y="58" font-family="Times New Roman,serif" font-style="italic" font-size="12" fill="#2a302e">t</text>
      <text x="30" y="20" font-family="Times New Roman,serif" font-style="italic" font-size="12" fill="#2a302e">v</text>
    </svg>`,construct:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none">
      <circle cx="130" cy="110" r="60" stroke="#2f6fd0" stroke-width="1.4" stroke-opacity=".7" stroke-dasharray="380" stroke-dashoffset="380"><animate attributeName="stroke-dashoffset" values="380;0;0" keyTimes="0;.4;1" dur="5s" repeatCount="indefinite"/></circle>
      <circle cx="190" cy="110" r="60" stroke="#2f6fd0" stroke-width="1.4" stroke-opacity=".7" stroke-dasharray="380" stroke-dashoffset="380"><animate attributeName="stroke-dashoffset" values="380;380;0;0" keyTimes="0;.3;.7;1" dur="5s" repeatCount="indefinite"/></circle>
      <path d="M130 110L160 58L190 110z" stroke="${e}" stroke-width="2.2" stroke-linejoin="round" fill="${e}" fill-opacity=".12"/>
      <path d="M130 110H190" stroke="#2a302e" stroke-width="2"/>
      <g fill="#2a302e"><circle cx="130" cy="110" r="3.5"/><circle cx="190" cy="110" r="3.5"/></g><circle cx="160" cy="58" r="4.5" fill="${e}"/>
      <g fill="${e}" font-size="14"><text x="236" y="40">★★★</text></g>
    </svg>`,pythagoras:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none">
      <path d="M130 110h60V65z" stroke="#2a302e" stroke-width="1.8" stroke-linejoin="round" fill="#2a302e" fill-opacity=".08"/>
      <rect x="130" y="110" width="60" height="60" fill="#2f6fd0" fill-opacity=".2" stroke="#2f6fd0" stroke-width="1.3"/>
      <rect x="190" y="65" width="45" height="45" fill="#2f8f4e" fill-opacity=".2" stroke="#2f8f4e" stroke-width="1.3"/>
      <path d="M130 110L190 65L145 5L85 50z" stroke="${e}" stroke-width="1.6" stroke-linejoin="round"/>
      <g><animateTransform attributeName="transform" type="translate" values="0 0;-40 -60;-40 -60;0 0" keyTimes="0;.4;.8;1" dur="5s" repeatCount="indefinite"/>
        <path d="M160 140h30v30z" fill="${e}" fill-opacity=".55" stroke="${e}" stroke-width="1.2"/></g>
      <g font-family="Times New Roman,serif" font-style="italic" font-size="15" fill="#2a302e"><text x="150" y="146">b²</text><text x="203" y="94">a²</text><text x="104" y="60">c²</text></g>
    </svg>`,wonder:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none">
      <path d="M90 150L150 46L210 150z" fill="${e}" fill-opacity=".55"/>
      <path d="M120 98L180 98L150 150z" fill="#fffefb"/>
      <path d="M105 124L135 124L120 150zM165 124L195 124L180 150zM135 72L165 72L150 98z" fill="#fffefb"/>
      <g transform="translate(250 92)"><g><animateTransform attributeName="transform" type="rotate" values="0;360" dur="14s" repeatCount="indefinite"/>
        ${Array.from({length:70},(i,a)=>{const r=3.6*Math.sqrt(a+.5),s=a*2.39996;return`<circle cx="${(r*Math.cos(s)).toFixed(1)}" cy="${(r*Math.sin(s)).toFixed(1)}" r="${(1.2+a/45).toFixed(2)}" fill="#a87a12" fill-opacity="${(.45+a/140).toFixed(2)}"/>`}).join("")}</g></g>
    </svg>`,func:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none">
      <path d="M40 92h250M86 20v140" stroke="#2a302e" stroke-opacity=".3" stroke-width="1"/>
      <circle cx="86" cy="92" r="34" stroke="#2a302e" stroke-width="1.4"/>
      <g><animateTransform attributeName="transform" type="rotate" values="0 86 92;-360 86 92" dur="8s" repeatCount="indefinite"/>
        <path d="M86 92h34" stroke="#2a302e" stroke-width="1.2"/><circle cx="120" cy="92" r="4" fill="${e}"/></g>
      <path d="M120 92c14 0 20-34 34-34s20 34 34 34 20 34 34 34 20-34 34-34" stroke="${e}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M120 58h34" stroke="#d0452f" stroke-width="1" stroke-dasharray="3 4"/>
      <path d="M190 140L290 40" stroke="#2f6fd0" stroke-width="1.4" stroke-opacity=".7"/>
      <g font-family="Times New Roman,serif" font-style="italic" font-size="13" fill="#2a302e"><text x="292" y="104">x</text><text x="92" y="28">y</text></g>
    </svg>`,conic:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none">
      <path d="M60 85h200M160 20v130" stroke="#2a302e" stroke-opacity=".25" stroke-width="1"/>
      <ellipse cx="160" cy="85" rx="92" ry="54" stroke="#2a302e" stroke-width="1.8"/>
      <g stroke="${e}" stroke-width="1.4" stroke-opacity=".75">
        <path d="M88 85L120 37L232 85"><animate attributeName="d" values="M88 85L120 37L232 85;M88 85L200 131L232 85;M88 85L120 37L232 85" dur="6s" repeatCount="indefinite"/></path>
      </g>
      <g fill="${e}"><circle cx="88" cy="85" r="4.5"/><circle cx="232" cy="85" r="4.5"/></g>
      <g stroke="#2f6fd0" stroke-width="1.2" stroke-opacity=".55">
        <path d="M88 85L140 34M88 85L196 34M88 85L250 70M88 85L250 100M88 85L196 136M88 85L140 136"/>
        <path d="M140 34L232 85M196 34L232 85M250 70L232 85M250 100L232 85M196 136L232 85M140 136L232 85"/>
      </g>
      <g font-family="Times New Roman,serif" font-style="italic" font-size="13" fill="#2a302e"><text x="80" y="104">F₁</text><text x="226" y="104">F₂</text></g>
    </svg>`,geo:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none">
      <g stroke="#2a302e" stroke-width="1.6" stroke-linejoin="round">
        <path d="M112 52h100v100h-100z"/>
        <path d="M112 52l38-26h100l-38 26M212 152l38-26V26"/>
      </g>
      <path d="M112 152l38-26h100M150 126V26" stroke="#2a302e" stroke-width="1.3" stroke-dasharray="5 4" stroke-opacity=".6"/>
      <path d="M162 152L231 139L250 76L200 26L131 39L112 102z" fill="${e}" fill-opacity=".22" stroke="${e}" stroke-width="2" stroke-linejoin="round">
        <animate attributeName="fill-opacity" values=".12;.3;.12" dur="4s" repeatCount="indefinite"/>
      </path>
      <g fill="#2f6fd0"><circle cx="162" cy="152" r="4"/><circle cx="250" cy="76" r="4"/><circle cx="131" cy="39" r="4"/></g>
      <g font-family="Times New Roman,serif" font-style="italic" font-size="13" fill="#2a302e"><text x="98" y="160">A</text><text x="216" y="162">B</text><text x="98" y="48">A₁</text><text x="146" y="20">D₁</text></g>
    </svg>`,atp:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <defs>
        <radialGradient id="atpGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#d6e57a" stop-opacity=".9"/>
          <stop offset="1" stop-color="#d6e57a" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="62" cy="122" rx="38" ry="30" fill="url(#atpGlow)">
        <animate attributeName="opacity" values=".25;1;1;.25" keyTimes="0;.3;.7;1" dur="4s" repeatCount="indefinite"/>
      </ellipse>
      <path d="M50 40 V128 a12 12 0 0 0 24 0 V40" stroke="${e}" stroke-width="1.8"/>
      <path d="M52 104 H72 V128 a10 10 0 0 1 -20 0z" fill="#d6e57a" fill-opacity=".75">
        <animate attributeName="fill-opacity" values=".2;.85;.85;.2" keyTimes="0;.3;.7;1" dur="4s" repeatCount="indefinite"/>
      </path>
      <g transform="translate(116 70)">
        <path d="M0 18 l10 -14 h16 l10 14 l-10 14 h-16z" stroke="#7f97c9" stroke-width="2"/>
        <path d="M36 18 h14" stroke="${e}" stroke-width="1.6"/>
        <path d="M50 18 l9 -12 l9 12 l-9 12z" stroke="#d8c9a6" stroke-width="2"/>
        <path d="M68 18 h12" stroke="${e}" stroke-width="1.6"/>
        <circle cx="90" cy="18" r="10" fill="#c98a45" fill-opacity=".85"/>
        <path d="M100 18 h12" stroke="#f0b866" stroke-width="2.2" stroke-dasharray="3 2"/>
        <circle cx="122" cy="18" r="10" fill="#dc9a4c" fill-opacity=".9"/>
        <path d="M132 18 h12" stroke="#f0b866" stroke-width="2.2" stroke-dasharray="3 2"/>
        <circle cx="154" cy="18" r="10" fill="#f0b866">
          <animateTransform attributeName="transform" type="translate" values="0 0;0 0;14 -16;0 0" keyTimes="0;.45;.75;1" dur="4s" repeatCount="indefinite"/>
        </circle>
      </g>
      <g font-family="ui-monospace,Menlo,monospace" font-size="13" fill="${e}">
        <text x="120" y="130">A–P~P~P</text>
      </g>
    </svg>`,dna:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round">
      <g transform="translate(78 85)">
        <path d="M-58 -46 C-30 -46 -30 46 0 46 S30 -46 58 -46" stroke="${e}" stroke-width="2.4"/>
        <path d="M-58 46 C-30 46 -30 -46 0 -46 S30 46 58 46" stroke="#e8a04a" stroke-width="2.4" stroke-opacity=".85"/>
        <g stroke-width="3">
          <path d="M-46 -30 V30" stroke="#e07a5f"/><path d="M-30 -14 V14" stroke="#4fa69a"/><path d="M30 -14 V14" stroke="#6f8fd6"/><path d="M46 -30 V30" stroke="#e9c46a"/>
        </g>
      </g>
      <g transform="translate(232 85)">
        <circle r="54" fill="${e}" fill-opacity=".06" stroke="${e}" stroke-opacity=".35"/>
        <g stroke="${e}" stroke-width="5" stroke-linecap="round" stroke-opacity=".75">
          <path d="M-9 -12 l-6 -8 M-17 -24 l-6 -8 M9 -12 l6 -8 M17 -24 l6 -8 M-9 12 l-6 8 M-17 24 l-6 8 M9 12 l6 8 M17 24 l6 8"/>
        </g>
        <path d="M-12 -46 h24 M-12 46 h24" stroke="${e}" stroke-width="6" stroke-linecap="round"/>
        <circle r="3" fill="${e}"/>
      </g>
    </svg>`,immune:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <g transform="translate(92 88)">
        <circle r="42" fill="#7f95cc" fill-opacity=".22" stroke="#7f95cc" stroke-width="2"/>
        <g stroke="${e}" stroke-width="2.2">
          <path d="M0 -42 v-9 m0 0 l-5 -6 m5 6 l5 -6"/><path d="M36 -21 l8 -5 m0 0 l1 -8 m-1 8 l8 1"/><path d="M36 21 l8 5 m0 0 l8 -1 m-8 1 l1 8"/>
          <path d="M0 42 v9 m0 0 l-5 6 m5 -6 l5 6"/><path d="M-36 21 l-8 5 m0 0 l-1 8 m1 -8 l-8 -1"/><path d="M-36 -21 l-8 -5 m0 0 l-8 1 m8 -1 l-1 -8"/>
        </g>
        <circle r="14" fill="#4a3a63" fill-opacity=".5"/>
      </g>
      <g transform="translate(228 84)">
        <circle r="17" fill="#c76a4c" fill-opacity=".8" stroke="#f0b26a" stroke-width="1.5"/>
        <g stroke="#f0b26a" stroke-width="2">
          <path d="M0 -17 v-6 M12 -12 l4 -4 M17 0 h6 M12 12 l4 4 M0 17 v6 M-12 12 l-4 4 M-17 0 h-6 M-12 -12 l-4 -4"/>
        </g>
        <g stroke="${e}" stroke-width="2.4">
          <path d="M-46 -30 l12 8 m0 0 l4 -10 m-4 10 l10 3"/>
          <path d="M44 -32 l-12 9 m0 0 l-10 -3 m10 3 l-4 10"/>
          <path d="M-44 36 l12 -9 m0 0 l-4 -10 m4 10 l10 -3"/>
          <path d="M46 34 l-12 -8 m0 0 l3 -10 m-3 10 l-10 4">
            <animateTransform attributeName="transform" type="translate" values="0 0;-4 -4;0 0" dur="3s" repeatCount="indefinite"/>
          </path>
        </g>
      </g>
      <path d="M150 140 C180 140 186 112 206 112 S240 140 300 132" stroke="${e}" stroke-width="1.6" stroke-opacity=".7"/>
      <path d="M150 150 C170 150 176 140 190 140 S220 150 240 150" stroke="${e}" stroke-width="1.2" stroke-opacity=".35" stroke-dasharray="3 3"/>
    </svg>`,gene:e=>{const i=(r,s)=>Array.from({length:23},(o,l)=>`${l?"L":"M"}${20+l*5} ${r+Math.sin(l*.55+s)*12}`).join(" "),a=Array.from({length:7},(r,s)=>`<circle cx="${236+s%2*6}" cy="${118-s*13}" r="5.5" fill="${["#e8c46a","#6fc3b2","#e0705a","#6f8fe0"][s%4]}" fill-opacity=".9"><animate attributeName="opacity" values="0;0;1" keyTimes="0;${(s/7).toFixed(2)};1" dur="4s" repeatCount="indefinite"/></circle>`).join("");return`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round">
      <path d="${i(110,0)}" stroke="#e8a04a" stroke-width="2"/>
      <path d="${i(110,Math.PI)}" stroke="#e8a04a" stroke-width="2" stroke-opacity=".6"/>
      <path d="M70 108 C110 70 150 70 190 130 S226 140 244 130" stroke="${e}" stroke-width="2.6" stroke-dasharray="210" stroke-dashoffset="210">
        <animate attributeName="stroke-dashoffset" values="210;0;0" dur="4s" repeatCount="indefinite"/>
      </path>
      <ellipse cx="236" cy="132" rx="22" ry="12" fill="#d9b98a" fill-opacity=".35"/>
      ${a}
    </svg>`},stem:e=>{const i="M160 20 C160 44 160 56 160 64",a=`${i} C150 80 110 86 100 102 C106 118 118 128 122 146`;return`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round">
      <g stroke="${e}" stroke-opacity=".18" stroke-width="10">
        <path d="${i}"/><path d="M160 64 C150 80 110 86 100 102 C92 118 70 126 64 146"/><path d="M100 102 C106 118 118 128 122 146"/>
        <path d="M160 64 V146"/><path d="M160 64 C170 80 210 86 220 102 C214 118 202 128 198 146"/><path d="M220 102 C228 118 250 126 256 146"/>
      </g>
      <g stroke="${e}" stroke-opacity=".8" stroke-width="1.6">
        <path d="${i}"/><path d="M160 64 C150 80 110 86 100 102 C92 118 70 126 64 146"/><path d="M100 102 C106 118 118 128 122 146"/>
        <path d="M160 64 V146"/><path d="M160 64 C170 80 210 86 220 102 C214 118 202 128 198 146"/><path d="M220 102 C228 118 250 126 256 146"/>
      </g>
      ${[[64,"#d9473f"],[122,"#f0eee6"],[160,"#7f9cf5"],[198,"#d3a26a"],[256,"#e6dcc0"]].map(([s,o])=>`<circle cx="${s}" cy="150" r="6" fill="${o}" fill-opacity=".85"/>`).join("")}
      <circle r="6.5" fill="${e}"><animateMotion dur="4.5s" repeatCount="indefinite" path="${a}"/></circle>
    </svg>`},stomach:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="160" cy="160" rx="96" ry="7" fill="${e}" fill-opacity=".1"/>
      <path d="M158 12 C158 30 160 46 162 62" stroke="#b5544a" stroke-width="10"/>
      <path d="M79 118 C66 124 60 140 66 158" stroke="#c98a7a" stroke-width="9"/>
      <path d="M155 60 C160 40 188 30 208 42 C232 56 236 92 226 116 C214 142 184 152 154 148 C128 145 108 134 94 122 L80 124 L78 110 L92 106 C108 116 126 122 142 116 C158 108 166 92 168 68 Z" fill="#e3a090" fill-opacity=".85" stroke="#a8433f" stroke-width="2"/>
      <g stroke="#a8433f" stroke-width="1" opacity=".45">
        <path d="M184 56 C196 80 198 108 186 130"/><path d="M200 52 C214 78 214 112 200 138"/><path d="M170 82 C176 104 170 124 156 136"/>
      </g>
      <path d="M210 60 C200 90 200 112 196 128" stroke="#7a2a2a" stroke-width="5" opacity="0">
        <animate attributeName="d" values="M190 70 C188 96 186 118 182 138;M130 118 C128 126 126 134 124 142;M100 112 C99 118 98 124 96 130" dur="3s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;.35;.35;0" keyTimes="0;.2;.8;1" dur="3s" repeatCount="indefinite"/>
      </path>
      <g fill="${e}" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700">
        <text x="238" y="34">fundus</text><text x="30" y="100">pylorus</text>
      </g>
      <path d="M236 36 L218 44M70 102 L82 112" stroke="${e}" stroke-width="1" opacity=".6"/>
    </svg>`,plant:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <rect x="40" y="96" width="240" height="66" rx="3" fill="#6b5641" fill-opacity=".28" stroke="${e}" stroke-opacity=".35" stroke-width="1.2"/>
      <path d="M40 96H280" stroke="#7b6248" stroke-width="2"/>
      <g stroke="#e9dcbc" stroke-width="1.5">
        <path d="M160 100 C160 120 158 136 160 156" stroke-dasharray="60" stroke-dashoffset="60"><animate attributeName="stroke-dashoffset" values="60;0;0;60" keyTimes="0;.45;.9;1" dur="6s" repeatCount="indefinite"/></path>
        <path d="M160 116 C146 120 132 126 120 136M160 126 C174 130 188 136 198 146M159 140 C150 144 140 150 134 156" stroke-width="1" stroke-dasharray="50" stroke-dashoffset="50"><animate attributeName="stroke-dashoffset" values="50;50;0;0;50" keyTimes="0;.3;.6;.9;1" dur="6s" repeatCount="indefinite"/></path>
      </g>
      <path d="M160 98 C160 80 161 66 160 48" stroke="#6c9548" stroke-width="2.6" stroke-dasharray="52" stroke-dashoffset="52"><animate attributeName="stroke-dashoffset" values="52;0;0;52" keyTimes="0;.4;.9;1" dur="6s" repeatCount="indefinite"/></path>
      <g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.32;.45;.9;1" dur="6s" repeatCount="indefinite"/>
        <path d="M160 74 c-18 -14 -40 -10 -48 2 c14 12 34 12 48 -2z" fill="#7fa564" fill-opacity=".6" stroke="#6c9548" stroke-width="1.3"/>
        <path d="M160 74 c18 -14 40 -10 48 2 c-14 12 -34 12 -48 -2z" fill="#7fa564" fill-opacity=".6" stroke="#6c9548" stroke-width="1.3"/>
      </g>
      <g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.5;.62;.9;1" dur="6s" repeatCount="indefinite"/>
        <path d="M160 50 c-6 -16 -2 -28 6 -32 c6 10 4 24 -6 32z" fill="#8bb25a" fill-opacity=".55" stroke="#6c9548" stroke-width="1.2"/>
        <path d="M160 50 c-16 -6 -26 -2 -30 6 c10 6 22 4 30 -6z" fill="#8bb25a" fill-opacity=".55" stroke="#6c9548" stroke-width="1.2"/>
        <path d="M160 50 c16 -6 26 -2 30 6 c-10 6 -22 4 -30 -6z" fill="#8bb25a" fill-opacity=".55" stroke="#6c9548" stroke-width="1.2"/>
      </g>
      <ellipse cx="160" cy="104" rx="7" ry="4.5" fill="#c9a98a" stroke="#93285f" stroke-opacity=".5"/>
      <g stroke="${e}" stroke-width="1.4" opacity=".7">
        <circle cx="262" cy="34" r="9"/>
        <path d="M262 18v-5M262 55v-5M246 34h-5M283 34h-5M251 23l-3-3M276 48l-3-3M251 45l-3 3M276 20l-3 3"/>
        <animateTransform attributeName="transform" type="rotate" values="0 262 34;360 262 34" dur="18s" repeatCount="indefinite"/>
      </g>
    </svg>`,pea:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M60 150 C70 110 86 80 118 58" stroke="#6c9548" stroke-width="2.4"/>
      <path d="M96 92 c-22 -6 -34 6 -36 20 c16 4 30 -2 36 -20z" fill="#7fa564" fill-opacity=".55" stroke="#6c9548" stroke-width="1.4"/>
      <path d="M110 70 c18 -16 34 -12 40 0 c-14 10 -28 10 -40 0z" fill="#7fa564" fill-opacity=".55" stroke="#6c9548" stroke-width="1.4"/>
      <path d="M118 58 c6 -10 16 -12 20 -6 c4 6 -2 12 -8 10" stroke="#8fb27a" stroke-width="1.4"/>
      <g transform="translate(70 30)">
        <path d="M30 34 c-14 -2 -24 -14 -20 -26 c10 -6 26 0 30 14" fill="#d6aedf" fill-opacity=".85" stroke="#93285f" stroke-opacity=".5" stroke-width="1.2"/>
        <path d="M34 30 c10 4 14 14 8 20 c-8 2 -14 -6 -12 -14" fill="#93285f" fill-opacity=".8"/>
        <animateTransform attributeName="transform" type="translate" values="70 30;72 28;70 30" dur="5s" repeatCount="indefinite"/>
      </g>
      <g transform="translate(170 64)">
        <path d="M0 22 C20 -2 104 -6 128 10 C104 34 22 40 0 22z" fill="#8bb25a" fill-opacity=".35" stroke="${e}" stroke-width="2"/>
        <circle cx="26" cy="20" r="9" fill="#e2c25e" stroke="#b08a3e" stroke-width="1"/>
        <circle cx="48" cy="18" r="9.5" fill="#e2c25e" stroke="#b08a3e" stroke-width="1"/>
        <circle cx="71" cy="17" r="9.5" fill="#93a862" stroke="#5f7a3a" stroke-width="1"/>
        <path d="M94 8 c6 -2 12 2 12 8 c0 6 -8 10 -13 7 c-5 -2 -6 -8 -2 -12" fill="#e2c25e" stroke="#b08a3e" stroke-width="1"/>
        <circle cx="26" cy="20" r="9" fill="none" stroke="${e}" stroke-opacity=".0">
          <animate attributeName="stroke-opacity" values="0;.6;0" dur="3s" repeatCount="indefinite"/>
        </circle>
      </g>
      <g font-family="ui-monospace,Menlo,monospace" font-size="15" fill="${e}">
        <text x="166" y="140">3 : 1</text>
        <text x="236" y="140" fill-opacity=".6">9:3:3:1</text>
      </g>
    </svg>`,micro:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none">
      <defs><clipPath id="mcv"><circle cx="196" cy="85" r="66"/></clipPath></defs>
      <circle cx="196" cy="85" r="70" fill="#0b0c0e" stroke="${e}" stroke-opacity=".5" stroke-width="2"/>
      <circle cx="196" cy="85" r="66" fill="#efe9d8"/>
      <g clip-path="url(#mcv)" stroke="#b07a2c" stroke-opacity=".75" stroke-width="1.6" fill="#e8c98a" fill-opacity=".45">
        <path d="M120 40l40-14 44 6 40-10 40 8v34l-40 6-44-4-40 8-40-6z"/>
        <path d="M120 74l40 6 44-8 40 6 40-6v34l-40 8-44-6-40 6-40-8z"/>
        <path d="M120 110l40 8 44-6 40 8 40-6v40H120z"/>
        <g><animateTransform attributeName="transform" type="translate" values="0 0;-8 3;0 0" dur="7s" repeatCount="indefinite"/>
        <ellipse cx="150" cy="56" rx="7" ry="5" fill="#7a4a14" fill-opacity=".85" stroke="none"/>
        <ellipse cx="226" cy="92" rx="7" ry="5" fill="#7a4a14" fill-opacity=".85" stroke="none"/>
        <ellipse cx="190" cy="128" rx="7" ry="5" fill="#7a4a14" fill-opacity=".85" stroke="none"/></g>
      </g>
      <path d="M126 85h62" stroke="#111" stroke-width="2" stroke-linecap="round"/>
      <path d="M44 140h52M70 140v-18M58 122h24l-4-14H62zM70 108V58M62 58h16l-2-22H64z" stroke="${e}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M80 70c14 4 18 22 12 36" stroke="${e}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="70" cy="116" r="3" fill="${e}"><animate attributeName="opacity" values=".4;1;.4" dur="2.4s" repeatCount="indefinite"/></circle>
    </svg>`,cell:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none">
      <path d="M160 18c58 0 92 30 92 68 0 40-38 66-94 66-54 0-88-28-88-66 0-40 34-68 90-68z" fill="${e}" fill-opacity=".1" stroke="${e}" stroke-width="2"/>
      <circle cx="140" cy="82" r="26" fill="#9d84e6" fill-opacity=".28" stroke="#9d84e6" stroke-width="1.6"/>
      <circle cx="134" cy="76" r="8" fill="#5b2fa6" fill-opacity=".7"/>
      <path d="M170 60c14 8 20 22 18 40M176 54c18 10 26 28 22 50" stroke="#3fb8cc" stroke-width="2.2" stroke-linecap="round" stroke-opacity=".8"/>
      <g><animateTransform attributeName="transform" type="translate" values="0 0;6 -3;0 0" dur="4s" repeatCount="indefinite"/>
        <rect x="200" y="96" width="30" height="13" rx="6.5" fill="#ff8a66" fill-opacity=".85" transform="rotate(-24 215 102)"/>
        <path d="M206 103l4-5 4 6 4-6 4 6" stroke="#fff" stroke-opacity=".7" stroke-width="1.2" fill="none" transform="rotate(-24 215 102)"/></g>
      <g><animateTransform attributeName="transform" type="translate" values="0 0;-5 4;0 0" dur="5s" repeatCount="indefinite"/>
        <rect x="96" y="118" width="26" height="11" rx="5.5" fill="#ff8a66" fill-opacity=".75" transform="rotate(18 109 123)"/></g>
      <path d="M200 64c8-3 16-3 22 2M198 70c10-3 20-2 27 4M199 76c9-2 17 0 23 5" stroke="#f2a83c" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="232" cy="62" r="3.2" fill="#ffd98a"><animate attributeName="cx" values="226;246;226" dur="3s" repeatCount="indefinite"/><animate attributeName="cy" values="66;46;66" dur="3s" repeatCount="indefinite"/></circle>
      <circle cx="104" cy="56" r="5" fill="#e85f9e" fill-opacity=".8"/>
      <circle cx="186" cy="128" r="4" fill="#e85f9e" fill-opacity=".7"/>
      <g fill="#f6e3a6" fill-opacity=".7"><circle cx="118" cy="104" r="1.4"/><circle cx="168" cy="40" r="1.4"/><circle cx="214" cy="126" r="1.4"/><circle cx="96" cy="92" r="1.4"/><circle cx="160" cy="118" r="1.4"/></g>
    </svg>`,mechanism:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round">
      <path d="M70 105 L112 85" stroke="#3a3f46" stroke-width="6"/>
      <path d="M112 85 L150 105" stroke="#e0483c" stroke-width="6"/>
      <path d="M150 105 L176 105" stroke="#c2362b" stroke-width="4" stroke-dasharray="4 5">
        <animate attributeName="stroke-dashoffset" from="0" to="-18" dur="1s" repeatCount="indefinite"/></path>
      <circle cx="70" cy="105" r="12" fill="#3a3f46"/>
      <circle cx="112" cy="85" r="14" fill="#3a3f46"/>
      <circle cx="112" cy="55" r="11" fill="#e0483c"/>
      <circle cx="150" cy="105" r="11" fill="#e0483c"/>
      <circle cx="200" cy="105" r="22" fill="#ffd27a" opacity=".55"><animate attributeName="opacity" values=".25;.7;.25" dur="2s" repeatCount="indefinite"/></circle>
      <circle cx="200" cy="105" r="11" fill="#e0483c"/>
      <circle cx="238" cy="88" r="13" fill="#3a3f46"/>
      <path d="M200 105 L238 88" stroke="#e0483c" stroke-width="6"/>
      <path d="M196 84 C186 50 140 40 120 70" stroke="#c2362b" stroke-width="2.6"/>
      <path d="M120 70 l-1 -10 M120 70 l9 -4" stroke="#c2362b" stroke-width="2.6"/>
      <text x="200" y="140" fill="${e}" font-family="JetBrains Mono,monospace" font-size="12" font-weight="700" text-anchor="middle">¹⁸O</text>
    </svg>`,catalyst:e=>{const i=[];for(let a=0;a<3;a++)for(let r=0;r<11;r++)i.push(`<circle cx="${52+r*22+a%2*11}" cy="${118+a*13}" r="${10-a}" fill="#8c8178" fill-opacity="${.95-a*.25}"/>`);return`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none">
      ${i.join("")}
      <g><animateTransform attributeName="transform" type="translate" values="0 -70;0 0;0 0;0 0" keyTimes="0;.35;.6;1" dur="4s" repeatCount="indefinite"/>
        <circle cx="128" cy="98" r="8" fill="#5a7fd6"><animate attributeName="cx" values="128;128;116;116" keyTimes="0;.45;.6;1" dur="4s" repeatCount="indefinite"/></circle>
        <circle cx="140" cy="98" r="8" fill="#5a7fd6"><animate attributeName="cx" values="140;140;152;152" keyTimes="0;.45;.6;1" dur="4s" repeatCount="indefinite"/></circle>
      </g>
      <circle cx="134" cy="100" r="4" fill="#9fd0ff"><animate attributeName="r" values="0;0;26;0" keyTimes="0;.45;.55;.7" dur="4s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0;.8;0" keyTimes="0;.45;.55;.7" dur="4s" repeatCount="indefinite"/></circle>
      <g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;10 -80" keyTimes="0;.5;1" dur="4s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.5;.9;1" dur="4s" repeatCount="indefinite"/>
        <circle cx="230" cy="96" r="8" fill="#5a7fd6"/><circle cx="222" cy="104" r="5" fill="#eef1f3"/><circle cx="238" cy="104" r="5" fill="#eef1f3"/><circle cx="230" cy="88" r="5" fill="#eef1f3"/>
      </g>
      <circle cx="80" cy="102" r="5" fill="#eef1f3"/><circle cx="190" cy="102" r="5" fill="#eef1f3"/>
      <text x="290" y="34" fill="${e}" font-family="JetBrains Mono,monospace" font-size="12" font-weight="700" text-anchor="end">Fe</text>
    </svg>`},reaction:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none">
      <rect x="40" y="20" width="240" height="130" rx="10" fill="#06100e"/>
      <rect x="40" y="20" width="240" height="130" rx="10" stroke="${e}" stroke-opacity=".6" stroke-width="1.4"/>
      <g>
        <circle r="9" fill="#8a4fd0"><animateMotion dur="2.4s" repeatCount="indefinite" path="M70 60 L150 85 L90 130 Z"/></circle>
        <circle r="6" fill="#a9b3b8"><animateMotion dur="2.4s" repeatCount="indefinite" path="M240 120 L170 85 L230 40 Z"/></circle>
        <circle r="7" fill="#8a4fd0" opacity=".8"><animateMotion dur="3.6s" repeatCount="indefinite" path="M200 40 L120 120 L250 100 Z"/></circle>
        <circle r="5" fill="#a9b3b8" opacity=".8"><animateMotion dur="3.1s" repeatCount="indefinite" path="M100 110 L210 60 L70 45 Z"/></circle>
      </g>
      <circle cx="160" cy="85" r="4" fill="#ffd27a"><animate attributeName="r" values="2;26;2" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0;1" dur="2.4s" repeatCount="indefinite"/></circle>
      <circle cx="160" cy="85" r="14" stroke="#ffd27a" stroke-width="1.5"><animate attributeName="r" values="4;34" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="2.4s" repeatCount="indefinite"/></circle>
    </svg>`,analysis:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none">
      <path d="M28 152 H292" stroke="${e}" stroke-opacity=".35" stroke-width="1.2"/>
      <rect x="66" y="12" width="56" height="128" fill="${e}" fill-opacity=".07"/>
      <path d="M90 14 V96 L92 104 V112" stroke="${e}" stroke-width="2"/>
      <path d="M98 14 V96 L96 104 V112" stroke="${e}" stroke-width="2"/>
      <g stroke="${e}" stroke-opacity=".6" stroke-width="1">${Array.from({length:8},(i,a)=>`<path d="M98 ${22+a*9} H${a%2?94:92}"/>`).join("")}</g>
      <rect x="91" y="30" width="6" height="66" fill="${e}" fill-opacity=".22"><animate attributeName="y" values="30;60;30" dur="6s" repeatCount="indefinite"/><animate attributeName="height" values="66;36;66" dur="6s" repeatCount="indefinite"/></rect>
      <path d="M84 100 H104" stroke="${e}" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="94" cy="118" r="2.2" fill="${e}"><animate attributeName="cy" values="114;132" dur="1.2s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.2s" repeatCount="indefinite"/></circle>
      <path d="M86 122 V130 L70 150 H118 L102 130 V122" stroke="${e}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M75 144 L113 144 L118 150 H70 Z" fill="#e8508f"><animate attributeName="fill-opacity" values="0;0;.55;.2;0" keyTimes="0;.55;.7;.85;1" dur="6s" repeatCount="indefinite"/></path>
      <g stroke="${e}" stroke-width="1.6">
        <path d="M170 70 V140 a7 7 0 0 0 14 0 V70"/><path d="M200 70 V140 a7 7 0 0 0 14 0 V70"/><path d="M230 70 V140 a7 7 0 0 0 14 0 V70"/><path d="M260 70 V140 a7 7 0 0 0 14 0 V70"/>
      </g>
      <path d="M171 118 V140 a6 6 0 0 0 12 0 V118 Z" fill="#5d9be0" fill-opacity=".55"/>
      <path d="M201 118 V140 a6 6 0 0 0 12 0 V118 Z" fill="#a8522a" fill-opacity=".6"/>
      <path d="M231 118 V140 a6 6 0 0 0 12 0 V118 Z" fill="${e}" fill-opacity=".14"/><path d="M232 136 a5 3 0 0 0 10 0 V140 a5 5 0 0 1 -10 0 Z" fill="#f2f2ee" fill-opacity=".8"/>
      <path d="M261 118 V140 a6 6 0 0 0 12 0 V118 Z" fill="#c42a3a" fill-opacity=".55"/>
      <path d="M160 152 H284" stroke="${e}" stroke-opacity=".5" stroke-width="3"/>
    </svg>`,gas:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none">
      <path d="M28 150 H292" stroke="${e}" stroke-opacity=".35" stroke-width="1.2"/>
      <path d="M66 70 V96 L42 146 H110 L86 96 V70" stroke="${e}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M48 134 L104 134 L110 146 H42 Z" fill="${e}" fill-opacity=".18"/>
      <rect x="62" y="62" width="28" height="12" rx="2" fill="#a0643c"/>
      <path d="M82 66 V44 H222 V130 H238" stroke="${e}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="180" y="96" width="104" height="54" rx="2" stroke="${e}" stroke-opacity=".7" stroke-width="1.6"/>
      <rect x="182" y="104" width="100" height="44" fill="${e}" fill-opacity=".14"/>
      <path d="M226 74 H254 V128 H226 Z" stroke="${e}" stroke-width="1.8"/>
      <rect x="227" y="74" width="26" height="20" fill="${e}" fill-opacity=".08"><animate attributeName="height" values="2;48;48;2" keyTimes="0;.8;.95;1" dur="5s" repeatCount="indefinite"/></rect>
      <g fill="${e}">
        <circle cx="240" cy="126" r="2.4"><animate attributeName="cy" values="126;80" dur="1.1s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.1s" repeatCount="indefinite"/></circle>
        <circle cx="238" cy="126" r="1.8"><animate attributeName="cy" values="126;82" dur="1.1s" begin=".37s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.1s" begin=".37s" repeatCount="indefinite"/></circle>
        <circle cx="242" cy="126" r="2"><animate attributeName="cy" values="126;84" dur="1.1s" begin=".74s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.1s" begin=".74s" repeatCount="indefinite"/></circle>
        <circle cx="70" cy="132" r="1.8"><animate attributeName="cy" values="134;100" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.6s" repeatCount="indefinite"/></circle>
        <circle cx="82" cy="132" r="1.4"><animate attributeName="cy" values="134;102" dur="1.6s" begin=".8s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.6s" begin=".8s" repeatCount="indefinite"/></circle>
      </g>
    </svg>`,periodic:e=>{const i=[[1,7],[2,6],...Array.from({length:10},(r,s)=>[s+3,4]),[13,6],[14,6],[15,6],[16,6],[17,6],[18,7]];let a="";for(const[r,s]of i)for(let o=0;o<s;o++){const l=7-o;if(r===18&&l===1)continue;const n=r===1||r===18?1:r<=2?2:r<=12?4:2;if(l<n)continue;const c=3+(r-1)/17*9+(7-l)*1.2,d=34+(r-1)*14.2,f=30+(l-1)*15,p=((r+l)*.09).toFixed(2);a+=`<rect x="${d}" y="${f+12-c}" width="11" height="${c.toFixed(1)}" rx="1.5" fill="${e}" fill-opacity="${(.35+(r-1)/17*.5).toFixed(2)}"><animate attributeName="opacity" values=".35;1;.35" dur="3s" begin="${p}s" repeatCount="indefinite"/></rect>`}return`<svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none">${a}</svg>`},orbital:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none">
      <path d="M40 85 H280 M160 20 V150" stroke="${e}" stroke-opacity=".25" stroke-width="1.2"/>
      <g>
        <animateTransform attributeName="transform" type="rotate" values="0 160 85;360 160 85" dur="20s" repeatCount="indefinite"/>
        <path d="M160 85 C130 60 120 26 160 24 C200 26 190 60 160 85 Z" fill="#3d64d8" fill-opacity=".35" stroke="#3d64d8" stroke-width="1.6"/>
        <path d="M160 85 C130 110 120 144 160 146 C200 144 190 110 160 85 Z" fill="#e0483c" fill-opacity=".3" stroke="#e0483c" stroke-width="1.6"/>
        <path d="M160 85 C185 55 219 45 221 85 C219 125 185 115 160 85 Z" fill="#e0483c" fill-opacity=".22" stroke="#e0483c" stroke-opacity=".8" stroke-width="1.4"/>
        <path d="M160 85 C135 55 101 45 99 85 C101 125 135 115 160 85 Z" fill="#3d64d8" fill-opacity=".22" stroke="#3d64d8" stroke-opacity=".8" stroke-width="1.4"/>
      </g>
      <circle cx="160" cy="85" r="4" fill="${e}"/>
      <g fill="${e}" fill-opacity=".5">
        <circle cx="118" cy="52" r="1.6"><animate attributeName="opacity" values="0;1;0" dur="2.2s" repeatCount="indefinite"/></circle>
        <circle cx="206" cy="122" r="1.6"><animate attributeName="opacity" values="0;1;0" dur="1.7s" begin=".6s" repeatCount="indefinite"/></circle>
        <circle cx="214" cy="46" r="1.6"><animate attributeName="opacity" values="0;1;0" dur="2.6s" begin="1s" repeatCount="indefinite"/></circle>
        <circle cx="104" cy="124" r="1.6"><animate attributeName="opacity" values="0;1;0" dur="1.9s" begin=".3s" repeatCount="indefinite"/></circle>
      </g>
    </svg>`,vsepr:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round">
      <g>
        <animateTransform attributeName="transform" type="rotate" values="0 160 88;360 160 88" dur="18s" repeatCount="indefinite"/>
        <path d="M160 88 L160 34 M160 88 L112 116 M160 88 L208 116" stroke="${e}" stroke-width="5" stroke-opacity=".55"/>
        <ellipse cx="160" cy="88" rx="64" ry="20" stroke="${e}" stroke-opacity=".3" stroke-width="1.4" stroke-dasharray="3 5"/>
        <circle cx="160" cy="34" r="12" fill="#f4f2ee" stroke="#c9c3b8" stroke-width="1.4"/>
        <circle cx="112" cy="116" r="12" fill="#f4f2ee" stroke="#c9c3b8" stroke-width="1.4"/>
        <circle cx="208" cy="116" r="12" fill="#f4f2ee" stroke="#c9c3b8" stroke-width="1.4"/>
      </g>
      <path d="M160 88 C140 118 150 150 160 154 C170 150 180 118 160 88 Z" fill="#8b7fd6" fill-opacity=".28" stroke="#8b7fd6" stroke-opacity=".6" stroke-width="1.2">
        <animate attributeName="fill-opacity" values=".18;.38;.18" dur="2.4s" repeatCount="indefinite"/></path>
      <circle cx="160" cy="88" r="17" fill="${e}"/>
      <circle cx="154" cy="82" r="5" fill="#fff" opacity=".35"/>
    </svg>`,water:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 128 H118 C140 128 150 122 170 108 L214 58 L236 74 L262 50 L300 104 V146 H20 Z" fill="${e}" fill-opacity=".08"/>
      <path d="M20 128 H118" stroke="${e}" stroke-width="2"/>
      <path d="M24 136c10-4 20 4 30 0s20 4 30 0 20 4 30 0" stroke="${e}" stroke-opacity=".5" stroke-width="1.4"/>
      <path d="M118 128 C140 128 150 122 170 108 L214 58 L236 74 L262 50 L300 104" stroke="#2a302e" stroke-width="1.8"/>
      <path d="M206 66l8-8 6 6M254 58l8-8 7 9" stroke="#2a302e" stroke-opacity=".35" stroke-width="1.4"/>
      <path d="M20 146 H300" stroke="#2a302e" stroke-opacity=".2" stroke-width="6"/>
      <path d="M140 144 C180 140 220 132 250 122" stroke="${e}" stroke-opacity=".45" stroke-width="1.4" stroke-dasharray="3 4">
        <animate attributeName="stroke-dashoffset" from="0" to="14" dur="1.6s" repeatCount="indefinite"/></path>
      <g fill="#dfe8ef" stroke="#9fb4c4" stroke-width="1.2"><path d="M168 46a10 10 0 0 1 18-6 12 12 0 0 1 22 4 8 8 0 0 1 2 16h-40a8 8 0 0 1-2-14z">
        <animateTransform attributeName="transform" type="translate" values="-6 0;6 0;-6 0" dur="6s" repeatCount="indefinite"/></path></g>
      ${[0,1,2,3].map(i=>`<path d="M${178+i*9} 64 l-3 9" stroke="${e}" stroke-width="1.6"><animate attributeName="opacity" values="0;1;0" dur="1.1s" begin="${i*.25}s" repeatCount="indefinite"/></path>`).join("")}
      <path d="M54 120 C52 92 60 64 74 48" stroke="#e8892a" stroke-width="2.2" stroke-dasharray="120" stroke-dashoffset="120">
        <animate attributeName="stroke-dashoffset" values="120;0;0;120" keyTimes="0;.4;.8;1" dur="5s" repeatCount="indefinite"/></path>
      <path d="M86 36 C112 28 136 30 160 38" stroke="#e8892a" stroke-width="2.2" stroke-dasharray="80" stroke-dashoffset="80">
        <animate attributeName="stroke-dashoffset" values="80;80;0;0;80" keyTimes="0;.25;.6;.85;1" dur="5s" repeatCount="indefinite"/></path>
      <path d="M200 100 C180 112 160 120 128 126" stroke="#e8892a" stroke-width="2.2" stroke-dasharray="90" stroke-dashoffset="90">
        <animate attributeName="stroke-dashoffset" values="90;90;0;0;90" keyTimes="0;.5;.85;.95;1" dur="5s" repeatCount="indefinite"/></path>
      ${[0,1,2].map(i=>`<circle cx="${44+i*12}" cy="118" r="2" fill="${e}"><animate attributeName="cy" values="122;80" dur="2.4s" begin="${i*.6}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.9;0" dur="2.4s" begin="${i*.6}s" repeatCount="indefinite"/></circle>`).join("")}
    </svg>`,drift:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linejoin="round">
      <path d="M20 118 H300" stroke="${e}" stroke-opacity=".3" stroke-width="1.4" stroke-dasharray="4 5"/>
      <g><animateTransform attributeName="transform" type="translate" values="18 0;0 0;18 0" dur="6s" repeatCount="indefinite"/>
        <path d="M60 60 C80 44 116 42 138 54 L146 78 C140 100 134 118 118 130 C98 126 72 108 62 90 Z" fill="${e}" fill-opacity=".16" stroke="${e}" stroke-width="2"/></g>
      <g><animateTransform attributeName="transform" type="translate" values="-18 0;0 0;-18 0" dur="6s" repeatCount="indefinite"/>
        <path d="M176 50 C204 40 240 46 258 64 C264 86 252 108 232 124 C214 126 196 118 186 104 L178 78 Z" fill="#c9800f" fill-opacity=".14" stroke="#c9800f" stroke-width="2"/></g>
      <path d="M160 34 V146" stroke="#0f9e63" stroke-width="2" stroke-dasharray="3 5">
        <animate attributeName="stroke-dashoffset" from="0" to="-16" dur="1s" repeatCount="indefinite"/></path>
      <path d="M126 92 l-12 0 M194 92 l12 0" stroke="#0f9e63" stroke-width="2" stroke-linecap="round"/>
    </svg>`,earth:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none">
      <ellipse cx="160" cy="88" rx="120" ry="44" stroke="${e}" stroke-opacity=".35" stroke-width="1.5"/>
      <circle cx="160" cy="88" r="17" fill="#e9a93a"/>
      <circle cx="160" cy="88" r="28" fill="#e9a93a" opacity=".15"/>
      <g>
        <animateMotion dur="12s" repeatCount="indefinite" path="M280 88 A120 44 0 1 1 40 88 A120 44 0 1 1 280 88"/>
        <circle r="11" fill="#dbe9f3" stroke="${e}" stroke-width="1.5"/>
        <path d="M-5 -16 L5 16" stroke="#12202f" stroke-width="1.4"/>
      </g>
    </svg>`,atmos:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round">
      <path d="M40 140 H280" stroke="${e}" stroke-opacity=".35" stroke-width="1.6"/>
      <ellipse cx="160" cy="85" rx="95" ry="45" stroke="${e}" stroke-opacity=".25" stroke-width="1.4"/>
      <ellipse cx="160" cy="85" rx="95" ry="45" stroke="${e}" stroke-width="2.2" stroke-dasharray="10 16">
        <animate attributeName="stroke-dashoffset" from="0" to="-52" dur="1.6s" repeatCount="indefinite"/></ellipse>
      <path d="M78 110 v-50" stroke="#c9800f" stroke-width="2.4" stroke-dasharray="4 6">
        <animate attributeName="stroke-dashoffset" from="0" to="-20" dur="1s" repeatCount="indefinite"/></path>
      <path d="M242 60 v50" stroke="#0092c7" stroke-width="2.4" stroke-dasharray="4 6">
        <animate attributeName="stroke-dashoffset" from="0" to="-20" dur="1s" repeatCount="indefinite"/></path>
      <circle cx="78" cy="148" r="6" fill="#c9800f" opacity=".8"/>
      <circle cx="242" cy="148" r="6" fill="#0092c7" opacity=".8"/>
      <text x="78" y="36" fill="#d1372c" font-family="JetBrains Mono,monospace" font-size="12" font-weight="700" text-anchor="middle">H</text>
      <text x="242" y="36" fill="#0092c7" font-family="JetBrains Mono,monospace" font-size="12" font-weight="700" text-anchor="middle">L</text>
    </svg>`,contour:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <g stroke="${e}">
        <path d="M40 132 C70 70 110 38 150 44 C190 50 205 80 238 70 C262 62 282 96 280 132 Z" stroke-opacity=".25" stroke-width="1.6"/>
        <path d="M66 124 C88 80 118 56 148 60 C176 64 190 90 222 84 C246 80 262 104 258 124 Z" stroke-opacity=".4" stroke-width="1.6"/>
        <path d="M92 116 C108 88 128 72 148 76 C168 80 176 98 204 96 C226 94 238 108 234 116 Z" stroke-opacity=".6" stroke-width="1.8"/>
        <path d="M118 108 C128 94 140 88 150 90 C162 92 164 104 150 108 Z" stroke-width="2.2"/>
        <path d="M188 106 C194 100 206 98 214 104 C210 110 196 112 188 106 Z" stroke-width="2"/>
      </g>
      <path d="M20 150 H300" stroke="${e}" stroke-opacity=".3" stroke-width="1.4" stroke-dasharray="4 5"/>
      <path d="M20 90 H300" stroke="#0092c7" stroke-width="1.6" stroke-opacity=".7">
        <animate attributeName="d" values="M20 130 H300;M20 60 H300;M20 130 H300" dur="5s" repeatCount="indefinite"/></path>
      <path d="M142 90 l6 -7 6 7" fill="#c9800f" stroke="none"/>
    </svg>`,circuit:e=>`
    <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M70 50 H250 V125 H70 Z" stroke="${e}" stroke-opacity=".35" stroke-width="2"/>
      <path d="M70 50 H250 V125 H70 Z" stroke="${e}" stroke-width="2.4" stroke-dasharray="6 14">
        <animate attributeName="stroke-dashoffset" from="40" to="0" dur="1.2s" repeatCount="indefinite"/></path>
      <rect x="54" y="72" width="32" height="30" fill="#ffffff" stroke="#c9800f" stroke-width="2"/>
      <path d="M64 80 v14 M76 84 v6" stroke="#c9800f" stroke-width="2.4"/>
      <circle cx="160" cy="50" r="14" fill="#ffffff" stroke="#d9a020" stroke-width="2"/>
      <path d="M151 41 l18 18 M169 41 l-18 18" stroke="#d9a020" stroke-width="1.8"/>
      <circle cx="160" cy="50" r="24" fill="#ffd27a" opacity=".16"><animate attributeName="opacity" values=".08;.28;.08" dur="2s" repeatCount="indefinite"/></circle>
      <rect x="226" y="76" width="48" height="22" fill="#ffffff" stroke="${e}" stroke-width="2"/>
      <circle cx="160" cy="125" r="13" fill="#ffffff" stroke="#0f9e63" stroke-width="2"/>
      <text x="160" y="130" fill="#0f9e63" font-family="JetBrains Mono,monospace" font-size="13" font-weight="700" text-anchor="middle" stroke="none">A</text>
    </svg>`};export{H as P,$ as S,R as T,V as s};

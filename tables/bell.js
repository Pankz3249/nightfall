globalThis.NightBell=(()=>{

'use strict';
const D={"intro": "闻照死在反锁的司钟楼里。铜锥从背后穿心，盛放钟心的匣子空了。他掌中有六封讣告，写着六名旧日学徒的名字，落款竟是明天。你们是其中应召回来的人。离明日子时，还剩六个时辰。", "case": "悬京悬在云海上已有千年。每十二年，大钟征收下城六册人家的记忆。禁门一关自动落闩，卷宗里的六名嫌疑人都能接触全部机关与名簿。失窃的钟心能赦免其中一册。匣内机关同时录下了取物者的痕迹、解锁禁门的手段和选中的名簿。行凶、开匣、选册的是同一人，独自作案。", "heroes": [["裴烬", "断索卫", "210", "我在铁壁关守过三千个夜。城从来没有这样轻过。", "十二年前你奉命砍断一座吊桥。最后一个没能过桥的人，是教你系绳的哥哥。", "哥哥那头先落了刀。他叫你活下去，把绳结教给每个孩子。你敢教谁？", "至少四幕决战获胜", "你收下十二个小徒弟。他们都知道，绳子另端有人。", "你在断桥边留下一卷绳。第二天它被人编成了秋千。"], ["温蘅", "验骨师", "012", "死人也会说谎，尤其是给自己开死亡文书的人。", "你替闻照验过一次尸。那是十二年前，天亮他却提着两碗面，来敲你的窗。", "那天他忘了女儿的名字。你替他记了十二年。现在请把这个名字托付给另一个人。", "终局民心至少二十七", "你的病历里添了一栏，病人最怕忘记的事。", "你开了间卖两碗面的铺子。一个人来也能坐一桌。"], ["鲁七", "机关徒", "120", "别碰那只匣子，尤其别碰我发明的那个钮。", "你少年时给钟装过暗门。师父说那叫慈悲。三天前你偷偷将它焊死。", "焊缝从里面被小指头敲出六个印。里面有人等你。你愿为谁再开一扇门？", "终局机枢至少二十七", "你把天下第一把万能钥匙熔成六枚普通门环。", "你造的下一件东西是一把椅子。终于能坐下来想想。"], ["岑雪", "听星人", "021", "把灯熄了吧。我能听见多出的那一颗星。", "你能听见别人说过的最后一句话。可从今晚起，所有人说的都是同一句。", "那句话是「到了，叫醒我」。请猜猜说话的人要去哪里，再讲给大家听。", "九条案证全部揭开", "星盘第一次指向了地面。你循着那颗星走进人群。", "一颗不知名的星在掌上停了片刻，说，辛苦了。"], ["燕回", "逐风使", "201", "过了今晚，我替你们把信送去地上。包邮。", "六封讣告是你送来的。封蜡是你自己的手印，可你不记得是什么时候按的。", "每封信里都夹着一粒种子。你知道是来自故乡的梨。想把第一颗种给谁？", "终局裂痕不超过三", "你把最后一封信送到一棵树下。梨花从信封里钻出来。", "你背着空邮袋上路，沿路替没有地址的人捎口信。"], ["顾白", "修史官", "102", "诸位若肯留个真名，我就少编六个忠臣烈士。", "史书上曾有第七个学徒。是你把名字刮掉的。每到夜里，纸上就长出一缕头发。", "第七人是闻照的女儿阿禾。她自愿被抹去，好让大钟找不到她。你会补写她吗？", "终审三问全部答对", "你给正史装了空白的末页，末页旁系了一支笔。", "你写下六种版本，交给六个最爱挑错的人。"]], "axes": ["谁杀了闻照", "如何开启禁门", "想救哪一册人"], "labels": ["人证", "术证", "愿证"], "traits": [[["衣香", "松脂", "梅香"], ["足迹", "软履", "铁跟"], ["私印", "方印", "圆印"]], [["传力", "用水", "用火"], ["走线", "走高梁", "走地沟"], ["锁芯", "银屑", "铜屑"]], [["册籍", "东岸", "西岸"], ["生计", "靠水", "靠山"], ["封绳", "青绳", "赤绳"]]], "bits": [["001", "110", "011", "100", "101", "010"], ["101", "010", "110", "001", "011", "100"], ["010", "101", "001", "110", "100", "011"]], "clues": [[["匣缝粘了衣角。火上一烘，松脂冒出青烟。", "细嗅匣口的织线，寒梅的甜味压过了血气。"], ["匣前石灰留着完整布纹。来人穿了软履。", "靠匣的一双鞋印深陷木板，鞋跟钉着铁片。"], ["匣底的朱泥留有直角。这是方印的一角。", "印边在朱泥上走成一弯圆月。私印是圆的。"]], [["传动槽长出新鲜水锈。有人临时引过活水。", "传动槽发黑起泡，油烟还在。机关借了火。"], ["梁上积灰刚被抹去一线。牵引索从高处进。", "地沟盖下卡着断丝。索紧贴着地面走。"], ["磁针拨开碎屑，验银液变黑。锁里留下银屑。", "刮下来的金属薄片已起绿锈。这是铜屑。"]], [["赦免槽吐出半张东岸的渡票。西岸票不打孔。", "票角印着向西的渔雁。赦免名额去了西岸。"], ["户册书脊画有三道水波。整册人靠水讨生活。", "书脊刻着叠峰。这是山里营生的户册。"], ["残绳泡进药水，褪出一碗靛青。", "赦免槽吹出一根短丝。像胭脂一样红。"]]], "dossiers": [[["摄政王·虞昭", "我只问过他一件事。凭什么上城的孩子都能记得爹娘？", "虞昭摘下金冠。一声闷响，和那晚铜锥落地的声音一样。「我下过太多道死令。这一次，我亲自动了手。」", "松脂 · 软履 · 圆印"], ["无相禅师", "贫僧给钟楼送过饭。两双筷子，一双没人动。", "无相从袖口摸出一双筷子。「我原想和他吃完这顿饭。可他认得我拿筷子的手，认不得我的脸了。」", "梅香 · 铁跟 · 方印"], ["伶人·白翎", "你听过万人同时忘词么？我听过。", "白翎把面具翻过来，里面密密麻麻写满名字。「他答应我唱完再征忆。可我才唱出第一句，钟就动了。」", "松脂 · 铁跟 · 圆印"], ["水师提督·秦澜", "我能带一城人离港，带不走他们的昨天。", "秦澜解下佩刀，连鞘交出。「我给过他一刻。他在画第六个圈时，我知道不能再等。」", "梅香 · 软履 · 方印"], ["国相·谢衡", "名簿落的是我的印。你若要恨，排在我后头。", "谢衡抚平官袍。「他递给我笔，要我再签一次。诸位，我把铜锥握得像支笔。我只会签字。」", "梅香 · 软履 · 圆印"], ["灯市主·桑九", "欠债还钱。可闻照欠我的，他拿什么还？", "桑九将一张空白借据撕了又撕。「他说来世再还。可下辈子他又不认识我了。于是我从背后刺了下去。」", "松脂 · 铁跟 · 方印"]], [["焰鸢", "戏班的飞鸢能把引火线送上梁。", "我放飞焰鸢，让火舌吃断梁上铜簧。", "用火 · 走高梁 · 铜屑"], ["潜龙", "御沟的水轮能带动一根细银针。", "我开了暗渠，用水轮在地下提起银闩。", "用水 · 走地沟 · 银屑"], ["地雷鼓", "军鼓埋在石板下，点火才会震。", "我引燃鼓腹里的火药，震开地沟中的银锁。", "用火 · 走地沟 · 银屑"], ["雨雀", "檐下会饮雨的铜鸟，一重便低头。", "我往雨雀腹中灌水，借它低头扯出梁间铜栓。", "用水 · 走高梁 · 铜屑"], ["暗潮", "井里的铜鱼涨潮时会沉到沟底。", "我引潮入井，让铜鱼沉下去，衔走门销。", "用水 · 走地沟 · 铜屑"], ["天灯", "灯笼烧热了，连半尺银丝也能提。", "我在檐下放天灯，升起的热气收紧银丝，勾开了锁。", "用火 · 走高梁 · 银屑"]], [["凿碑人", "东山石场刻字的六家。", "他们替陌生人刻了一辈子名字。我想让他们认得自家的墓碑。", "东岸 · 靠山 · 青绳"], ["渡船客", "西河撑篙的六家老少。", "每次发大水，他们都把最后一班船留给别人。这一次该轮到他们上船。", "西岸 · 靠水 · 赤绳"], ["采珠户", "东湾下水采珠的六户。", "孩子潜到水底，靠母亲敲船帮的节拍回来。忘了那节拍，他们就回不来。", "东岸 · 靠水 · 赤绳"], ["守松人", "西岭守林的六家人。", "他们种了整整十二年，明天第一片松林就能挡住风沙。总得有人记得为什么种树。", "西岸 · 靠山 · 青绳"], ["织网娘", "西滩结渔网的六户。", "网结里编着全城失踪孩子的小名。他们若忘了，那些孩子就真丢了。", "西岸 · 靠水 · 青绳"], ["养蜂户", "东岭逐花而居的六家。", "他们知道最后一处野花在哪儿。没有那些花，连明年的春天也得靠画。", "东岸 · 靠山 · 赤绳"]]], "places": ["观星台", "云津渡", "药王谷", "铁壁关", "司钟楼", "百戏台", "铸天炉", "灯市", "无名陵"], "areas": [0, 1, 2, 2, 0, 1, 1, 2, 0], "items": [["赤穗刀", "武检定 +1", "刃上的红绳曾系着一只纸燕。"], ["百草葫", "心检定 +1", "晃一晃，能听见家里煎药的水声。"], ["寻龙盘", "巧检定 +1", "朝着最后一个说谎的人微微发烫。"], ["鹤羽令", "人证地点探索 +2", "风会替你传唤证人。"], ["裂声钟", "决战检定 +1", "轻轻敲它，敌人会听见第二遍。"], ["白凤面", "愿证地点探索 +2", "戴上它，你能做别人的梦。"], ["天工轮", "术证地点探索 +2", "缺的那一齿，是匠人留给徒弟的。"], ["长明灯", "补灯时额外 +1", "里面装着天亮前的最后一刻。"], ["同心玦", "裂痕至少 6 时，检定 +2", "把两半合上，旧伤就轻一些。"]], "omens": [["铁雨", "武 +1，巧 −1", "碎铁从云上落下，伞骨尽折。"], ["逆潮", "巧 +1，心 −1", "河流上山，鱼在檐上游。"], ["归魂", "心 +1，武 −1", "梦里的人，今晨推门而入。"], ["宵禁", "人证地探索 −1，愿证地 +1", "不许上街。许愿灯放了一夜。"], ["龙醒", "术证地探索 +1，人证地 −1", "地底传来长长的呵欠。"], ["焚书", "愿证地探索 −1，术证地 +1", "河上整晚飘着发光的字。"], ["血月", "探索 +1，决战 −1", "月亮肿得像一只熟透的柿子。"], ["大雾", "探索 −1，决战 +1", "钟声越来越近，敌人也是。"], ["长夜", "本幕补灯改为 +3", "几万只萤火虫落在屋瓦上。"]], "boons": [["初见", "无需解锁", "正常开局，灯 4。"], ["守灯", "任一局结算", "灯 6 开局，民心 +2。"], ["掌炉", "曾赢至少四场决战", "自选一件起始宝物。"], ["知微", "曾在终审全对", "开始就揭开三轴首条证据。"]], "events": [["迟到的星", "星官说有颗星迟到十二年。守在台下的老太太拍拍板凳，给它挪了个座。", ["陪她等到天亮", 2, 5, 0], ["校正迟走的星轨", 1, 6, 1]], ["悬命线", "一个孩子拴着天灯飞上半空。线那头拖着一根拔出地面的界桩。", ["跃出栏杆救人", 0, 5, 1], ["借风重立界桩", 1, 6, 0]], ["月食宴", "席上只有空碗。百官正望着盘中月，争抢最后一点光。", ["请门外饥民入席", 2, 6, 0], ["扛走聚光铜盘", 0, 5, 1]], ["额上星图", "失忆的老兵剃光了头。头皮上密密的针点，像一幅布防图。", ["拓印旧阵", 1, 6, 1], ["问他为何入伍", 2, 5, 0]], ["观天井", "几百枚铜钱停在井口上方。井底有人喊，谁来搭把手？", ["倒悬下井", 0, 5, 0], ["问出落井人姓名", 2, 6, 1]], ["落星犬", "铁狗衔回一块天外陨石。它每走一步，就有一只蹄子融进地砖。", ["卸下滚烫颌骨", 1, 5, 1], ["连砖一起搬走", 0, 6, 0]], ["满舱花轿", "靠岸的驳船挤满花轿。掀开红帘，每一顶里都是同一个新娘的嫁衣。", ["找回被卖的新娘", 2, 5, 1], ["拆出船舱暗格", 1, 6, 0]], ["云鲸搁浅", "云鲸腹下压着一座小屋。屋主爬上房梁，还在给鲸挠痒。", ["合力推鲸", 0, 5, 0], ["唱引潮号子", 2, 6, 1]], ["空行囊", "脚夫背着空包，肩头却在流血。他说，包里是家乡一整座山。", ["分担他的一段路", 2, 6, 1], ["翻出囊底铅石", 1, 5, 0]], ["水上飞贼", "贼从两船之间纵身跃下，水里冒出一串正往上游的脚印。", ["撒粉辨风向", 1, 6, 0], ["踏浮木截人", 0, 5, 1]], ["不肯起锚", "起锚机越转越沉。锚钩上挂着下城屋顶，瓦上蹲着一家人。", ["扳停绞盘", 0, 5, 1], ["换上救生吊篮", 1, 6, 0]], ["最后一票", "离港号响。双生兄弟只有一张船票，两人都把名字写成了对方。", ["说动船主让铺", 2, 5, 0], ["划艇护送", 0, 6, 1]], ["不老泉", "来求药的人越来越年轻。一个白发小孩追着你问儿子在哪。", ["配出解药", 1, 5, 0], ["陪他认亲", 2, 6, 1]], ["杏林火", "十年才能结果的药树着了火。树下的人正举着碗，接掉下来的熟果。", ["劈开隔火带", 0, 5, 1], ["抢收药种", 1, 6, 0]], ["骨笛", "白鹭吞了药师的哨子。每当它打嗝，满谷药蛇便立起身子。", ["与鸟和鸣", 2, 6, 0], ["冲过蛇群", 0, 5, 1]], ["药钱", "病人说他只剩一刻寿命，想卖掉一半，换一碗给妻子的热粥。", ["替他赊一碗", 2, 6, 1], ["识破换寿骗局", 1, 5, 0]], ["无根桃", "桃树在云里开花。系住花园的丝线眼见要断，守园人还没下来。", ["拉回浮园", 0, 5, 0], ["织张接花网", 1, 6, 1]], ["夜行医", "蒙面人挨家挨户往井里撒药。药袋印着十二年前封城的死字。", ["尝出真正配方", 1, 5, 1], ["请旧医作证", 2, 6, 0]], ["倒旗", "军旗无风倒卷。城门外，百十名穿旧甲的逃兵齐刷刷跪下。", ["许他们卸甲", 2, 5, 1], ["升旗稳住守军", 0, 6, 0]], ["青石谣", "擂木在撞一扇早已封死的石门。每撞一下，门里就有童声接唱。", ["找出共鸣点", 1, 5, 0], ["推翻擂木", 0, 6, 1]], ["纸甲营", "兵部发下纸甲。小兵拆开一件，发现纸上写的是自家的地契。", ["替百户讨债", 2, 6, 1], ["改作防火纸盾", 1, 5, 0]], ["风口", "最高的烽台灭了。守关的哑女叼着火折，正沿结冰的外墙往上爬。", ["背她登台", 0, 6, 0], ["架一道镜烽", 1, 5, 1]], ["回头箭", "箭雨去而复返。城墙的两面站着同一支部队，互指对方是叛军。", ["举盾止射", 0, 5, 1], ["当众对口令", 2, 6, 0]], ["免死金牌", "守将把牌塞进你手里，求你替他把排队处刑的十人挑出一个。", ["拖到换防", 2, 5, 0], ["拆开十副刑枷", 1, 6, 1]], ["钟下童子", "铜像眼角渗水。剥开泥胎，里面竟有个睡了很久的活人。", ["剥泥护住气脉", 1, 5, 0], ["敲开铜身", 0, 6, 1]], ["倒走阶", "台阶把人一步步送回楼底。卖茶的说，得想着不愿回去的地方。", ["讲一段往事", 2, 5, 1], ["卡住楼梯齿", 1, 6, 0]], ["抄钟人", "书生每天抄一遍钟上的铭文。今天抄到一半，纸上多出他的遗言。", ["劝他续写明日", 2, 6, 0], ["扯下凶铃", 0, 5, 1]], ["一寸天光", "穹顶只剩一道缝。楼底的囚徒传来一面镜子，要借一寸阳光。", ["逐层转光", 1, 6, 1], ["推开穹顶", 0, 5, 0]], ["无声鼓", "聋鼓师拦住满街车马。他听不见，可鼓皮正在一下下跳。", ["疏散人群", 2, 5, 0], ["探明震源", 1, 6, 1]], ["钟兽出笼", "两头青铜小兽跳下檐角，一只衔走铜笔，另一只沿血迹倒着跑。", ["拦住小兽", 0, 5, 1], ["模仿主人召唤", 2, 6, 0]], ["万人空巷", "台上一把空椅。台下叫好声连成一片。你听见椅子上的人说，救命。", ["砸开机关椅", 0, 5, 1], ["带头喝倒彩", 2, 6, 0]], ["偷脸戏", "观众散场，演员的脸却留在台下。一名孩子认出了十年前的母亲。", ["洗去易容粉", 1, 5, 0], ["陪他看完末场", 2, 6, 1]], ["走索人", "两楼间的艺人将平衡杆抛给你。杆子入手，两端各有婴儿啼哭。", ["稳住长杆", 0, 6, 1], ["牵来兜网", 1, 5, 0]], ["霸王卸甲", "戏演到败军投降，扮霸王的老伶人竟拔了真剑，拒绝再输一回。", ["替他改一场戏", 2, 6, 0], ["空手接刃", 0, 5, 1]], ["皮影兵", "幕布烧穿了。几百个纸人提着小刀从火里走出来，追着观众讨饷。", ["剪断牵丝", 1, 5, 1], ["唱收兵调", 2, 6, 0]], ["碎嗓", "名角忽然失声。梁上笼中的画眉，倒把他的求救声学得分毫不差。", ["循声找真身", 2, 5, 0], ["撞开后场", 0, 6, 1]], ["千人铸", "倒模时缺最后一勺铁。炉工解下亡妻留下的发簪，迟迟不肯松手。", ["请众人各捐一钱", 2, 5, 0], ["改薄外模", 1, 6, 1]], ["天河倒灌", "火口冲出滚水。水里全是烧得通红，仍在游动的铁鱼。", ["封死水口", 0, 5, 1], ["引入冷却渠", 1, 6, 0]], ["铜心学徒", "少年把一枚齿轮埋进自己胸甲。现在他停不下来，锤下已没了铁。", ["逆拧发条", 1, 6, 0], ["接下重锤", 0, 5, 1]], ["山鬼买铁", "三丈高的客人在炉前排队，手里捏着一小块银子，想替山补一颗牙。", ["问清山的伤口", 2, 6, 1], ["抡锤替它打牙", 0, 5, 0]], ["无人风箱", "风箱自己在动。每拉一下，城西就有一户人家的灯火熄灭。", ["截断气管", 1, 5, 0], ["拖走风箱", 0, 6, 1]], ["四十九炼", "师父说再淬一次便成神兵。徒弟用手去拦，池水里游的全是人名。", ["折断剑坯", 0, 5, 1], ["说服师父收手", 2, 6, 0]], ["百岁灯", "孩子提着寿灯寻祖母。灯却一路往一只卖糖人的木箱里钻。", ["寻访旧街坊", 2, 5, 1], ["开启夹层", 1, 6, 0]], ["卖梦摊", "一枚钱换个好梦。半条街的人睡在地上，眼泪却一直往外流。", ["调换香料", 1, 5, 0], ["掀开梦帐", 0, 6, 1]], ["假官差", "巡夜人在收影子税。灯光一晃，官差自己的脚下干干净净。", ["当众盘问", 2, 6, 1], ["夺下税箱", 0, 5, 0]], ["飞钱雨", "天上落下整串铜钱。一个失明的姑娘逆着人潮喊，别捡，那是鱼饵！", ["护住姑娘", 0, 6, 0], ["剪断钓线", 1, 5, 1]], ["歇脚铺", "店家收走每位客人的鞋。后院里几百双鞋踩着整齐的步子走向城门。", ["改换路标", 1, 5, 1], ["问出送行暗语", 2, 6, 0]], ["忘归面", "面馆坐满了失忆的人。他们认不出亲人，却记得各自爱吃多少辣。", ["凭口味认家", 2, 5, 0], ["抄下百家食谱", 1, 6, 1]], ["替身碑", "新碑上刻着你的名字。碑后伸出一只手，向你讨一笔安家费。", ["抬碑查人", 0, 5, 0], ["与守陵人谈价", 2, 6, 1]], ["石狮泪", "石狮吐出一粒乳牙。嘴里还有成千上万颗，刻着孩子的生日。", ["辨认乳牙刻痕", 1, 5, 1], ["撑住石颚", 0, 6, 0]], ["白纸河", "纸船载满遗书，堵住了暗河。对岸有个老太太想取回一封。", ["听她背完家书", 2, 6, 0], ["折出引路船", 1, 5, 1]], ["盗墓贼", "两个贼拼命往墓里搬金子。棺中传来敲门声，一下比一下急。", ["移开棺盖", 0, 6, 1], ["问明归还条件", 2, 5, 0]], ["万人衣冠", "空坟上所有衣袖一起指向东边。那里有个孩子，正拖着一口大箱子。", ["接过孩子的活", 2, 5, 0], ["修好引魂车", 1, 6, 1]], ["不眠将", "石将军拔剑拦住去路。他找不到自己的墓，只好守了所有人的门。", ["替他守一班", 0, 5, 1], ["对上残缺碑文", 1, 6, 0]]], "quests": [["飞渡", "01 观星台", "02 云津渡", "05 司钟楼", "护送小星官升空。她说，天上的星星原来是别的城。", "0"], ["归骨", "03 药王谷", "06 百戏台", "09 无名陵", "拼回无名者的脸，戏班把他的名字唱遍了城。", "1"], ["山河令", "04 铁壁关", "07 铸天炉", "08 灯市", "熔了关防大印，给每一户流民打了一枚家门钥匙。", "2"], ["扶摇", "01 观星台", "04 铁壁关", "07 铸天炉", "试飞新翼。第一封来自地面的信只有一个字，来。", "1"], ["逆水", "02 云津渡", "05 司钟楼", "08 灯市", "逆着暗河找到一盏灯，灯上写着诸位的生辰。", "2"], ["百草戏", "03 药王谷", "05 司钟楼", "06 百戏台", "把解药的配方编进童谣。今天起，人人能救人。", "0"], ["月下盟", "01 观星台", "05 司钟楼", "09 无名陵", "月光下六具空棺开满白花。曾有六个人替你们死过。", "2"], ["重铸", "03 药王谷", "05 司钟楼", "07 铸天炉", "钟舌又能说话了。它央你们永远别忘了今天。", "1"], ["开城", "04 铁壁关", "05 司钟楼", "06 百戏台", "一曲开城门。两城百姓扛着梯子，一路搭到你们跟前。", "0"]], "arcs": [["落日之锚", "悬城正往故乡坠落。你们要救住头顶的城，还是脚下的人？", "断索", "守桥人"], ["镜中天子", "镜子里的人要回来过日子。你能证明自己才是原身吗？", "照魂", "渡镜人"], ["万里归舟", "群山浮出灰海。一座载着百代人的孤城，终于收到家书。", "远航", "引航人"]], "chapters": [[["第一根索", "你拔出铜锥，楼外传来比雷更响的一声。西天那根比山还粗的铁索从云里弹了出来。司钟楼忽然向左歪了三寸。墨汁沿地砖流进闻照耳朵，竟流了回来。那是城在翻身。", "城下露出一圈暖黄的灯。十二年前被朝廷宣布毁灭的旧都，就贴在悬京的影子底下。一只小小的风筝扎过云层，上面写着「娘，今天的太阳也借给你」。", "断索上的铁蜈蚣", "斩百足", "挂副索", "召回绳工", "先救谁过河？", "放下民渡", "一位老太太摸着撑船人的脸，叫出他的乳名。失散十二年的兄妹把第一条船让给了陌生人。", "征渡作锚", "三百条船一齐钉入山壁。渡头的妇人把一双小鞋放进船舱，请你们替它等个人。"], ["倒悬的河", "水流倒挂，河床裸露。你们从河底走过，看见一列人铁铸似的立在桥上。那是十二年前最后一批没有撤走的工匠。他们把自己浇在了桥墩里。", "守桥老妪拿小锤敲了一遍石像，走到最后一尊才轻轻说，「当家的，换班了。」轰然一声，第一座桥站了起来。桥的另一头连着旧都的水闸。", "千人桥灵", "扛住桥拱", "扭转闸盘", "唱换班谣", "桥只能倒向一边。", "引水入旧都", "井底涌出第一口清水。下城人在水面铺满灯盏。光照出桥灵眉间的一行小字，准予归乡。", "引水入轮机", "铁轮吞下整条河，悬京停止倾斜。干涸的河滩上，人们排成长队，用碗接住滴落的水。"], ["征忆簿", "钟楼地下有六排玉简。一排排看过去，全是同一个女人学会写自己名字的日子。每十二年一次，她就得重新学一遍。这些日子被压成细得看不见的银丝，替悬京承重。", "你在最后一简摸到闻照的手迹。「我试过石头、铁、兽骨。都不够轻。只有人在心里想起一个人时，能叫整座城升高半寸。」忽然，玉简上的人一齐回过头。", "一城旧梦", "护住书架", "剪断银丝", "答出旧名", "母亲伸手要你还她一天。", "先还生日", "她记起儿子出生那日，大雨打穿了屋顶。她放声大笑，城向下一沉，孩子们跟着笑。", "留下受力图", "你们临摹下整套银丝的走向。她背过身，慢慢把儿子的名字抄到自己手背上。"], ["纸鹤成军", "三万只纸鹤顶着风上来，每一只都折自一张契书。旧都答应交出记忆，换上城替他们挡十二年的天火。最后一只纸鹤飞起来，露出地上青绿的麦田。天火七年前就停了。", "送契书的女孩自称阿禾。她喊闻照爹，喊你们师兄师姐。「那六张讣告是他给大钟的假账。死人可以不交记忆。你们六个，是他偷偷藏下来的证人。」", "食契的巨鸦", "挑开鸟喙", "藏起母契", "唤醒群鹤", "要让谁先得到契书？", "交给下城", "下城的广场摆了三万张矮桌。全城人坐下来，第一次商量如何接住天上的城。", "交给天工院", "工匠发现纸灰能撑一息浮力。三万张旧契恰够试一次。阿禾在烧前抢回了自己家那张。"], ["云上公堂", "六名有资格踏进钟楼的人都到了。公堂正中坐着一个戴帝冠的孩童。阿禾把帝冠摘下来。一根银丝从孩子的头顶穿过，直通城底。十二年来，每一道诏书都是大钟自己写的。", "它借孩子的口问，「若不收记忆，谁去缚那最后一根索？」阿禾取出父亲的遗书。纸背上只有一幅画，画的是一座长满青草，有整整九只脚的城。", "九重天律", "断金枷", "逆写圣旨", "叫醒小皇帝", "九座城门如何着地？", "拆宫铺路", "宫门拆下铺成长坡。孩子抱着冠，光脚走了很远，终于有人问他饿不饿。", "改殿为足", "大殿生出关节，学着迈出第一步。御座陷进泥土，孩子说，原来走路这样难。"], ["离地三寸", "最后一根索烧红了。悬京离地不足百丈，瓦片已经开始落进别人的锅里。你们站上城底，脚尖下面就是旧日的家。每扇窗都开着，伸出来的手一只搭着一只。", "钟身裂开，里面滚出失窃的钟心。它沿赦免印记回到了这里。只要再征一次记忆，悬京便能继续悬浮十二年。阿禾摘下手套，将两只空手摊给你看。「还有一条路。我们学着站起来。」", "托天之龙", "扛起龙脊", "点醒九足", "指挥万家", "最后一道力给谁？", "接住落下的人", "你们放开了最后一条安全绳。无数陌生人把你们往上推，像托起春日的风筝。", "锁死第九足", "最后一枚销钉被锤进基座。你听见身后八声回响，整座城都在等你的口令。"]], [["第二具尸体", "你们抬走闻照，地砖的倒影里还剩一具尸体。片刻之后，他坐了起来，用指尖在血里写了一个反字。岑雪留下的听字诀唱道，镜里镜外，死生相背。", "铜镜开始一面面炸开。碎片里爬出七岁的你，脸上还留着一块你早已忘记的擦伤。他朝你伸手，掌心有一颗融化的糖。他问，这一次你还会把我留在这里吗？", "碎镜的童年", "挡住碎片", "校正镜轴", "叫出乳名", "要让童年去哪里？", "牵他出镜", "他跑得那么快，十步就长成大人。回过头来，你们互相笑了一下。你第一次发现自己笑时也会低头。", "留镜为证", "你们隔着镜子各自伸出一只手。小指勾不到一起，你只好答应他天亮再来。"], ["两个新郎", "一座桥上，两支迎亲队狭路相逢。两位新郎长得一模一样。新娘拉住两个人问，初见的时候下雨了吗？一人说下了，一人说你说雨停了，就不算下了。", "镜城的街道正在和现实重合。凡是大钟收走过的记忆，都在那头活成了一个人。如今他们拿着地契、欠条和没有寄出的情书，来领回自己的人生。", "并蒂迎亲阵", "分开轿杠", "拆同心锁", "让新娘说完", "一纸婚书该怎么写？", "留白请她选", "新娘借笔写了休书。两位新郎蹲在桥头，分吃一块喜糕，头一次有了不同的烦恼。", "各记一本籍", "你们发出第一对双籍。她在两本上都按了指印，又在自己那本添了一条，不许替我决定。"], ["记忆当铺", "当铺掌柜的脸是一块空白。他替你们取出十二年前的典当物。一包泥，一个拨浪鼓，半个饼，还有六份甘愿割舍的誓书。誓书右下角那行字，你想起来了，是你亲笔写的。", "「只要他们活，我愿留在镜里。」你们才是当初被分出来的一半。柜里伸出无数只手，有人渴求赎回一段往事，也有人拼命把一段往事塞回来。", "无脸掌柜", "压住柜门", "调换当票", "说出真心", "替当年的自己作一次主。", "烧掉誓书", "离开当铺时，你的影子迟了半步才跟上来。它在门口，对另一个自己鞠了一躬。", "保留双份记忆", "你记得两种长大的办法。一种有家，一种有伙伴。现在两边都有人等你回去。"], ["纸鹤背面", "有只纸鹤从水里飞上天。你们把整条街的鹤拆开，读出同一封求救信。「我是阿禾。我爹每天都在镜子里杀死自己一次，求你们把灯吹灭。」", "闻照用六张讣告骗过了大钟。明天一到，六个位置将同时空出，两边的你都能逃走。代价是他在镜中替你们死上六次。阿禾说，已经第五次了。", "镜狱行刑人", "劈断刑刀", "拨慢水漏", "辨认真声", "能偷走第六次死亡吗？", "替他吹灯", "黑暗里有人低声道谢。再亮起来时，闻照的倒影只剩一把空凳，凳面留着一点体温。", "藏住最后一刻", "你把第六刀锁在水滴里。阿禾把水滴含进嘴里，说爹爹终于肯让她帮一次忙了。"], ["冠下无人", "天子请你们入殿。镜中百官伏地叩头，镜外百官也伏地叩头。只有皇座那一块，两边都是空的。你伸手摸过去，摸到了一张和自己轮廓相同的脸。", "历代帝王只是两边人都想成为的那个人。今天大钟要给全城挑一个原身。六位嫌疑人站在两排刀斧之间，其中一人的袖里正响起钟心的微鸣。", "众望所归之帝", "击落冠冕", "切断偶线", "拒绝山呼", "一城之人，听谁裁决？", "两岸各发一票", "小孩和镜里的老人各投了一张。他们都投给了对方，谁也没有等谁先举手。", "立两界公约", "两城把契约压在同一面镜上。镜上落了雪，镜下的字迹却被春水浸得鲜亮。"], ["日蚀之吻", "最后一线阳光逼近镜缘。重叠的屋舍开始相互吞噬。男人把妻子推回镜里，镜里的他又把她推回来。两双手越过她的肩，牢牢地握在了一起。", "失窃的钟心穿过两面天空，滚到你们脚下。阿禾问，若再也找不到谁先谁后，能不能从今晚起，谁也别叫谁的影子？你看见镜中自己点了头。", "吞日双生蛇", "分开双颚", "磨平镜缘", "同声起誓", "镜门只够再开一瞬。", "让人先行", "两城人侧身相让。那些过于熟悉的面孔从你身旁掠过，各自奔向第一次见面的人。", "让门留下", "你们拿帝冠做了门轴。沉重的永世不朽四个字，从此只在开门关门时轻轻响一声。"]], [["瓶中的春潮", "你们从闻照的衣袋里摸出一只小瓶。拔开塞子，楼里飘起了咸味。瓶中有一片绿叶。验骨师的旧课本记着，草木已在地面绝迹九百年。叶上伏着一只刚醒的小虫。", "钟楼下的石阶开始像甲板一样颠簸。海图从墙里慢慢翻出，标着悬京九百九十九年的航线。线的尽头扎着一根生锈的针。针下写着两个很小的字，回家。", "锈死的舵卫", "拉满舵索", "松开锁舌", "复诵启航令", "第一份口信传给谁？", "全城敲盆报信", "锅碗瓢盆响了一条街。空中传来另一声回应，慢了整整半拍，像一声叹息。", "封港校准海图", "九百年来从未同时停过的帆慢慢收起。你们发现城一直在绕着同一座山转。"], ["海上遗民", "云层褪尽，你们头一回看清海。灰烬像稻浪一样起伏，浪尖上全是桅杆。桥尾撞上一艘比城小一半的木船。船上只住着一家人，养了两头猪，一只鸡。", "船长认出悬京的旗号，扑通跪下。「祖宗，接你们的人来了。」他的族谱里，第一代出海寻城的那个人，竟是上个月才从云津渡失踪的年轻水手。", "卷帆灰浪", "抱紧主桅", "缝合船腹", "指挥落帆", "客船与悬京的时间流速不同。", "接一家人上船", "老妇在踏上渡口时变回少女。她把曾孙背在背上，一步步教他认清家门。", "拖船作引航灯", "小船牵着大城。你只是转身拿了碗水，船上的人已经把两头猪养出了整整三窝。"], ["六粒种子", "库门开启。无数玉匣里盛的是数代人出发时亲眼见过的家。河道，田埂，酸梅的滋味。一千年里，大钟靠吃掉这些记忆，一次次把归期向后推迟。", "六封讣告印着校时暗记。闻照把你们从钟的名册里划去，让六个人第一次和地面活在同一天。你们看着一根白发从他的鬓角滑落，在地上变成一片森林。", "吞年的白蚁", "封死蚁道", "借时催芽", "背出旧地名", "种子记得哪里的雨？", "分到万户窗台", "每家人轮流说出一片故土。小芽歪着脑袋，朝着六个不同的方向长。", "送入船底育舱", "控制台亮起一万个绿点。小虫爬到最亮的那个点上，张开了湿漉漉的翅膀。"], ["鹤来书", "第一只纸鹤飞过时，孩子们去追。等最后一只飞过，老人也追了上来。每一只都来自地上一座村庄。每只翅膀的内侧都写着，你们已经可以回来了。", "信使阿禾，是闻照出航之前留在地面的女儿的后人。她给你们看族谱末尾的空白。「家里每一代都叫阿禾。等接到船的那一天，才可以有自己的名字。」远处，有东西正在吃掉来信。", "食乡巨兽", "攀上兽角", "撬出喉刺", "齐诵家书", "这头怪物也曾拉过船。", "为它摘下缰绳", "巨兽把脸埋进海里。灰烬被泪水冲开，你们看见它脚下是一条青石板路。", "为它安上新舵", "它拖起悬京，游得比飞鸟还快。阿禾踩上舵盘，试着写下自己的第一个名字。"], ["船长遗命", "你们走进金殿，千年前的船长还坐在椅子里。他的身子已经长成了一株梨树。六位嫌疑人依次走过树下，只有一人走过时，枝头的钟形果子轻轻响了。", "树根下压着出发前最后一条命令。「若故乡已有人居住，不许以主人自称。」殿外的将领已经卷起海图。他们说，要让地上的人知道，皇帝回来了。", "不肯卸甲的舰队", "击破旗舰", "拆散雁阵", "宣读遗命", "你们以什么身份抵达？", "举白旗作客", "百里外，地上的人也举起白旗。等你们靠近，才发现那是刚洗过的床单。", "卸火炮换犁", "城下伸出上万把新犁。第一个脱下军装的人说，原来种田也要排兵布阵。"], ["明日靠岸", "灰海向两边分开。水中站起一尊城那么高的影子。那是悬京在海面上投了一千年的倒影。它认定自己的使命就是继续漂泊。每走一步，岸上的人便老去一岁。", "钟心从赦免槽里弹出，在甲板上发出孩子般的哭声。你们还有一次重新校准昼夜的机会。远处一座座城池同时亮了灯。原来当年离岸的船，一共有九艘。", "千年孤舟", "撞破船影", "重拨日轮", "喊出归港号", "把最后一束信号送往何处？", "答复地上灯火", "人们朝着你们跑来。九百九十九年里，不知有多少人反复练习着这一句，饭还热着。", "传给另外八船", "八道光柱穿过长夜。最小的一道晃了晃。它很笨拙地朝你们画了一颗心。"]]], "epilogues": [[["悬京失重", "你们在废墟中醒来。两座城压成一层薄薄的年轮。怀里还剩那六封讣告，背面第一次生出字来，「若能早一个时辰」。", "下回先稳住裂痕，保留一盏灯给决战。"], ["无人认领的明天", "证词在堂上相互抵消。大钟代替你们作了判决。第二天两座城都还在，只是没有人能叫出亲人的名字。你在街上遇见阿禾，她客客气气地向你问路。", "请重新核对三轴的痕迹。"], ["城下有春", "钟停时，大家正忙着搬家。九重宫阙一层层塌成了梯田。春天，城里每一个人都能认出自己种下的那一行麦子。天上的路从此断了。", "人间结局"], ["第十四根索", "旧都撤到了河对岸。悬京靠新造的铁索悬停在山腰。数年后，旧都要进城还得凭票，但票上终于印着往返二字。", "天工结局"], ["两城同日", "你念出三项真相，阿禾在钟心刻上了第一条新律。记忆不可征用。悬京落地时轻得像一片雪。九只巨足跪在旧都外，城墙缓缓放平成桥。闻照讣告上的明日，成了两城共同的第一天。", "隐秘结局"], ["纸上的桥", "公堂肯听你们说话，桥却撑不住全城的重量。黎明前，走在最后的人成了桥墩。你们听见桥下传来很轻的一句，换班了。", "余烬结局"]], [["镜海倒灌", "所有镜面在同一刻碎去。你走过一座空城，每一步都听见脚底有个自己在求救。你弯下腰，把那些小小的自己捡进口袋。", "试着带一件对决战有利的宝物。"], ["留在背面的人", "天子借你们的口判错了人。镜外的人都过上了好日子。偶尔他们清早梳洗，看见镜里有人哭得肩膀直抖，怎么也擦不干净。", "别让一条证词替代完整的证据。"], ["共用的名字", "你们拆下所有镜框，空出的木料盖成了第二座城。有人决定做回一个人，也有人约定隔年互换一次人生。只是从今往后，再没人见过自己的倒影。", "人间结局"], ["镜关初雪", "两边各自立国。每逢初雪，镜关开一日。边关最赚钱的是代写家书的人，最常写的是，替我好好活着。", "天工结局"], ["第三个清晨", "你们把帝冠熔成千千万万枚钥匙。每个人都有一扇只由自己决定开关的门。阿禾开门的第三个清晨，看见两位父亲正在厨房争论，煮面到底该先放葱还是先放盐。她说，我要两碗。", "隐秘结局"], ["留影", "镜门只开了半扇。每家每户都留着一个打不开的房间。你把耳朵贴近门板，那头也传来一点点衣料的摩擦声。", "余烬结局"]], [["第十艘船", "灰海合拢，你们看见悬京散成一片片孤岛。许久之后，海面浮起第十艘船。它是用你们捡回的门板拼的。挂帆的孩子管它叫回家。", "多走委托路线，别忘了补灯。"], ["错寄的归信", "钟心记错了收信人。船开进了一个和故乡几乎相同的港口。大家都来接你，只有一个细节不对。他们喊的全是别人的名字。", "把册籍和谋杀手段分开推断。"], ["此地为家", "你们凿穿船底，把城放回土地里。新家的第一场丰收，阿禾给八个遥远的方向各留了一碗饭。后来她给自己取名叫田田。", "人间结局"], ["长灯不灭", "悬京成了海上的灯塔。每年都有船队满载泥土和家书前来换班。直到头发花白，你还记得自己第一次看见岸的样子。", "天工结局"], ["九舟同泊", "九座城在日出之前靠在一起。船底的根扎入海床，灰海长出了九座碧绿的大岛。许多年后，孩子们问起陆地是怎么来的。阿禾说，从前有一群人太想回家，就把家开回来了。", "隐秘结局"], ["迟了一年", "你们靠了岸。岸边欢迎的花环已经枯干。你捡起一枚花籽，在渡口扎下了帐篷，约好明年谁都不许迟到。", "余烬结局"]]], "law": [["沉锚", "每幕议决加分后可用一次。消耗 2 机枢，修复 2 裂痕。裂痕到 13 时来不及沉锚。"], ["照影", "每幕一次，检定未过且骰面小于 4，可在点灯前消耗 1 民心翻到对面，即 7 减原点数。翻后仍可点灯。"], ["扬帆", "每幕一次，消耗 1 灯去一处不相邻的新地点。若六地走遍四角，不论成败，决战前民心与机枢各加 1。"]], "talk": ["轮流对着讣告念出自己的名字。若日期成真，你希望谁来收信？", "指认一位同伴或一名嫌疑人。你曾欠过此人什么？今天会还吗？", "说出十二年前你想忘掉的一刻。下一位可以提一个问题，你可以拒答。", "重读密卷。选一个人，把你愿意说出的那段真相交给他。", "试着替自己怀疑的人辩护。什么理由足以让你去偷钟心？", "把最后一句话留给下一个时代的人。终审后再说，你做到了吗？"], "tiles": {"1": [[0, 512, 1024, 1536], [0, 512, 1024]], "2": [[0, 512, 1024, 1536], [0, 512, 1024]], "4": [[0, 418, 836, 1254], [0, 394, 807, 1254]], "5": [[0, 418, 836, 1254], [0, 390, 789, 1254]], "6": [[0, 627, 1254], [0, 418, 836, 1254]]}};
'use strict';
const stats=['武','巧','心'],meters=['民心','机枢'],qAward=['民心 +3','机枢 +3','裂痕 −2，灯 +2'],nums='一二三四五六',range=n=>Array.from({length:n},(_,i)=>i),sum=a=>a.reduce((n,x)=>n+x,0),clamp=(x,b)=>Math.max(0,Math.min(x,b));
function instance(node,opts={},stored){let s=stored;
function rng(key){
 let x=s[key]=(s[key]+0x6D2B79F5)>>>0;
 x=Math.imul(x^x>>>15,x|1); x^=x+Math.imul(x^x>>>7,x|61);
 return ((x^x>>>14)>>>0)/4294967296;
}
function pick(n){return Math.floor(rng('deck')*n)}
function mix(n){let a=range(n);for(let i=n-1;i>0;i--){let j=pick(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function init(team,arc,seed,boon=0,gift=0,diff=1){
 s={v:1,team,seed,deck:seed,dice:seed^0xc8ae6db9,boon,diff,cr:diff===0?0:diff===2?2:0,
 lamp:boon===1||!diff?6:4,res:[boon===1?2:0,0],turn:0,attr:team.map(i=>[...D.heroes[i][2]].map(Number)),act:-1,won:0,marks:[-1,-1,-1],ending:-1,choices:[],journal:[],note:'',done:[],levels:[],found:[0,0,0],paths:[],solved:0};
 s.arc=arc<0?pick(3):arc;s.trueIds=range(3).map(()=>pick(6));s.om=mix(9).slice(0,6);
 s.bags=range(9).map(i=>mix(6).map(k=>6*i+k));s.qs=mix(9).slice(0,3);s.items=boon===2?[gift]:[];s.shop=mix(9).filter(i=>!s.items.includes(i));if(boon===3)s.found=[1,1,1];
 begin();
}
function log(t){s.journal.push(t)}
function lamp(x){s.lamp=clamp(s.lamp+x,6)}
function crack(x){s.cr=clamp(s.cr+x,13)}
const ch=()=>D.chapters[s.arc][s.act],lead=()=>s.turn%s.team.length,who=()=>D.heroes[s.team[lead()]],attr=()=>s.attr[lead()],limit=()=>1+Math.floor(s.act/2),omen=()=>s.om[s.act],owns=i=>s.items.includes(i),at=()=>D.areas[s.site],ev=()=>D.events[s.eid],isBoss=()=>s.path.length===6&&s.site===-1,levelTime=()=>[2,4].includes(s.act)&&s.levels.length<s.team.length,questNodes=i=>D.quests[i].slice(1,4).map(x=>parseInt(x)-1);
function begin(){
 if(s.act>=0&&s.team.length%3===0)s.turn++;s.act++;s.used=false;s.four=false;s.path=[];s.good=[];s.duel=[];s.site=-1;s.eid=-1;s.dug=false;s.levels=[];s.phase='intro';s.claimed=-1;
 log('第'+nums[s.act]+'幕 · '+ch()[0]+' / '+D.omens[omen()][0])
}
function ready(){s.phase=levelTime()?'lv':'map'}
function grow(j){
 if(s.phase!=='lv'||s.attr[s.levels.length][j]>=3)return;
 const h=s.levels.length;s.attr[h][j]++;s.levels.push(j);log(D.heroes[s.team[h]][0]+' · '+stats[j]+' +1');ready()
}
function linked(i){return i>=0&&i<9&&!s.path.includes(i)&&(!s.path.length||s.path.some(j=>Math.abs(i%3-j%3)+Math.abs(Math.floor(i/3)-Math.floor(j/3))===1))}
function jump(i){return s.arc===2&&!s.used&&s.lamp>0&&i>=0&&i<9&&!s.path.includes(i)&&!linked(i)}
function valid(i){return linked(i)||jump(i)}
function anchor(){
 if(s.arc===0&&s.phase==='after'&&!s.used&&s.res[1]>=2&&s.cr>0){s.used=true;s.res[1]-=2;crack(-2);log('沉锚 · 机枢 −2，裂 −2')}
}
function flip(){
 if(s.arc===1&&s.phase==='roll'&&!s.used&&s.res[0]>=1){s.used=true;s.res[0]--;let r=s.roll;r.die=7-r.die;r.total=r.extra+r.die;log('照影 · 民心 −1，翻至 '+r.die)}
}
function enter(i){
 if(s.phase!=='map'||!valid(i))return;
 if(jump(i)){s.used=true;lamp(-1);log("扬帆 · 灯 −1")}s.path.push(i);s.site=i;s.eid=s.bags[i].pop();s.phase='event';
}
function challenge(j){
 let boss=isBoss(),[title,k,dc,m]=boss?[ch()[4+s.duel.length],s.duel.length,[5,5,6,6,6,7][s.act],-1]:ev()[j+2];
 let o=omen(),a=at(),wind=o<3?(k===o?1:k===(o+1)%3?-1:0):o<6?(boss?0:[[ -1,0,1],[-1,1,0],[0,1,-1]][o-3][a]):[1,-1,0][o-6]*(boss?-1:1);
 let art=+owns(k)+(boss?+owns(4):2*+owns([3,6,5][a]))+(owns(8)&&s.cr>=6?2:0);
 let last=s.choices.at(-1),aid=boss&&((last===0&&k===2)||(last===1&&k===1))?1:0;
 let base=attr()[k],extra=base+wind+art+aid;
 return {boss,title,k,dc:dc+Number(s.diff>0)+Number(s.diff===2&&boss),m,amount:dc-4,wind,art,base,aid,extra}
}
function roll(j){
 if(!['event','duel'].includes(s.phase))return;
 let r=s.roll=challenge(j);r.die=1+Math.floor(rng('dice')*6);r.total=r.extra+r.die;r.paid=false;s.phase='roll'
}
function boost(){return (omen()===8?3:2)+Number(owns(7))}
function fixable(){let r=s.roll;return s.lamp>0&&r.total<r.dc&&r.total+boost()>=r.dc}
function resolve(spend){
 if(s.phase!=='roll'||spend&&!fixable())return;
 let r=s.roll;if(spend){lamp(-1);r.paid=true;r.total+=boost()}
 let ok=r.pass=r.total>=r.dc;
 let entry=who()[0]+' / '+(r.boss?ch()[3]:D.places[s.site]+'·'+ev()[0])+' / '+r.title+' '+r.total+'对'+r.dc+(spend?' 点灯':'')+(ok?' 成功':' 失手')
 if(r.boss){s.duel.push(+ok);s.phase='duelResult'}
 else{
  if(ok){s.good.push(s.site);s.res[r.m]+=r.amount;entry+=' '+meters[r.m]+'+'+r.amount}
  else{crack(1);entry+=' 裂+1'}
  s.phase='prize'
 }
 log(entry);if(s.cr>=13)finish(0)
}
function canLearn(){return s.site>=0&&s.found[at()]<limit()}
function clue(a,p){return D.clues[a][p][Number(D.bits[a][s.trueIds[a]][p])]}
function prize(type){
 if(s.phase!=='prize')return;
 if(type===0&&canLearn()){
  let a=at();if(!s.roll.pass)crack(1);s.found[a]++;s.phase='reveal';log('取得'+D.labels[a]+nums[s.found[a]-1]+(s.roll.pass?'':' · 裂+1'));if(s.cr>=13)finish(0);return
 }
 if(type===1&&s.roll.pass&&!s.dug){s.dug=true;s.phase='dig';return}
 if(type===2&&s.roll.pass){lamp(1);log('歇息 · 灯+1')}
 if(type===3&&s.roll.pass)return;
 onward()
}
function equip(i,j){
 if(s.phase!=='dig')return;
 let a=s.shop.splice(0,2);
 if(i>=0){let k=a.splice(i,1)[0];if(s.items.length===2)a.push(...s.items.splice(j,1));s.items.push(k);log('装备 · '+D.items[k][0])}
 s.shop.push(...a);onward()
}
function onward(){
 s.turn++;s.site=-1;s.phase=s.path.length<6?'map':'threshold';
 if(s.phase==='threshold'){
 if(s.arc===2&&[0,2,6,8].every(k=>s.path.includes(k))){s.four=true;s.res[0]++;s.res[1]++;log('四角连航 · 民心、机枢各 +1')}
 s.paths.push(s.path.slice());let opt=offers();if(opt.length)s.phase='quest'
 }
}
function offers(){return s.qs.filter(i=>!s.done.includes(i)&&questNodes(i).every(n=>s.good.includes(n)))}
function claim(q){
 if(!offers().includes(q)||s.phase!=='quest')return;
 let k=+D.quests[q][5];if(k===2){crack(-2);lamp(2)}else s.res[k]+=3;
 s.done.push(q);s.claimed=q;log('了结委托 · '+D.quests[q][0]+' / '+qAward[k]);s.phase='threshold'
}
function nextDuel(){
 if(s.phase!=='duelResult')return;s.turn++;
 if(s.duel.length<3){s.phase='duel';return}
 const n=sum(s.duel);if(n>=2){if(n===3)crack(-1);if(s.diff!==2)lamp(1);s.won++;if(n===3){s.res[0]++;s.res[1]++}}
 else crack(2);
 log('决战 '+n+'/3 · '+battleSummary(n));s.phase='vote';if(s.cr>=13)finish(0)
}
function battleSummary(n){return n<2?'败，裂 +2':(n===3?'大胜，裂 −1，民心与机枢各 +1':'胜')+(s.diff!==2?'，灯 +1':'')}
function vote(j){
 if(s.phase!=='vote')return;s.choices.push(j);s.res[j]+=2;log('议决 · '+ch()[8+2*j]+' / '+meters[j]+'+2');s.phase='after'
}
function forward(){
 if(s.act<5)begin();else s.phase='trial'
}
function accuse(route){
 if(s.phase!=='trial'||s.marks.includes(-1))return;
 s.route=route;s.solved=s.marks.filter((x,i)=>s.trueIds[i]===x).length;
 let both=Math.min(...s.res),n=sum(s.choices);
 finish(s.solved<2?1:s.solved===3&&both>=30&&n>=2&&n<=4?4:s.res[route]>=28?route+2:5)
}
function finish(n){s.ending=n;s.phase='end';log('终章 · '+D.epilogues[s.arc][n][0])}
function personal(i){return [s.won>=4,s.res[0]>=27,s.res[1]>=27,sum(s.found)===9,s.cr<=3,s.solved===3][i]}
function unlocks(){return [true,true,s.won>=4,s.solved===3]}



if(!node)return {get state(){return s},init,play,lead,valid,canLearn,fixable,offers,clue,unlocks,challenge};

const document=node.shadowRoot||node.attachShadow({mode:'open'});
document.innerHTML="<style>\n:host{display:block;isolation:isolate;--a0:url(\"./bell.webp\");--a1:url(\"./tables/bell1.webp\");--a2:url(\"./tables/bell2.webp\");--a3:url(\"./tables/bell3.webp\");--a4:url(\"./tables/bell4.webp\");--a5:url(\"./tables/bell5.webp\");--a6:url(\"./tables/bell6.webp\");--fg:#f2e7ce;--sub:#aec2be;--sun:#f0c37e;--mi:#8eded6;--line:#a58b5a6e;--ink:#0a161b;--red:#a73828;--ser:\"Songti SC\",STSong,\"Noto Serif CJK SC\",\"Source Han Serif SC\",SimSun,serif;color-scheme:dark}\n*{box-sizing:border-box}\n.surface{margin:0;background:radial-gradient(ellipse at 58% 0,#173536,transparent 78%) fixed,#071418;color:var(--fg);font:16px/1.65 \"PingFang SC\",\"Microsoft YaHei\",system-ui,sans-serif}\n.surface:has(dialog[open]){overflow:hidden}\nh1,h2,h3,p,figure{margin:0}h1,h2,h3,.ser,.title{font-family:var(--ser);font-weight:700;letter-spacing:.08em;line-height:1.32}h1{font-size:clamp(38px,5vw,66px)}h2{font-size:clamp(25px,3vw,36px)}h3{font-size:21px}p+p{margin-top:12px}\nsmall,.small{font-size:13px;color:var(--sub);line-height:1.65}strong,.sun{color:var(--sun)}em,.mi{font-style:normal;color:var(--mi)}.fire{color:#ff9278}\nbutton,select,input,textarea{font:inherit;color:inherit;border:1px solid var(--line);background:#13272b;padding:9px 15px;border-radius:4px;max-width:100%;min-width:0}\nbutton{cursor:pointer;touch-action:manipulation;font-size:15px;font-weight:550;transition:filter .15s,background .15s,transform .15s}\nbutton:hover:not(:disabled){border-color:var(--sun);filter:brightness(1.2);transform:translateY(-1px)}button:active{transform:translateY(0)}button:focus-visible,a:focus-visible{outline:2px solid #fbea9b;outline-offset:2px}button:disabled{opacity:.45;cursor:default}\n.hot{background:linear-gradient(115deg,#c94e31,#8c291f);border-color:#ed9963;color:#fff4d8;box-shadow:0 2px 12px #15040552}\n.hot,.brass{font-size:16px;letter-spacing:.06em;font-weight:bold;padding:11px 19px}\n.brass{background:linear-gradient(105deg,#fad897,#ca9850);color:#231506}\n.plain{border-color:transparent;background:transparent}\n.sel{background:#3a3728;color:var(--sun);border-color:var(--sun);box-shadow:inset 0 0 0 1px #ffdb8d}\n.flow>*+*{margin-top:15px}.row,.split{display:flex;align-items:center;flex-wrap:wrap;gap:9px}.split{justify-content:space-between}\n.even>*{flex:1}.two,.three,.six,.pair,.game{display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}.three{grid-template-columns:repeat(3,minmax(0,1fr))}.six{grid-template-columns:repeat(6,minmax(0,1fr))}.pair{grid-template-columns:1.25fr 1fr;gap:24px}.game{grid-template-columns:minmax(0,1fr) 298px;align-items:start;gap:20px}\n.wrap{width:min(1200px,95%);margin:auto;padding-bottom:40px}\nnav{display:flex;align-items:center;justify-content:space-between;padding:15px 0;gap:9px;flex-wrap:wrap}\nnav .brand{font-family:var(--ser);font-size:21px;color:var(--sun);letter-spacing:.13em;border:0;background:transparent;padding:0}\nnav button,.compact{padding:6px 11px;font-size:14px}\nhr{border:0;border-top:1px solid var(--line);margin:16px 0}\n.kicker{color:var(--sun);letter-spacing:.18em;font-weight:bold;font-size:13px}.panel{background:linear-gradient(128deg,#163136ee,#0c1c22ed);border:1px solid var(--line);padding:clamp(15px,2vw,23px);border-radius:7px;box-shadow:0 7px 32px #04151830}\n.sub{padding:13px 15px;background:#08171b99;border:1px solid #8baca035;border-radius:4px}.note{border-left:2px solid var(--sun);background:#4b3d254d;padding:12px 15px}\n.full{width:100%}.center{text-align:center}.left{text-align:left}.pad{padding:16px}.tag{display:inline-block;font-size:12px;font-weight:bold;letter-spacing:.05em;color:var(--sun);border:1px solid var(--line);padding:1px 6px;border-radius:3px}\n.home{min-height:100svh;position:relative;background:linear-gradient(0deg,#071519 0%,transparent 28%),linear-gradient(90deg,#050f14db 0%,#08151a83 32%,transparent 62%),var(--a0) 60% center/cover;display:flex;align-items:center}\n.home main{padding:6vh 7vw;max-width:720px;text-shadow:0 2px 12px #000}\n.logo{font:900 clamp(92px,12vw,156px)/1.23 var(--ser);color:#ffedbf;letter-spacing:.07em;margin:12px 0 0;position:relative;width:fit-content}\n.seal{writing-mode:vertical-rl;position:absolute;top:8%;left:100%;background:#9a2b1f;border:3px double #f3b984;padding:6px 2px;font:600 15px/1.2 var(--ser);letter-spacing:.16em;color:#ffe2ab;white-space:nowrap}\n.sublogo{font:700 clamp(29px,3.8vw,49px)/1.3 var(--ser);letter-spacing:.44em;color:var(--sun)}\n.home p{font:600 clamp(16px,1.55vw,21px)/1.95 var(--ser);margin:30px 0;max-width:25em}\n.home button{min-width:130px;padding:12px 21px;text-shadow:none}\n.home footer{margin-top:28px;max-width:455px;font-size:14px}\n.art{position:relative;overflow:hidden;display:block;flex-shrink:0;border-radius:3px;background:#0e242a}.art i{position:absolute;top:43%;left:50%;transform:translate(-50%,-43%);display:block}\n.card{padding:0;overflow:hidden;position:relative;display:block;text-align:left}.card .art{border-radius:0}.card span.desc{display:block;padding:10px 12px}.card b{font:700 20px/1.5 var(--ser)}.card .badge{position:absolute;right:7px;top:7px;z-index:1;background:#8e2e1d;color:#ffdc97;border:1px solid #edaf68;border-radius:50%;width:28px;text-align:center}\n.bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 16px;margin-bottom:16px;border-block:1px solid var(--line);background:#06151987;font-size:15px}\n.bar b{font:800 23px/1.3 Georgia,serif}.bar .row{gap:16px}\naside .panel{padding:15px}aside .small{font-size:14px}\n.read{font:500 clamp(17px,1.6vw,20px)/1.95 var(--ser);letter-spacing:.016em}.read strong{font-weight:600}.read p+p{margin-top:13px}\n.heading{position:relative;isolation:isolate;overflow:hidden;border:1px solid var(--line);border-radius:5px}\n.heading .words{position:absolute;bottom:0;left:0;right:0;background:linear-gradient(transparent,#061116ef);padding:14% 22px 18px;text-shadow:0 2px 6px #000}\n.board{position:relative;aspect-ratio:1.48;border:2px solid #82623d;background:linear-gradient(#11262b1a,#06161926),var(--a3) center/cover;border-radius:5px}\n.board svg{width:100%;height:100%;display:block}\n.node{position:absolute;translate:-50% -50%;width:25.5%;padding:8px 1px;border:1px solid #eac384;background:#0a2023f2;box-shadow:inset 0 0 0 2px #402f25,0 3px 8px #0b111cb0;font:700 clamp(15px,1.65vw,22px)/1.4 var(--ser);color:#fff1d3;text-shadow:0 2px 4px #000}\n.node small{display:block;font:600 12px/1.7 system-ui;color:#efd299}.node:disabled{opacity:.83;background:#172126ed;color:#a2b6be;border-color:#4b625d}.node.done:disabled{opacity:.95;background:#24534bf0;color:#bde7ca}\n.choice{display:block;width:100%;text-align:left;padding:14px;background:linear-gradient(90deg,#1d393c,#102428)}\n.choice b{display:block;color:var(--sun);font:700 19px/1.55 var(--ser);margin-bottom:4px}.choice + .choice{margin-top:10px}\n.die{font-size:90px;line-height:1.15;display:block;animation:toss .42s ease-out;color:var(--sun)}\n@keyframes toss{0%{transform:rotate(-130deg) scale(.5)}75%{transform:rotate(9deg) scale(1.1)}}\ndialog{width:min(780px,95vw);max-height:90svh;overflow:auto;padding:0;border:1px solid #bb9761;background:#102327;color:var(--fg);border-radius:8px;box-shadow:0 25px 90px #000}\ndialog::backdrop{background:#020b10d9;backdrop-filter:blur(5px)}.dhead{background:#122b2e;padding:13px 20px;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:3}dialog article{padding:18px}textarea{width:100%;min-height:110px}\n.half{flex:1;min-width:0}.mut{color:var(--sub)}.btnrow{display:flex;gap:10px;flex-wrap:wrap}.btnrow button{flex:auto}\n#toast{position:fixed;inset:auto 10px 16px;text-align:center;pointer-events:none;z-index:20}#toast span{background:#ffe2a4;color:#211b12;padding:8px 15px;border-radius:8px}\n@media(max-width:970px){.six{grid-template-columns:repeat(3,minmax(0,1fr))}.game{grid-template-columns:minmax(0,1fr)}aside{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}aside.flow>*+*{margin-top:0}.bar{padding:8px}nav{padding:12px 0}.home main{padding:6vw}.home p{max-width:21em}.wrap{max-width:790px}.node{font-size:21px}}\n@media(max-width:640px){\n .wrap{width:94%}nav .row{gap:5px}nav button{padding:6px 8px;font-size:13px}nav .brand{font-size:17px}.game,.pair,.three:not(.keep),.two.stack{grid-template-columns:minmax(0,1fr);gap:12px}.card span.desc{padding:8px}.card b{font-size:17px}.card .tag{padding:0 2px;font-size:11px}.six{gap:7px}\n .bar,.bar .row{gap:7px;font-size:13px}.bar b{font-size:18px}.bar .row{flex:1;justify-content:space-between;min-width:100%}\n .panel{padding:13px}.home{background:linear-gradient(0deg,#08181c 4%,#07171bf7 37%,#08111722 79%),var(--a0) 80% top/auto 58% no-repeat,#09191e;align-items:end}\n .home main{padding:37svh 6vw 5vh}.home p{margin:18px 0;line-height:1.8}.logo{font-size:82px}.home button{min-width:0;padding:11px 14px}.home footer{margin-top:15px}\n .heading .words{padding:12% 13px 10px}.heading h2{font-size:24px}.read{font-size:17px;line-height:1.8}.row .art{max-width:30%}\n .node{font-size:16px;padding:5px 0;width:29%}.node small{font-size:11px}.board{aspect-ratio:1.16}\n aside{display:block}aside.flow>*+*{margin-top:12px}.pad,dialog article{padding:13px}.btnrow{gap:7px}.btnrow button{padding-inline:9px}.choice{padding:11px}.kicker{letter-spacing:.09em}\n}\n@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}\n:host{min-width:0;text-align:left;letter-spacing:normal}.surface{min-height:85vh;overflow-wrap:anywhere}button:focus-visible{outline:3px solid #e3a73c;outline-offset:3px}</style><div class=\"surface\"><div id=\"app\"></div><dialog id=\"modal\"></dialog><div id=\"toast\"></div></div>";
const abort=new AbortController(),listen=(t,fn)=>document.addEventListener(t,fn,{signal:abort.signal});
let link=opts.online,net=!!link,stamp='';
const tag=l=>[l.tick,l.locked,l.tie?.axis,l.allowed.join()].join('|');
const $=x=>document.querySelector(x),app=$('#app'),modal=$('#modal'),safe=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const dif=['初行','标准','险途'],ID='xuanjing13.v1',get=k=>{try{return JSON.parse(localStorage.getItem(ID+k))}catch{return null}};
let cfg,screen='home',archive=get('l')||{keys:[true,false,false,false],seen:[]},raw=get('g'),warn=false,notice=0,tab=0;
const key=net?'_room.'+link.key:'';
function save(){
 if(net){try{localStorage.setItem(ID+key,JSON.stringify({marks:s.marks,note:raw.note}));if(s.phase==='end')localStorage.setItem(ID+'l',JSON.stringify(archive))}catch{}return}

 try{localStorage.setItem(ID+'g',JSON.stringify(raw));localStorage.setItem(ID+'l',JSON.stringify(archive));warn=false}catch{warn=true}
}
function note(t){$('#toast').innerHTML=`<span>${t}</span>`;clearTimeout(notice);notice=setTimeout(()=>$('#toast').innerHTML='',2700)}
function btn(x,t,c='',lock=false){
 if(net){
  if(['setup','home','backup'].includes(x))return x==='home'?'<strong>悬京 · 第十三响</strong>':x==='backup'?btn('log','行记'):'';
  if(/^(ready|grow|enter|roll|resolve|prize|onward|equip|claim|anchor|flip|fight|nextDuel|vote|forward|accuse|confirm)(\.|$)/.test(x))lock=lock||!link.allowed.includes(x.replace('confirm.','accuse.'));
  if(x.startsWith('private.'))lock=+x.split('.')[1]!==s.team[link.position];
  if(x.startsWith('mark.')&&link.locked&&s.phase==='trial')lock=true;
 }
 return `<button class="${c}" data-do="${x}" ${lock?'disabled':''}>${t}</button>`}
function pic(k,i,w='100%',asp=1){
 let [X,Y]=D.tiles[k],x=i%(X.length-1),y=Math.floor(i/(X.length-1)),u=X[x]+6,v=Y[y]+6,b=X[x+1]-6-u,h=Y[y+1]-6-v,L=X.at(-1),T=Y.at(-1),a=b/h;
 return `<span class="art" style="width:${w};aspect-ratio:${asp}"><i style="width:${100*Math.max(1,a/asp)}%;height:${100*Math.max(1,asp/a)}%;background:var(--a${k}) ${u/(L-b)*100}% ${v/(T-h)*100}% / ${L/b*100}% ${T/h*100}%"></i></span>`
}
const row=(x,c='')=>`<div class="row ${c}">${x}</div>`,box=(x,c='')=>`<div class="panel flow ${c}">${x}</div>`,sub=t=>`<div class="sub">${t}</div>`,kicker=t=>`<div class="kicker">${t}</div>`,buttons=t=>`<div class="btnrow">${t}</div>`,badge=t=>`<span class="tag">${t}</span>`,read=(...p)=>`<div class="read">${p.map(v=>`<p>${v}</p>`).join('')}</div>`,title=(x,k=s.act)=>`<div class="heading">${pic(6,k,'100%',2.95)}<div class="words">${kicker(D.arcs[s.arc][0]+'　/　第'+nums[s.act]+'幕')}<h2>${x}</h2></div></div>`,point=(v,c='')=>`<div class="note ${c}">${v}</div>`,go=(x,t,c='hot')=>btn(x,t,c+' full');
function pop(head,txt){
 modal.innerHTML=`<header class="dhead split"><h3>${head}</h3>${btn('close','收起 ×','compact')}</header><article class="flow">${txt}</article>`;
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function closePop(){if(modal.open)modal.close();modal.innerHTML=''}
function home(){
 return `<section class="home"><main>${kicker('无主持人　 /　 1 – 6 人　 /　 合作跑团')}<div class="logo">悬京<span class="seal">六幕奇案</span></div><div class="sublogo">第十三响</div>
 <p>大钟敲过十二响，司钟使死在密室中。<br>他手里攥着六封写给你们的讣告。<br>落款是明天。</p>
 ${row((raw?btn('resume',raw.end?'回看上局':'继续战役','brass'):'')+btn('setup','开启新案','hot')+btn('help','玩法'))}
 <footer>${row(btn('archive','结局图鉴　'+archive.seen.length+' / 18','compact')+btn('load','导入存档','compact'))}
 ${raw?`<p class="small" style="font:14px system-ui">${safe(raw.info)}</p>`:''}</footer></main></section>`
}
function setup(){
 let t=cfg.team;
 return `<main class="flow">${kicker('行前准备　 /　 单人查案 · 任选一角')}<h2>谁应了这封讣告？</h2>
 <p class="mut">一人一角也能查全案。邀请好友请在大厅选择「好友组局」。</p>
 <div class="six">${D.heroes.map(([n,j,k],i)=>btn('hero.'+i,(t.includes(i)?`<span class="badge">${t.indexOf(i)+1}</span>`:'')+pic(1,i)+`<span class="desc"><b>${n}</b><br><small>${j}</small><br>${badge(statLine(k))}</span>`,'card '+(t.includes(i)?'sel':''))).join('')}</div>
 <div class="split"><h3>选一卷开篇</h3>${btn('arc.-1','随机一卷',cfg.arc===-1?'sel':'')}</div>
 <div class="three">${D.arcs.map(([n,d],i)=>btn('arc.'+i,pic(6,[1,4,5][i],'100%',3.3)+`<span class="desc"><b>${n}</b><br>${d}</span>`,'card '+(cfg.arc===i?'sel':''))).join('')}</div>
 ${box(`<div class="two stack"><div class="flow"><h3>险度</h3>${buttons(dif.map((d,i)=>btn('diff.'+i,d,cfg.diff===i?'sel':'')).join(''))}<p class="small">${['灯 6 开局，所有目标 −1。适合沉浸读本。','灯 4 开局，探索目标 6 或 7，决战逐幕升级。','裂痕 2 开局，决战目标 +1，获胜不回灯。'][cfg.diff]}</p>
 <label>局号　<input style="width:58%" type="text" maxlength="9" inputmode="numeric" id="seed" value="${cfg.seed}"></label> ${btn('reroll','换一局','compact')}
 <p class="small">相同局号和开局配置可复现牌序与骰序。想重新破案，请换局号。</p></div><div class="flow">
 <h3>前世遗赠 · 选一</h3>${buttons(D.boons.map(([n],i)=>btn('boon.'+i,n,cfg.boon===i?'sel':'',!archive.keys[i])).join(''))}
 <div class="small">${D.boons[cfg.boon][2]}　${btn('archive','解锁条件','compact')}</div>
 ${cfg.boon===2?`<select id="gift">${D.items.map(([n,d],i)=>`<option value="${i}" ${cfg.gift===i?'selected':''}>${n} · ${d}</option>`).join('')}</select>`:''}
 ${btn('start',t.length?'入城 · 接下此案':'请先选一位角色','hot full',!t.length)}</div></div>`)}
 </main>`
}
function statLine(ar){return stats.map((x,i)=>x+ar[i]).join(' ')}
function item(i){let [n,d,e]=D.items[i];return row(pic(5,i,'60px')+`<div class="half"><strong>${n}</strong><br><small>${d}</small></div>`)}
function law(){let [n,d]=D.law[s.arc];return sub('<strong>卷规 · '+n+(s.used?' · 本幕已用':'')+'</strong><p class="small">'+d+'</p>')}
function omenText(){let [n,e,d]=D.omens[omen()];return `<strong>天象 · ${n}</strong><p>${e}</p><small>${d}</small>`}
function tasks(){
 return s.qs.map(i=>{let q=D.quests[i],done=s.done.includes(i);return `<div><b class="${done?'mi':'sun'}">${done?'已结 · ':''}${q[0]}</b>　<small>${qAward[q[5]]}</small><br>${done?`<small>${q[4]}</small>`:questNodes(i).map(n=>`<span class="${s.good.includes(n)?'mi':s.path.includes(n)?'fire':'mut'}">${s.good.includes(n)?'✓':s.path.includes(n)?'×':''}${D.places[n]}</span>`).join(' · ')}</div>`}).join('')
}
function side(){
 return `<aside class="flow">${box(row(pic(1,s.team[lead()],'75px')+`<div><small>本轮领队 · ${who()[1]}</small><h3>${who()[0]}</h3><strong>${statLine(attr())}</strong></div>`)+buttons(btn('roles','角色密卷')+btn('log','行记'))+`<hr>${omenText()}${law()}<hr><h3>队伍宝物　${s.items.length} / 2</h3>${s.items.map(item).join('')||'<p class="small">探索成功可掘宝，每幕一次。</p>'}`)}
 ${box(`<h3>城中委托</h3><p class="small">同一幕内成功探索所列三处，决战前可交一份。每份限一次。</p>${tasks()}`)}
 ${box(`<h3>案牍　${sum(s.found)} / 9</h3>${D.labels.map((n,i)=>row(`<span>${n}　</span><strong>${'◆'.repeat(s.found[i])}${'◇'.repeat(3-s.found[i])}</strong>`)).join('')}${go('book.0','翻查证词','')}`)}</aside>`
}
function board(){
 return `<div class="board"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M18 16 H82 V84 H18 Z M50 16 V84 M18 50 H82" stroke="#30201e" stroke-width="1.1" fill="none"/><path d="M18 16 H82 V84 H18 Z M50 16 V84 M18 50 H82" stroke="#ffcd84" stroke-width=".45" stroke-dasharray="1 .75" fill="none"/></svg>${D.places.map((n,i)=>{
 let p=s.path.indexOf(i),a=D.areas[i];
 return `<button class="node ${p>=0?'done':''}" style="left:${18+32*(i%3)}%;top:${16+34*Math.floor(i/3)}%" data-do="enter.${i}" ${valid(i)&&(!net||link.allowed.includes('enter.'+i))?'':'disabled'}>${n}<small>${p<0?jump(i)?"扬帆 −1灯":D.labels[a]+(s.found[a]<limit()?' · 可查':' · 满'):nums[p]+' · '+(s.good.includes(i)?'成功':'失手')}</small></button>`}).join('')}</div>`
}
function calc(r){return `${stats[r.k]} ${r.base}　天象 ${sign(r.wind)}　宝物 +${r.art}${r.aid?'　余波 +1':''}`}
const sign=n=>n>0?'+'+n:n;
function action(j){
 let r=challenge(j);
 return btn('roll.'+j,`<b>${r.title}　·　${stats[r.k]} ${r.dc}</b>${calc(r)}<br><em>投出 ${Math.max(1,r.dc-r.extra)}+ 可过</em>${r.boss?'':'　成功得 '+meters[r.m]+' +'+r.amount}　<span class="sun">掷骰 →</span>`,'choice')
}
function proof(a,p){return point(`<strong>${D.labels[a]} · ${nums[p]}</strong>　${net?s.evidence[a][p]:clue(a,p)}`)}
function scene(){
 if(net&&link.tie){
  const {axis,options}=link.tie;
  return kicker('同票裁决')+'<h2>'+ (axis<3?D.axes[axis]+'？':axis===3?'最后守哪条路线？':ch()[7])+'</h2>'+point('由领队 '+who()[0]+' 在并列的选项中做最终决定。')+buttons(options.map(v=>btn('break.'+v,axis<3?names(axis,v):axis===3?meters[v]:ch()[8+2*v],'brass',!link.allowed.includes('break.'+v))).join(''))
 }

 const f=s.phase,h=ch(),r=s.roll,n=lead(),hero=s.team[n],q=s.claimed,duel=s.duel;
 if(f==='intro')return title(h[0])+(!s.act?point(D.intro)+`<p>${D.case}</p>`:sub(`<b>前幕余波 · ${D.chapters[s.arc][s.act-1][8+2*s.choices.at(-1)]}</b>　本幕决战「${s.choices.at(-1)?'巧':'心'}」+1`))+read(h[1])+point('入戏一问 · '+D.talk[s.act])+law()+sub(omenText())+point(!s.act?'先点「角色密卷」私读，再各自念出登场台词。独行者可直接出发。':s.act===3?'第四幕到了。私读密卷的后半段。愿意公开多少，由你自己决定。':'请一位玩家朗读本幕开场。全队共同讨论，轮到谁，谁作最后决定。')+buttons(btn('roles','角色密卷')+btn('ready',levelTime()?'师门精进 · 升级':'展开棋盘','hot'));
 if(f==='lv'){
 let j=s.levels.length,a=s.attr[j],i=s.team[j];
 return kicker('全员精进 · '+(j+1)+' / '+s.team.length)+row(pic(1,i,'110px')+`<div><h2>${D.heroes[i][0]}</h2><p>任选一项永久 +1，上限 3。</p></div>`)+buttons(stats.map((n,k)=>btn('grow.'+k,n+' '+a[k]+' → '+Math.min(3,a[k]+1),'brass',a[k]>=3)).join(''))
 }
 if(f==='map')return `<div class="split"><h3>${who()[0]}领路　${s.path.length+1} / 6</h3>${btn('tasks','查委托','compact')}</div>`+board()+(s.arc===2?law():"")+`<p class="small">${s.path.length?'可去任一已走地点上、下、左、右的新地点。':'点任一地点起步。建议先看委托，顺路取证。'}每轴本幕最多累积 ${limit()} 条。第六处之后即决战。</p>`+sub(`<strong>${statLine(attr())}</strong>　${D.omens[omen()][0]} · ${D.omens[omen()][1]}`)
 if(f==='event'){
 let [t,d]=ev();
 return `<div class="heading">${pic(4,s.site,'100%',2.65)}<div class="words">${kicker(D.places[s.site]+'　/　'+D.labels[at()]+'　/　'+who()[0])}<h2>${t}</h2></div></div>`+read(d)+`<div>${action(0)}${action(1)}</div>`+`<small>目标为技能旁数字。掷后若差 ${boost()} 点以内，可花 1 灯补救。失手增加 1 裂痕。</small>`
 }
 if(f==='roll'){
 let pass=r.total>=r.dc;
 return kicker((r.boss?h[3]:ev()[0])+' · '+who()[0])+`<h2>${r.title}</h2><div class="center sub"><span class="die">${'⚀⚁⚂⚃⚄⚅'[r.die-1]}</span>骰面 ${r.die}　+　修正（${sign(r.extra)}）<h1 class="${pass?'mi':'sun'}">${r.total} / ${r.dc}</h1>${calc(r)}</div>`+point(pass?'检定成功。':fixable()?'还差 '+(r.dc-r.total)+' 点。可花一盏灯，把结果变为成功。':s.lamp?'这次差距太大，灯也补不回来。':'灯已耗尽。')+(s.arc===1&&!s.used&&s.res[0]&&r.die<=3&&!pass?go('flip','照影 · 花 1 民心，翻至 '+(7-r.die),'brass'):'')+buttons((fixable()?btn('resolve.1','点灯 +'+boost()+' · 转为成功','brass'):'')+btn('resolve.0',pass?'收下胜果':'接受失手',fixable()?'':'hot'))
 }
 if(f==='prize'){
 let ok=r.pass;return kicker(D.places[s.site]+' · '+ev()[0])+`<h2>${ok?meters[r.m]+' +'+r.amount:'失手 · 裂痕 +1'}</h2>`+
 (ok?'<p>再取一项行动。</p>':'<p>可冒险多承受一点裂痕取证。裂痕到 13 时战役立即结束。</p>')+
 btn('prize.0',canLearn()?'取'+D.labels[at()]+' · 第'+nums[s.found[at()]]+'条'+(ok?'':'　裂痕再 +1'):D.labels[at()]+'已达本幕上限','full '+(ok?'brass':''),!canLearn())+
 (ok?btn('prize.1',s.dug?'本幕已掘宝':'掘宝 · 翻二留一','full',s.dug)+go('prize.2',s.lamp===6?'收队 · 灯已满':'休整 · 灯 +1',''):go('prize.3','收队 · 停止追查'))
 }
 if(f==='reveal')return kicker('封缄已启')+`<h2>${D.axes[at()]}？</h2>`+proof(at(),s.found[at()]-1)+buttons(btn('book.'+at(),'对照证词')+btn('onward','继续行程','hot'));
 if(f==='dig')return kicker('本幕宝藏')+'<h2>择一带走</h2>'+`<div class="two stack">${s.shop.slice(0,2).map((e,i)=>box(pic(5,e,'100%',1.7)+`<h3>${D.items[e][0]}</h3><p>${D.items[e][1]}</p><small>${D.items[e][2]}</small>`+(s.items.length<2?go('equip.'+i+'.0','装备','brass'):s.items.map((v,j)=>go('equip.'+i+'.'+j,'替换'+D.items[v][0],'')).join('')))).join('')}</div>`+go('equip.-1.0','两件都放回牌底','')
 if(f==='quest')return kicker('六地已毕')+'<h2>兑现一份委托</h2>'+offers().map(i=>btn('claim.'+i,`<b>${D.quests[i][0]} · ${qAward[D.quests[i][5]]}</b>${D.quests[i][4]}`,'choice')).join('')
 if(f==='threshold')return title(h[3])+(s.four?point('四角连航 · 民心、机枢各 +1'):'')+(q>=0?point(D.quests[q][0]+' · '+qAward[D.quests[q][5]]):'')+read(h[2])+sub('三人次轮流检定武、巧、心。过两项即胜，三项全过有额外奖励。少于两项只结算裂痕 +2。')+go('fight','迎战 · '+h[3])
 if(f==='duel'||f==='duelResult'){
 return kicker('决战 · '+h[3])+`<div class="three keep">${stats.map((t,i)=>sub(`<strong>${t} · ${duel[i]===1?'过':duel[i]===0?'失':'待'}</strong><br><small>${h[i+4]}</small>`)).join('')}</div>`+row(pic(1,hero,'100px')+`<div><h3>${who()[0]}</h3>${statLine(attr())}</div>`)+(f==='duel'?action(0):point(r.title+(r.pass?' · 成功':' · 失手')+'　当前通过 '+sum(duel)+' 项')+go('nextDuel',duel.length===3?'结算决战':'下一位'))
 }
 if(f==='vote')return kicker('议事 · '+battleSummary(sum(duel)))+`<h2>${h[7]}</h2>`+read('每人以角色身份陈述理由，再各自提交。多数决定，平票由'+who()[0]+'裁定。')+[0,1].map(j=>btn('vote.'+j,`<b>${j+1}　${h[8+2*j]}</b>${meters[j]} +2${s.act<5?'　下幕决战'+(j?'巧':'心')+' +1':''}`,'choice')).join('')+go('story','重读本幕','')
 if(f==='after')return title(h[8+2*s.choices.at(-1)])+read(h[9+2*s.choices.at(-1)])+(s.arc===0?law()+(s.cr&&s.res[1]>=2&&!s.used?go('anchor','沉锚 · 花 2 机枢，修复 2 裂','brass'):''):'')+point(net?'本幕已入行记。请等全员读完，再进入下一幕。':'这一幕已记入行记。可以在此歇息，或导出存档留待下次。')+buttons(btn('backup','管理存档')+btn('forward',s.act===5?'开庭终审':'前往第'+nums[s.act+1]+'幕','hot'))
 if(f==='trial')return trial()
 if(f==='end')return ending()
 throw Error('phase');
}

function names(a,i=s.marks[a]){return i<0?'尚未指认':D.dossiers[a][i][0]}
const goal='答对至少两问，且所选路线达到 28 点。三问全对、双轨各达 30 且两种议决各选至少两次，优先触发隐秘结局。';
function trial(){
 let done=!s.marks.includes(-1);
 return (net?point(link.locked?'已提交终审，等待全队。':'三项指认及路线分别计票。平票由领队裁定。提交后无法修改。'):'')+title('六封讣告 · 终审')+read('钟心认得最后碰过它的人。先各自说出推断，再把三项证据连成一段完整的供词。')+D.axes.map((x,a)=>btn('book.'+a,'<b>'+x+'？</b>'+names(a)+'　·　对照卷宗 →','choice')).join('')+point(goal)+`<div>民议 ${6-sum(s.choices)} 次　工议 ${sum(s.choices)} 次</div>`+buttons(meters.map((m,k)=>btn('confirm.'+k,'守'+m+' · '+s.res[k],k?'brass':'hot',!done)).join(''))
}
function ending(){
 let n=s.ending,e=D.epilogues[s.arc][n],f=s.trueIds.map((k,i)=>D.dossiers[i][k]),h=n===0;
 return title(e[0],5)+kicker(h?'裂痕已达十三 · 城破':e[2]+'　/　三问命中 '+s.solved+' 项')+(!h?sub(D.axes.map((a,i)=>`<p>${names(i)===f[i][0]?'✓':'×'}　${a}　<strong>${f[i][0]}</strong>　<small>指认 ${names(i)}</small></p>`).join(''))+read(f[0][2],'「'+f[1][2]+'我要救的是'+f[2][0]+'。'+f[2][2]+'」'):'')+read(e[1])+([0,1,5].includes(n)?point(e[2]):'')+`<h3>诸人后记</h3>${s.team.map(i=>sub(row(pic(1,i,'76px')+`<div class="half"><strong>${D.heroes[i][0]} · ${personal(i)?'偿愿':'未竟'}</strong><br>${D.heroes[i][personal(i)?7:8]}</div>`))).join('')}`+point('本局可获遗赠 · '+D.boons.filter((z,i)=>i&&unlocks()[i]).map(x=>x[0]).join('、')+'。下一次单人查案时可携一项。')+buttons(btn('archive','结局图鉴')+btn('log','回看行记')+btn('setup','换一局','hot'))
}
function book(a){
 tab=a;
 const n=s.found[a];pop('案牍 · '+D.axes[a]+'？',buttons(D.labels.map((v,k)=>btn('book.'+k,v+' '+s.found[k]+'/3',a===k?'sel':'')).join(''))+`<p class="small">只按痕迹推断。三行证据依次对应每张条目的三项特征。点击记录一项，再点取消。终审前可修改。</p>`+(n?range(n).map(p=>proof(a,p)).join(''):'<p>尚无案证。去标注「'+D.labels[a]+'」的地点调查。</p>')+`<div class="two stack">${D.dossiers[a].map(([name,e,z,t],i)=>btn('mark.'+a+'.'+i,row((a?'':pic(2,i,'66px'))+`<div class="half"><b>${s.marks[a]===i?'✓ ':''}${name}</b><br><small>${t}</small></div>`)+`<p style="margin-top:8px">${e}</p>`,'left '+(s.marks[a]===i?'sel':''),s.phase==='end')).join('')}</div>`+go('close','收好卷宗 · '+names(a),'brass'))
}
function roles(){
 pop('六封讣告',point('点自己的角色开封。私密部分可以保留，也可以用自己的话透露。全员合作，无内鬼。')+s.team.map((i,j)=>btn('private.'+i,row(pic(1,i,'66px')+`<div class="half"><b>${D.heroes[i][0]} · ${D.heroes[i][1]}</b>　${statLine(s.attr[j])}<br><small>${D.heroes[i][3]}</small></div>`),'full left')).join(''))
}
function privateRead(i){
 let h=D.heroes[i];pop(h[0]+' · 仅本人读',row(pic(1,i,'120px')+`<div class="half">${badge(h[1])}<h3>「${h[3]}」</h3></div>`)+read(h[4])+(s.act>=3?point('第四幕 · '+h[5]):point('第四幕解封后半段。'))+sub('私愿 · '+h[6]+'。只影响个人后记。')+go('roles','合上密卷','brass'))
}
function guide(){
 pop('一盏灯的时间学会',point(D.intro)+`<p>${D.case}</p>`+[
 ['一人到六人','各自联机，不需主持。每人一角，按入队顺序轮流领队。每次检定换一位，三人和六人局换幕时再前移一位。独行者全程掌舵。第一幕私读各自密卷，第四幕再读。每卷有一条专属规则，见本幕。可轮流朗读，分角色讨论。'],
 ['六幕 · 每幕六地','任选起点，再从任一已走地点向上下左右扩展。本幕地点不能重复。三份委托要在同一幕成功走完各自三处，决战前最多提交一份，每份限一次。每幕换天象，第三、五幕全员各升一项。'],
 ['掷骰和点灯','领队选一项行动。六面骰加领队属性、天象与宝物等修正，达到目标就过。掷后若能救回，可花 1 灯补 2 点，每骰至多一次。灯上限 6。探索失手加 1 裂痕，裂痕到 13 立即城破。'],
 ['搜证、掘宝或休整','探索成功先拿民心或机枢，从可用行动中选一。取当地对应的一条证据。或每幕一次翻两件宝物，全队共用两格，换下的放回牌底。或回 1 灯。失手可再加 1 裂痕强行取证。'],
 ['案证随局重洗','三轴各有六个候选。每轴在一二幕最多取得第一条，三四幕开放第二条，五六幕开放第三条。旧证可补。打开案牍比对特征，随时改指认。'],
 ['决战与议事','六地后依次检定武、巧、心，各换领队，不另计单骰裂痕。两胜回 1 灯，三胜再减 1 裂、双轨各加 1。险途胜不回灯。少于两胜加 2 裂。之后各自投票，平票由下一位领队决断。选项提升对应资源 2，且影响下幕决战。'],
 ['终审','第六幕结束选择三项指认与一条路线。'+goal+' 其他情况也有结局。第十三响后可带一份遗赠重开。'],
 ['长团存档',net?'房主务必保持在线。离线后用原浏览器的对局记录重连。个人行记和猜测保存在本机。':'自动存于当前浏览器。任意时刻可导出备份，开新局前建议先导出。新局会覆盖唯一的本地自动存档。请勿同时用多个标签页运行同一局。']
 ].map(([k,d])=>`<h3>${k}</h3><p>${d}</p>`).join('')+go('close','知道了','brass'))
}
function gallery(){
 pop('前世录 · '+archive.seen.length+' / 18',D.arcs.map((a,k)=>sub(kicker(a[0])+`<div class="two" style="margin-top:10px">${D.epilogues[k].map((e,j)=>`<span class="${archive.seen.includes(6*k+j)?'sun':'small'}">${archive.seen.includes(6*k+j)?e[0]:'◇ '+['城破','错判','人间','天工','隐秘','余烬'][j]}</span>`).join('')}</div>`)).join('')+'<h3>转世遗赠</h3>'+D.boons.map(([n,t,e],i)=>`<p><strong>${n}</strong>　${archive.keys[i]?'已解锁':t}　<small>${e}</small></p>`).join('')+go('close','收好','brass'))
}
function render(scroll=true){
 let game=screen==='game';
 if(screen==='home')app.innerHTML=home();
 else app.innerHTML=`<div class="wrap"><nav>${btn('home','悬京 · 第十三响','brand')}${row((game?btn('story','本幕')+btn('book.0','案牍')+btn('roles','角色')+btn('backup','存档'):'')+btn('help','规则'))}</nav>${!game?setup():`${warn?point('浏览器阻止了自动保存，离开前请导出存档。'):''}<div class="bar"><div>${D.arcs[s.arc][0]}　<strong>${nums[s.act]} · ${ch()[0]}</strong>　${badge(dif[s.diff])}</div><div class="row"><span class="mi">民心 <b>${s.res[0]}</b></span><span>机枢 <b>${s.res[1]}</b></span><span class="sun">灯 <b>${s.lamp}</b>/6</span><span class="fire">裂痕 <b>${s.cr}</b>/13</span></div></div><div class="game"><main class="panel flow">${scene()}</main>${side()}</div>`}</div>`
 if(scroll&&!net)window.scrollTo(0,0)
}
function dispatch(x){
 let [k,i,j]=x.split('.');i=+i;j=+j;
 if(net){
 if(k==='mark'){if(s.phase==='end'||s.phase==='trial'&&link.locked)return;play(x);save();render(false);return book(i)}
 if(link.allowed.includes(x)){closePop();return link.dispatch(x,{marks:[...s.marks]})}
 if(!['close','help','archive','roles','private','secret','book','tasks','story','log','confirm'].includes(k))return
 }
 if(k==='close'){closePop();return}
 if(k==='help')return guide();
 if(k==='archive')return gallery();
 if(k==='roles')return roles();
 if(k==='private'||k==='secret'){if(s.team.includes(i)&&(!net||s.team[link.position]===i))return privateRead(i);return}
 if(k==='book')return book(i);
 if(k==='tasks')return pop('委托 · 每幕最多结一份',point('同一幕内成功探索委托列出的三个地点。失败的委托下幕仍可再试。')+tasks());
 if(k==='story')return pop(ch()[0],title(ch()[0])+read(D.intro,D.case,ch()[1],...(['threshold','duel','duelResult','vote','after','trial','end'].includes(s.phase)?[ch()[2]]:[]))+law()+point('入戏一问 · '+D.talk[s.act])+sub(omenText())+go('close','回到棋盘','brass'))
 if(k==='log')return pop('行记 · '+(net?'仅自己可见':s.seed),`<textarea id="memo" maxlength="3000" placeholder="随手记下推理、承诺或怀疑的人…">${safe(raw.note)}</textarea>`+s.choices.map((m,i)=>sub(`<strong>${nums[i]} · ${D.chapters[s.arc][i][8+m*2]}</strong><p>${D.chapters[s.arc][i][9+m*2]}</p>`)).join('')+s.journal.map(e=>`<p class="small">${e}</p>`).join(''))
 if(k==='backup')return pop('战役存档',read(safe(raw.info))+point(warn?'当前无法自动保存。请下载备份。':'每一步已自动保存到当前浏览器。换设备或开始新案前请下载一份。')+go('download','导出当前局 · JSON','brass')+go('load','导入另一局','')+go('home','回到首页',''))
 if(k==='download')return download();
 if(k==='load')return pop('导入存档',point('读取本游戏导出的 JSON。验证成功会覆盖这台设备的当前进度。')+(raw?go('download','先备份当前局',''):'')+'<input id="file" type="file" accept=".json,application/json"><p id="error" class="fire"></p>')
 if(k==='confirm')return pop('落印后不能再改',read((net?'你的选票指认':'你们指认')+names(0)+'，以'+names(1)+'开启禁门，意图救下'+names(2)+'。','最后守住'+meters[i]+'，现有 '+s.res[i]+' 点。')+buttons(btn('close','再议')+btn('accuse.'+i,'落印 · 请钟作证','hot')))
 if(k==='start'&&raw&&!raw.end)return pop('开始新战役？',point('将替换未完的自动存档。可以先备份，日后导入续玩。')+buttons(btn('download','导出旧局')+btn('new','确认开局','hot')))
 closePop();
 if(k==='home')screen='home';
 else if(k==='resume'){recover(raw);screen='game'}
 else if(k==='setup'){cfg={team:[],seed:seed(),arc:-1,boon:0,diff:1,gift:0};screen='setup'}
 else if(k==='start'||k==='new'){
  let setup=[cfg.team,cfg.arc,Number(cfg.seed)||seed(),cfg.boon,cfg.gift,cfg.diff];init(...setup);raw={id:ID,setup,moves:[],note:''};screen='game';record()
 }
 else if(screen==='setup'){
  if(k==='hero'){if(cfg.team.includes(i))cfg.team=cfg.team.filter(t=>t!==i);else cfg.team=[i]}
  if(['arc','diff','boon'].includes(k))cfg[k]=i;
  if(k==='reroll')cfg.seed=seed();
  render(false);return
 }else if(screen==='game'){
  play(x);raw.moves.push(x);record();if(k==='mark'){render(false);book(i);return}
 }
 render()
}
function seed(){return 100000000+Math.floor(Math.random()*900000000)}
function play(x){
 let [k,i,j]=x.split('.');i=+i;j=+j;
 switch(k){
 case 'ready':ready();break;
 case 'grow':grow(i);break;
 case 'enter':enter(i);break;
 case 'roll':roll(i);break;
 case 'resolve':resolve(!!i);break;
 case 'prize':prize(i);break;
 case 'onward':onward();break;
 case 'equip':equip(i,j);break;
 case 'claim':claim(i);break;
 case 'anchor':anchor();break;
 case 'flip':flip();break;
 case 'fight':s.phase='duel';break;
 case 'nextDuel':nextDuel();break;
 case 'vote':vote(i);break;
 case 'forward':forward();break;
 case 'mark':if(s.phase!=='end'&&i>=0&&i<3&&j>=0&&j<6)s.marks[i]=s.marks[i]===j?-1:j;break;
 case 'accuse':accuse(i);break;
 default:throw Error('action')
 }}
function record(){
 raw.end=s.phase==='end';raw.info=D.arcs[s.arc][0]+' · 第'+nums[s.act]+'幕 · '+dif[s.diff]+' · '+s.team.length+'人 · 局号 '+s.seed;
 if(raw.end){
 archive.keys=unlocks().map((k,i)=>k||archive.keys[i]);let id=s.arc*6+s.ending;if(!archive.seen.includes(id))archive.seen.push(id)
 }
 raw.legacy=archive;save()
}
function recover(r){
 if(r.id!==ID||!Array.isArray(r.setup)||r.setup.length!==6||!Array.isArray(r.moves)||r.moves.length>30000||typeof r.note!=='string')throw Error('version');
 let [a,b,c,d,e,f]=r.setup;
 if(!Array.isArray(a)||!a.length||a.length!==new Set(a).size||!a.every(i=>range(6).includes(i))||![-1,0,1,2].includes(b)||!Number.isInteger(c)||c<=0||c>999999999||!range(4).includes(d)||!range(9).includes(e)||!range(3).includes(f))throw Error('setup');
 init(...r.setup);
 for(let x of r.moves){
 if(typeof x!=='string'||!(/^[a-zA-Z]+([.]-?[0-8]){0,2}$/).test(x))throw Error('move');play(x)
 }
 let z=scene()+side();if(/undefined|NaN/.test(z))throw Error('state')
}
function download(){
 let file=URL.createObjectURL(new Blob([JSON.stringify(raw)],{type:'application/json'})),a=globalThis.document.createElement('a');a.href=file;a.download='悬京-'+raw.setup[2]+'.json';globalThis.document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(file),10000)
}
listen('click',e=>{let b=e.target.closest('button[data-do]');if(b&&!b.disabled)dispatch(b.dataset.do)});
listen('input',e=>{
 let v=e.target.value;
 if(e.target.id==='memo'){raw.note=v;save()}
 if(e.target.id==='seed'){e.target.value=v.replace(/[^0-9]/g,'').slice(0,9);cfg.seed=e.target.value}
 if(e.target.id==='gift')cfg.gift=+v
})
listen('change',async e=>{
 let el=e.target;if(el.id!=='file'||!el.files.length)return;
 let before=s;
 try{
 let file=el.files[0];if(file.size>1000000)throw Error('size');
 let r=JSON.parse(await file.text());recover(r);
 let seen=range(18).filter(i=>archive.seen.includes(i)||r.legacy?.seen?.includes(i)),keys=archive.keys.map((v,i)=>!!v||r.legacy?.keys?.[i]===true);
 archive={keys,seen};raw={id:ID,moves:r.moves,setup:r.setup,note:r.note.slice(0,3000)};screen='game';record();closePop();render();note('已恢复战役')
 }catch(err){s=before;if($('#error'))$('#error').textContent='读取失败。请使用本版本导出的完整存档。'}
})
function update(next){
 link=next;if(stamp===tag(next))return;
 stamp=tag(next);const fresh=next.s,first=!raw||screen!=='game',local=first?get(key):null;
 const marks=first?(local?.marks||[-1,-1,-1]):s.marks;
 if(first)raw={note:String(local?.note||'').slice(0,3000)};
 if(fresh.phase==='end'||!first&&s.phase!==fresh.phase&&modal.open&&modal.querySelector?.('[data-do^="accuse."]'))closePop();
 s={...fresh,marks:fresh.phase==='end'||fresh.submitted?[...fresh.marks]:[...marks]};screen='game';
 if(s.phase==='end'){archive.keys=unlocks().map((k,i)=>k||archive.keys[i]);let id=s.arc*6+s.ending;if(!archive.seen.includes(id))archive.seen.push(id);save()}
 render(false)
}
if(net)update(link);else{
 if(opts.resume&&raw)try{recover(raw);screen='game'}catch{raw=null;screen='home'}
 render()
}
return {update,destroy(){abort.abort();clearTimeout(notice);closePop()}}
}
return {D,mount:instance,engine:state=>instance(null,{},state)};
})();

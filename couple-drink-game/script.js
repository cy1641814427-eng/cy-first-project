(function () {
  "use strict";

  const STORAGE_KEY = "cheers-and-hearts-game-v1";
  const moodNames = { light: "轻松", romantic: "心动", spicy: "刺激", mixed: "混合" };
  const penaltyNames = { drink: "喝一小口", water: "喝一口水", none: "小挑战" };

  const createCards = (category, entries) => entries.map((entry, index) => {
    const [level, type, target, text, score, punishment] = entry;
    return {
      id: `${category}-${String(index + 1).padStart(3, "0")}`,
      category,
      level,
      type,
      target,
      text,
      score,
      punishment
    };
  });

  const cardLibrary = {
    sweet: createCards("sweet", [
      ["light", "心动表达", "current", "说出对方最近让你觉得很贴心的一件小事。", "+1", "送对方一句真诚夸奖"],
      ["romantic", "回忆分享", "both", "一起选出你们最想重播的一次约会。", "+2", "牵手十秒"],
      ["romantic", "心动表达", "current", "认真看着对方，说出第一次心动的瞬间。", "+2", "说一句今天没说出口的话"],
      ["light", "暖心挑战", "current", "用三个词形容对方带给你的安全感。", "+1", "给对方一个拥抱"],
      ["romantic", "未来畅想", "both", "各说一件明年想一起完成的小事。", "+2", "约定一个实现日期"],
      ["light", "真心话", "current", "对方哪个生活习惯让你觉得可爱？", "+1", "模仿那个习惯一次"],
      ["romantic", "暖心挑战", "other", "为对方颁一个只属于 TA 的奖，并说明理由。", "+2", "发表十秒获奖感言"],
      ["light", "回忆分享", "both", "轮流说出初次见面时对彼此的第一印象。", "+1", "补充一个当时没说的细节"],
      ["romantic", "心动表达", "current", "完成句子：和你在一起以后，我变得更……", "+2", "握住对方的手说完"],
      ["light", "暖心挑战", "current", "用天气预报的口吻播报你们今天的感情天气。", "+1", "加一句明日预报"],
      ["romantic", "真心话", "current", "你最珍惜对方为你保留的哪一种耐心？", "+2", "向对方认真道谢"],
      ["light", "心动表达", "both", "同时说出最适合对方的一种颜色，并解释。", "+1", "答案不同也要夸对方一次"],
      ["romantic", "未来畅想", "current", "如果能安排一天完全属于你们，会怎么度过？", "+2", "选出最想实现的一项"],
      ["light", "暖心挑战", "other", "替对方整理一下衣领或头发，再说一句好看。", "+1", "接受对方的夸奖不许反驳"],
      ["romantic", "回忆分享", "current", "讲一个你意识到“我们真的很合拍”的瞬间。", "+2", "给那段回忆取个名字"],
      ["light", "真心话", "current", "对方做什么时最像一只可爱的小动物？", "+1", "演给对方看"],
      ["romantic", "心动表达", "both", "轮流说一句“谢谢你一直……”并补完它。", "+2", "拥抱十五秒"],
      ["light", "未来畅想", "both", "如果一起开一家小店，会卖什么、叫什么？", "+1", "现场想一句广告语"],
      ["romantic", "暖心挑战", "current", "闭上眼睛，让对方用一句话把你逗笑。", "+2", "失败就交换角色"],
      ["light", "回忆分享", "other", "请对方猜：你最喜欢你们哪一张合照？", "+1", "猜错就描述那张照片"],
      ["romantic", "真心话", "current", "你希望五年后的你们还保持哪个小习惯？", "+2", "当场约定继续保持"],
      ["light", "心动表达", "current", "不提外貌，夸对方一个你很欣赏的优点。", "+1", "再举一个真实例子"],
      ["romantic", "暖心挑战", "both", "额头轻轻靠在一起，安静十秒。", "+2", "相视一笑"],
      ["light", "真心话", "current", "最近哪一刻你特别想和对方分享？", "+1", "现在把细节讲完"],
      ["romantic", "未来畅想", "other", "让对方为你们设计一次理想周末。", "+2", "答应实现其中一项"],
      ["light", "回忆分享", "both", "各选一首能代表你们最近状态的歌。", "+1", "哼一句旋律"],
      ["romantic", "心动表达", "current", "说出一个对方可能不知道、但你一直很欣赏的细节。", "+2", "给这个细节一个温柔的名字"],
      ["romantic", "回忆分享", "both", "轮流讲出一件对方陪你度过低落时刻的小事。", "+2", "认真向彼此说声谢谢"],
      ["romantic", "未来畅想", "both", "如果把你们的未来画成一幅画，画面里会有什么？", "+2", "各补充一个画面细节"],
      ["romantic", "暖心挑战", "current", "用一句不超过十个字的话，让对方感到安心。", "+2", "对方可以把这句话收藏起来"],
      ["romantic", "心动表达", "other", "告诉当前玩家：TA 哪一次勇敢让你印象深刻？", "+2", "送给 TA 一次认真鼓掌"],
      ["romantic", "回忆分享", "current", "回忆一次普通却让你觉得很幸福的相处片段。", "+2", "说出当时最记得的声音或气味"],
      ["romantic", "未来畅想", "both", "各自说出一个想和对方慢慢养成的新习惯。", "+2", "选一个最容易开始的习惯"],
      ["romantic", "暖心挑战", "both", "闭上眼睛牵手十秒，再各说一个此刻的感受。", "+2", "任何人不舒服都可以改为击掌"],
      ["romantic", "真心话", "current", "什么时候你最能感受到对方站在你这一边？", "+2", "补充一句你希望如何回报"],
      ["romantic", "心动表达", "both", "轮流完成这句话：有你在，我更敢于……", "+2", "为对方的答案加油一次" ]
    ]),
    prank: createCards("prank", [
      ["light", "模仿挑战", "current", "模仿对方接电话时的语气，让 TA 猜是哪句话。", "+2", "猜不出就再夸张一倍"],
      ["light", "社死挑战", "current", "用新闻主播口吻播报对方今天最普通的一件事。", "+2", "加一段现场连线"],
      ["light", "恶搞挑战", "other", "给当前玩家设计一个新艺名，并解释走红原因。", "+1", "接下来两回合使用艺名"],
      ["spicy", "模仿挑战", "current", "模仿对方生气但又舍不得真凶的样子。", "+3", "由对方现场指导一次"],
      ["light", "社死挑战", "current", "把“我想吃夜宵”演成一段悲情偶像剧。", "+2", "加入十秒哭戏"],
      ["light", "恶搞挑战", "both", "石头剪刀布，输的人用机器人声音说三句话。", "+1", "赢的人指定三句话"],
      ["spicy", "反串挑战", "current", "交换身份，演出对方催你出门时的完整流程。", "+3", "被模仿者打相似度分"],
      ["light", "模仿挑战", "other", "模仿当前玩家拍照时最常用的姿势。", "+2", "两人用该姿势合影"],
      ["light", "社死挑战", "current", "对着空气发表一段“年度最佳对象”获奖感言。", "+2", "必须感谢一件家务"],
      ["spicy", "恶搞挑战", "current", "用霸道总裁语气请对方递一张纸巾。", "+3", "被笑场就重新来一次"],
      ["light", "模仿挑战", "both", "轮流模仿一种动物，对方五秒内猜名字。", "+1", "猜错的人再演一种"],
      ["light", "社死挑战", "current", "即兴唱出你们今天发生的事，至少四句。", "+2", "对方负责打拍子"],
      ["spicy", "角色扮演", "both", "假装你们是第一次相亲，用最离谱但真实的优点介绍自己。", "+3", "互相决定是否牵手成功"],
      ["light", "恶搞挑战", "other", "给当前玩家规定一个口头禅，持续到下一回合。", "+1", "忘记说就做一个鬼脸"],
      ["light", "模仿挑战", "current", "用对方的语气介绍你手边的一件普通物品。", "+2", "必须加入一个经典动作"],
      ["spicy", "社死挑战", "current", "对着对方表演十五秒无音乐女团或男团舞。", "+3", "对方负责喊应援"],
      ["light", "恶搞挑战", "both", "同时做一个自认为最帅或最美的表情，坚持五秒。", "+1", "先笑的人要再坚持五秒"],
      ["light", "社死挑战", "current", "用纪录片旁白介绍对方正在坐着这件事。", "+2", "加入一句专家点评"],
      ["spicy", "模仿挑战", "other", "模仿当前玩家撒娇的样子，不像也要演完。", "+3", "当前玩家亲自示范"],
      ["light", "恶搞挑战", "current", "假装自己是客服，礼貌处理对方提出的“抱抱投诉”。", "+2", "给出现场补偿方案"],
      ["light", "社死挑战", "current", "为对方即兴拍一支五秒空气广告，不使用手机。", "+2", "补一句洗脑广告词"],
      ["spicy", "角色扮演", "both", "一个演迷路游客，一个演过度热情导游，对话三轮。", "+3", "必须推荐家里一个景点"],
      ["light", "模仿挑战", "current", "模仿对方发现外卖到了时的第一反应。", "+1", "让对方评出还原度"],
      ["light", "恶搞挑战", "other", "替当前玩家选一个表情，要求保持到题目读完。", "+1", "笑场就交换角色"],
      ["spicy", "社死挑战", "current", "把对方名字编进一句土味但健康的广告口号。", "+3", "用三种语气念一遍"],
      ["light", "模仿挑战", "both", "背对背模仿彼此走路，数到三同时转身。", "+2", "互相打分但不许低于五分"],
      ["light", "恶搞挑战", "current", "用古装剧口吻申请去拿一杯水。", "+1", "对方用皇帝口吻批准"],
      ["spicy", "社死挑战", "other", "请对方为当前玩家主持一场十秒个人演唱会开幕式。", "+3", "当前玩家必须谢幕"],
      ["light", "模仿挑战", "current", "只用肢体动作演出“周一早上起床”。", "+2", "对方猜中才算完成"],
      ["light", "恶搞挑战", "both", "互相起一个菜名，并说明对方为什么像这道菜。", "+1", "不能使用负面评价"],
      ["spicy", "角色扮演", "current", "扮演一位严肃法官，宣判对方“可爱过量”。", "+3", "给出一项温柔刑罚"],
      ["light", "社死挑战", "current", "用体育解说口吻描述自己走三步再坐下。", "+2", "加入一次慢动作回放"],
      ["light", "模仿挑战", "other", "模仿当前玩家点餐时纠结的样子。", "+2", "当前玩家承认一个细节"],
      ["spicy", "恶搞挑战", "both", "轮流说冷笑话，先笑的人要为对方鼓掌十秒。", "+3", "平局就一起鼓掌"],
      ["light", "社死挑战", "current", "把自己的名字念成电影预告片标题。", "+2", "再补一句上映宣传语"],
      ["light", "模仿挑战", "current", "模仿对方看到打折信息时的表情和动作。", "+1", "对方公布真实还原度" ]
    ]),
    quiz: createCards("quiz", [
      ["light", "默契测试", "both", "数到三，同时说出最想一起吃的夜宵。", "+2", "不同答案就各自推荐一次"],
      ["romantic", "默契测试", "both", "同时说出你们第一次正式约会的地点。", "+2", "答案不同就一起复盘"],
      ["light", "默契测试", "other", "猜当前玩家最近最想买但没买的东西。", "+2", "猜错就听对方讲原因"],
      ["spicy", "默契测试", "both", "同时指出两人中更容易吃醋的人。", "+3", "答案不同时各自举例"],
      ["light", "二选一", "both", "同时选择：宅家看电影，还是临时出门散步？", "+1", "不同答案就石头剪刀布"],
      ["romantic", "默契测试", "current", "猜对方最喜欢你叫 TA 的哪个昵称。", "+2", "猜错就现场学习"],
      ["light", "快速问答", "both", "十秒内轮流说出三样对方喜欢的食物。", "+2", "少一个就补一句夸奖"],
      ["spicy", "默契测试", "other", "猜当前玩家最受不了你哪种拖延行为。", "+3", "猜完让对方公布答案"],
      ["light", "默契测试", "both", "同时用手比出对方今天心情的分数，满分十分。", "+2", "差三分以上就聊一分钟"],
      ["romantic", "回忆测试", "current", "说出对方第一次送你的礼物或惊喜。", "+2", "想不起就听对方讲故事"],
      ["light", "快速问答", "other", "五秒内说出当前玩家常用的三个表情。", "+1", "少一个就模仿一个表情"],
      ["spicy", "二选一", "both", "同时选择：甜言蜜语，还是实际行动？", "+3", "答案不同就解释各自需求"],
      ["light", "默契测试", "both", "同时说出家里最常找不到的一件东西。", "+1", "不同答案就一起笑一笑"],
      ["romantic", "默契测试", "other", "猜当前玩家心中最理想的纪念日安排。", "+2", "猜错就记下正确答案"],
      ["light", "快速问答", "current", "十秒内说出对方三个不会轻易妥协的原则。", "+2", "由对方确认答案"],
      ["spicy", "默契测试", "both", "同时指出吵架后更可能先求和的人。", "+3", "答案不同时说明期待"],
      ["light", "二选一", "both", "同时选择：早餐吃甜的还是咸的？", "+1", "不同答案就互相安利"],
      ["romantic", "回忆测试", "both", "各自写在手心：你们认识的月份，再同时展示。", "+2", "不一致就查证后拥抱"],
      ["light", "默契测试", "other", "猜当前玩家手机里最多的是哪类照片。", "+1", "猜错就让对方描述答案"],
      ["spicy", "快速问答", "current", "说出对方在压力大时最需要的两种支持。", "+3", "让对方补充正确答案"],
      ["light", "默契测试", "both", "同时说出最适合你们一起养的动物。", "+2", "答案不同就分别取名"],
      ["romantic", "二选一", "both", "同时选择：一起看日出，还是一起看夜景？", "+2", "选中同项就约入愿望清单"],
      ["light", "快速问答", "other", "五秒内说出当前玩家最常挂在嘴边的一句话。", "+1", "猜错就接受本人示范"],
      ["spicy", "默契测试", "current", "猜对方最希望你主动做的一件小事。", "+3", "猜完认真听真实答案"],
      ["light", "默契测试", "both", "闭眼同时伸手，比出你们理想周末的起床时间。", "+2", "相差两小时就各自辩护"],
      ["romantic", "回忆测试", "other", "猜当前玩家保存最久的一件与你有关的物品。", "+2", "猜错就听物品故事"],
      ["light", "二选一", "both", "同时选择：计划周全的旅行，还是说走就走？", "+1", "不同答案就设计折中方案"],
      ["spicy", "默契测试", "both", "同时说出最近最需要一起改善的一个生活习惯。", "+3", "答案不同也各自认真听完"],
      ["light", "快速问答", "current", "十秒内说出对方最擅长的三件小事。", "+2", "少一个就补一条现场发现"],
      ["romantic", "默契测试", "both", "同时说出最想和对方再去一次的地方。", "+2", "答案相同就加入下次计划" ]
    ]),
    judge: createCards("judge", [
      ["light", "情侣审判", "both", "审判：谁更容易说“随便”却否定所有选项？", "+2", "被判者下次负责给三个选项"],
      ["spicy", "情侣审判", "both", "审判：谁在吵架时更爱翻旧账？只讨论行为，不贴标签。", "+3", "被判者说一个改进方法"],
      ["light", "情侣审判", "both", "审判：谁占用被子的面积更大？", "+1", "被判者表演无辜五秒"],
      ["romantic", "温柔审判", "current", "请对方审判：你最近是否忽略了某个小需求？", "+2", "认真听完不反驳"],
      ["light", "情侣审判", "both", "审判：谁发消息更容易只回一个表情？", "+1", "被判者用完整句夸对方"],
      ["spicy", "情侣审判", "both", "审判：谁更擅长假装“我没生气”？", "+3", "被判者演示真实表达方式"],
      ["light", "证人发言", "other", "请对方列举当前玩家最可爱的两项“罪证”。", "+2", "当前玩家必须接受判决"],
      ["romantic", "温柔审判", "both", "审判：最近谁更需要被照顾？", "+2", "另一方提出一个实际行动"],
      ["light", "情侣审判", "both", "审判：谁更可能偷偷吃掉最后一口零食？", "+1", "被判者承诺下次先问"],
      ["spicy", "情侣审判", "current", "让对方指出你沟通时最容易让人误解的一点。", "+3", "复述一遍确保理解"],
      ["light", "情侣审判", "both", "审判：谁准备出门花的时间更久？", "+1", "被判者为自己辩护十秒"],
      ["romantic", "温柔审判", "current", "审判自己：最近一次应该道歉却没说出口的事是什么？", "+2", "愿意的话现在说出来"],
      ["light", "情侣审判", "both", "审判：谁更容易把遥控器或手机随手乱放？", "+1", "被判者负责下次寻找"],
      ["spicy", "情侣审判", "both", "审判：两人谁更需要学习直接表达需求？", "+3", "各自示范一句直接表达"],
      ["light", "辩护挑战", "current", "为“周末赖床是合理的”进行十五秒辩护。", "+2", "对方给出最终判决"],
      ["romantic", "温柔审判", "other", "请对方判定：当前玩家最值得被肯定的改变是什么？", "+2", "当前玩家认真说谢谢"],
      ["light", "情侣审判", "both", "审判：谁购物时更容易临时改变主意？", "+1", "被判者公布最近一次案例"],
      ["spicy", "证人发言", "current", "举证对方一次嘴硬心软的真实事件。", "+3", "对方有一次申诉机会"],
      ["light", "情侣审判", "both", "审判：谁更常把“马上”说成半小时后？", "+1", "被判者以后给真实时间"],
      ["romantic", "温柔审判", "both", "审判：最近谁给这段关系制造了更多小惊喜？", "+2", "另一方补上一句感谢"],
      ["light", "情侣审判", "both", "审判：谁看电影更容易中途问剧情？", "+1", "被判者负责下次准备零食"],
      ["spicy", "情侣审判", "current", "请对方指出你最容易逃避讨论的一类话题。", "+3", "约定一个合适的沟通时间"],
      ["light", "辩护挑战", "other", "让对方替当前玩家的一个奇怪小习惯进行辩护。", "+2", "辩护成功就保留该习惯"],
      ["romantic", "温柔审判", "both", "审判：谁更会记住对方随口提过的小事？", "+2", "分享一条记住的细节"],
      ["light", "情侣审判", "both", "审判：谁拍合照时更容易要求重拍？", "+1", "被判者摆一个满意姿势"],
      ["spicy", "情侣审判", "both", "审判：出现分歧时，谁更需要先冷静再沟通？", "+3", "一起约定暂停暗号"],
      ["light", "证人发言", "current", "列出对方今天值得表扬的三条证据。", "+2", "证据不足就现场观察一条"],
      ["romantic", "终审判决", "both", "共同宣判：你们最应该继续坚持的相处原则是什么？", "+3", "击掌确认判决生效" ]
    ]),
    drink: createCards("drink", [
      ["light", "轻松选择", "current", "说出一种你一直想尝试的新饮品。", "+1", "可选择喝水一口或跳过"],
      ["light", "碰杯问题", "both", "为今天一件值得开心的小事碰杯。", "+1", "任何饮品都可以"],
      ["romantic", "碰杯祝福", "current", "说一句给你们未来的祝福，再与对方碰杯。", "+2", "可用水或空杯完成"],
      ["spicy", "坦白选择", "current", "回答：最近一次口是心非是什么时候？", "+3", "不想回答可喝水一口或跳过"],
      ["light", "饮品竞猜", "other", "猜当前玩家此刻最想喝的饮品。", "+1", "猜错就为对方倒水"],
      ["romantic", "温柔补给", "other", "提醒当前玩家喝一口水，并说一句关心的话。", "+2", "没有水则口头提醒即可"],
      ["light", "碰杯问题", "both", "同时说出今天最值得庆祝的一件小事。", "+1", "答案不同就庆祝两件"],
      ["spicy", "坦白选择", "current", "说出你最近最需要被理解的一种情绪。", "+3", "不回答可选择喝水或跳过"],
      ["light", "节奏挑战", "both", "轻碰杯沿三次，创造一个专属碰杯节奏。", "+1", "没有杯子就击掌代替"],
      ["romantic", "碰杯祝福", "both", "各说一句“希望你明天……”再碰杯。", "+2", "任何无酒精饮品均可"],
      ["light", "饮品故事", "current", "哪一种饮品最像对方？说明理由。", "+1", "理由必须友善"],
      ["spicy", "坦白选择", "other", "请对方猜你最想听到的一句安慰。", "+3", "猜错就由你公布答案"],
      ["light", "补水事件", "both", "暂停十秒，两个人都补充一点水分。", "+1", "可直接跳过"],
      ["romantic", "碰杯回忆", "current", "讲一次你们一起吃饭时的有趣回忆。", "+2", "用水碰杯收尾"],
      ["light", "轻松选择", "current", "二选一：甜饮还是清爽饮品？", "+1", "让对方推荐一种"],
      ["spicy", "坦白选择", "both", "各说一个希望对方少熬夜的理由。", "+3", "一起喝水而非酒精"],
      ["light", "碰杯问题", "other", "请对方为当前玩家今天的状态取一个饮品名。", "+1", "当前玩家给新品打分"],
      ["romantic", "温柔补给", "current", "为对方递水，并问一句今天累不累。", "+2", "没有水就给一个拥抱"],
      ["light", "节奏挑战", "both", "不用杯子，用击掌设计一个三拍庆祝动作。", "+1", "失败就慢速再来一次"],
      ["spicy", "安全事件", "both", "今晚的隐藏规则：不拼酒、不劝酒、不舒服就停。一起确认。", "+3", "确认后用击掌代替碰杯" ]
    ]),
    lucky: createCards("lucky", [
      ["light", "幸运事件", "current", "获得一次免惩罚券。请玩家自行记录，可在本局之后使用。", "+2", "使用时请主动告诉对方"],
      ["light", "隐藏事件", "both", "本回合没有任务：一起休息十五秒。", "+1", "无需惩罚"],
      ["romantic", "幸运事件", "current", "指定对方说一句只属于你的夸奖。", "+2", "对方可以先想十秒"],
      ["spicy", "反转事件", "other", "反转：请玩家自行交换本回合执行者。", "+3", "对方仍可自由跳过"],
      ["light", "隐藏事件", "current", "获得一次“撤回权”。请玩家现在自行决定是否撤回一句玩笑并重新表达。", "+2", "无需惩罚"],
      ["romantic", "幸运事件", "both", "趣味积分：请玩家各自手动记一分，并互相击掌。", "+2", "无需惩罚"],
      ["light", "反转事件", "current", "反转：请玩家自行决定把下一张牌交给哪一方完成。", "+2", "对方仍可跳过"],
      ["spicy", "隐藏事件", "both", "安静挑战：请玩家自行遵守，下一回合开始前只用表情交流。", "+3", "笑场也算完成"],
      ["light", "幸运事件", "other", "请对方为当前玩家选择一个幸运昵称，并自行使用一回合。", "+1", "昵称仅持续一回合"],
      ["romantic", "隐藏事件", "current", "偷偷想一个优点，三秒后直接告诉对方。", "+2", "无需惩罚"],
      ["light", "反转事件", "both", "趣味计分：请玩家自行判断谁笑得更开心，并为 TA 记一分。", "+2", "平局则共同得分"],
      ["spicy", "幸运事件", "current", "获得一次提问权。请玩家现在自行提问，对方可选择回答或跳过。", "+3", "不得追问被跳过的问题"],
      ["light", "隐藏事件", "both", "同步事件：数到三，同时做一个庆祝动作。", "+1", "不同动作也算完成"],
      ["romantic", "反转事件", "other", "反转：让对方决定给你拥抱、夸奖或击掌。", "+2", "尊重对方选择"],
      ["light", "幸运事件", "current", "获得一次合演机会。请玩家自行记住，在下一次模仿挑战时邀请对方。", "+2", "无需惩罚"],
      ["spicy", "隐藏事件", "both", "秘密任务：请玩家自行遵守，接下来一回合不能说“随便”。", "+3", "说了就立刻给出真实选择"],
      ["light", "反转事件", "current", "反转：你不用答题，但要替对方认真鼓掌五秒。", "+1", "无需惩罚"],
      ["romantic", "幸运事件", "both", "开启回忆加成：一起说出一件今天的新回忆。", "+2", "给回忆取一个标题"],
      ["light", "隐藏事件", "other", "让对方闭眼，你用一种声音提示自己的位置。", "+1", "确保周围安全"],
      ["spicy", "反转事件", "both", "角色反转：请玩家自行执行，下一题先猜对方的回答再公布答案。", "+3", "猜错也不受罚"],
      ["light", "幸运事件", "current", "获得十秒思考加时。请玩家自行记录，并在需要时主动使用。", "+1", "无需惩罚"],
      ["romantic", "隐藏事件", "both", "心动暂停：互相看着对方，谁先笑谁先说喜欢。", "+2", "两人都笑则一起得分"],
      ["light", "反转事件", "other", "反转：对方可以替你完成这一回合的庆祝动作。", "+1", "也可以选择一起完成"],
      ["spicy", "幸运事件", "current", "获得一次审判豁免。请玩家自行记录，使用时可以说明原因。", "+3", "不想解释可直接跳过"],
      ["light", "隐藏事件", "both", "彩蛋：找到房间里同一种颜色的两件物品。", "+1", "十秒内找不到就公布最喜欢的颜色"],
      ["romantic", "反转事件", "current", "反转：把“我希望你……”改成“我们可以一起……”。", "+2", "完成一次积极表达"],
      ["light", "幸运事件", "both", "共同获得一次重抽机会。请玩家自行记录，可立即使用或保留。", "+2", "使用时请主动说明"],
      ["spicy", "隐藏事件", "current", "秘密身份：请玩家自行遵守，下一回合用侦探口吻说话。", "+3", "忘记身份就做一个侦探姿势" ]
    ]),
    hell: createCards("hell", [
      ["spicy", "社死挑战", "current", "站起来走一段三步红毯，并向唯一观众挥手。", "+4", "可改为坐着完成手势"],
      ["spicy", "模仿挑战", "current", "连续模仿对方开心、困倦、假装生气三种状态。", "+4", "对方猜中两种即可"],
      ["spicy", "地狱默契", "both", "同时说出最近一次争论的主题，再各用一句话总结。", "+4", "只谈事情，不攻击对方"],
      ["spicy", "社死挑战", "other", "请对方为当前玩家举行一场夸张的粉丝见面会。", "+4", "当前玩家必须签空气名"],
      ["spicy", "反转挑战", "current", "先表演你以为对方会怎么撒娇，再由对方示范正版。", "+4", "两人互换角色再演一次"],
      ["spicy", "情侣审判", "both", "终极审判：谁更常在“没事”和“有事”之间反复横跳？", "+4", "被判者练习一句明确表达"],
      ["spicy", "社死挑战", "current", "用歌剧唱腔唱出“我去拿个充电器”。", "+4", "可用任意夸张曲调代替"],
      ["spicy", "模仿挑战", "other", "模仿当前玩家发现自己迟到时的完整反应。", "+4", "当前玩家补充遗漏细节"],
      ["spicy", "隐藏事件", "both", "接下来两回合，每句话前都要先说“报告”。", "+4", "忘记时做一个敬礼动作"],
      ["spicy", "社死挑战", "current", "把一段普通自我介绍演成超级英雄登场。", "+4", "加入专属英雄动作"],
      ["spicy", "地狱默契", "both", "同时写下对方最想改掉你的一个小毛病，再展示。", "+4", "不同答案就各自倾听解释"],
      ["spicy", "反转挑战", "other", "对方出一个简单动作，当前玩家必须反方向镜像模仿。", "+4", "失败可降速重来"],
      ["spicy", "情侣审判", "current", "用一句话承认自己在关系里最常犯的“小迷糊”。", "+4", "补充一个改善办法"],
      ["spicy", "社死挑战", "both", "一起拍手打拍子，把彼此昵称编成四句说唱。", "+4", "押不上韵也要完成"],
      ["spicy", "模仿挑战", "current", "模仿对方网购前说服自己的三个步骤。", "+4", "对方评出最像的一步"],
      ["spicy", "隐藏事件", "current", "下一回合你只能用问题回答问题。", "+4", "说成陈述句就做一个问号姿势"],
      ["spicy", "社死挑战", "other", "请对方用夸张旁白介绍当前玩家从沙发起身。", "+4", "必须加入慢动作解说"],
      ["spicy", "地狱默契", "both", "同时指出两人中更需要提高家务主动性的人。", "+4", "共同定一个可执行小任务"],
      ["spicy", "反转挑战", "current", "你出题，却要先自己完成：表演五秒得意舞步。", "+4", "可以邀请对方一起跳"],
      ["spicy", "情侣审判", "both", "审判：谁最容易在选餐厅时陷入无限循环？", "+4", "被判者下次直接给出首选"],
      ["spicy", "社死挑战", "current", "用幼儿园老师语气教对方如何正确拥抱。", "+4", "最后示范一个双方同意的拥抱"],
      ["spicy", "模仿挑战", "both", "同时模仿对方被夸时的反应，坚持五秒。", "+4", "先笑的人先夸对方"],
      ["spicy", "隐藏事件", "other", "对方获得遥控权：指定当前玩家用慢速或快进语速说下一句话。", "+4", "内容由当前玩家决定"],
      ["spicy", "社死挑战", "current", "假装正在直播，向观众推荐“和对方约会”的三个理由。", "+4", "结尾要说感谢关注"],
      ["spicy", "地狱默契", "both", "同时说出最容易让你们忘记时间的一件事。", "+4", "答案不同就互相体验一次"],
      ["spicy", "反转挑战", "other", "对方说一句日常台词，当前玩家把它演成悬疑片。", "+4", "必须加入一个转身"],
      ["spicy", "情侣审判", "both", "审判：谁更会嘴上拒绝、身体却诚实地帮忙？", "+4", "被判者接受“嘴硬心软奖”"],
      ["spicy", "模仿挑战", "current", "演出对方收到快递、拆开快递、发现不合适的全过程。", "+4", "对方给三个阶段分别打分"],
      ["spicy", "隐藏事件", "both", "本回合进入静音模式：只用动作表达“我想吃点东西”。", "+4", "互相猜中即完成"],
      ["spicy", "终极反转", "both", "反转结局：不用挑战，各自说一句今晚最喜欢对方的时刻。", "+5", "无需惩罚"],
      ["spicy", "社死挑战", "current", "用颁奖礼语气感谢对方忍受自己的一个小习惯。", "+4", "对方发表获奖回应"],
      ["spicy", "模仿挑战", "other", "请对方模仿当前玩家说“我真的马上就好”的样子。", "+4", "当前玩家公布真实平均时长" ]
    ])
  };

  const cards = Object.values(cardLibrary).flat();
  const SPECIAL_EVENT_CHANCE = 0.6;
  const specialEvents = [
    { id: "lucky-protection", type: "lucky", name: "幸运保护", message: "免除下一次惩罚", effect: "penaltyShield" },
    { id: "reverse-identity", type: "reverse", name: "身份交换", message: "下一轮双方交换任务", effect: "reverseNext" },
    { id: "buff-double-score", type: "buff", name: "情侣默契", message: "下一题完成可获得双倍积分", effect: "doubleScore" },
    { id: "lucky-king", type: "lucky", name: "国王时间", message: "当前玩家可指定下一轮挑战的执行者", effect: "kingNext" },
    { id: "lucky-skip", type: "lucky", name: "勇气保护", message: "下一次跳过仍可获得参与分", effect: "skipShield" },
    { id: "buff-streak", type: "buff", name: "默契续航", message: "下一次未完成不会中断连续记录", effect: "streakShield" },
    { id: "buff-boost", type: "buff", name: "心动加速", message: "下一题完成可累计两次连续完成", effect: "streakBoost" },
    { id: "reverse-duo", type: "reverse", name: "双人回合", message: "下一轮改为两人共同完成", effect: "duoNext" }
  ];
  const interactionChallenges = [
    { type: "模仿挑战", text: "模仿对方最常说的一句话，让 TA 猜出来。" },
    { type: "模仿挑战", text: "模仿对方收到外卖时的第一反应。" },
    { type: "夸奖挑战", text: "不提外貌，认真夸对方一个优点。" },
    { type: "夸奖挑战", text: "说出对方今天最值得表扬的一件事。" },
    { type: "搞笑动作", text: "做一个自认为最帅或最美的定格动作，坚持五秒。" },
    { type: "搞笑动作", text: "用慢动作演出从座位上站起来。" },
    { type: "情侣互动", text: "和对方击掌三次，并设计最后一个专属动作。" },
    { type: "情侣互动", text: "给对方一个双方都舒服的拥抱，或用击掌代替。" },
    { type: "模仿挑战", text: "用新闻主播口吻介绍对方正在做的事。" },
    { type: "夸奖挑战", text: "用三个词形容对方带给你的快乐。" },
    { type: "搞笑动作", text: "用机器人语气说一句“下一题我准备好了”。" },
    { type: "情侣互动", text: "轮流说一句谢谢对方的小事。" }
  ];

  const state = {
    screen: "home",
    setupStep: 0,
    config: null,
    round: 1,
    currentPlayer: 0,
    currentCard: null,
    usedIds: [],
    history: [],
    loveScore: 100,
    streak: 0,
    maxStreak: 0,
    buffCount: 0,
    specialEventHistory: [],
    lastSpecialEventId: null,
    activeEffects: {
      penaltyShield: false,
      reverseNext: false,
      doubleScore: false,
      kingNext: false,
      kingPlayer: null,
      skipShield: false,
      streakShield: false,
      streakBoost: false,
      duoNext: false
    }
  };

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  const screens = $$(".screen");

  function showScreen(name) {
    screens.forEach((screen) => screen.classList.toggle("is-active", screen.id === `${name}-screen`));
    state.screen = name;
    window.scrollTo({ top: 0, behavior: "smooth" });
    const activeScreen = $(`#${name}-screen`);
    const heading = activeScreen.querySelector("h1, h2");
    if (heading) window.setTimeout(() => heading.focus({ preventScroll: true }), 50);
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  function getSavedGame() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch (_) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
  }

  function saveGame() {
    if (!state.config || state.screen === "summary") return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      config: state.config,
      round: state.round,
      currentPlayer: state.currentPlayer,
      currentCard: state.currentCard,
      usedIds: state.usedIds,
      history: state.history,
      loveScore: state.loveScore,
      streak: state.streak,
      maxStreak: state.maxStreak,
      buffCount: state.buffCount,
      specialEventHistory: state.specialEventHistory,
      lastSpecialEventId: state.lastSpecialEventId,
      activeEffects: state.activeEffects
    }));
  }

  function clearGame() {
    localStorage.removeItem(STORAGE_KEY);
    $("#continue-button").classList.add("is-hidden");
  }

  function updateContinueButton() {
    $("#continue-button").classList.toggle("is-hidden", !getSavedGame());
  }

  function updateSetupStep(nextStep) {
    state.setupStep = nextStep;
    $$(".setup-step").forEach((step, index) => step.classList.toggle("is-active", index === nextStep));
    $$(".step-dots span").forEach((dot, index) => dot.classList.toggle("is-current", index === nextStep));
    $(".step-dots").setAttribute("aria-label", `设置进度：第 ${nextStep + 1} 步，共 3 步`);
    $("#setup-screen").setAttribute("aria-labelledby", `setup-title-${nextStep + 1}`);
    $("#previous-step").classList.toggle("is-hidden", nextStep === 0);
    $("#next-step").innerHTML = nextStep === 2 ? "开始游戏 <span aria-hidden=\"true\">♥</span>" : "下一步 <span aria-hidden=\"true\">→</span>";
    const focusTarget = $(`#setup-title-${nextStep + 1}`);
    if (focusTarget) window.setTimeout(() => focusTarget.focus(), 50);
  }

  function validateNames() {
    let valid = true;
    ["one", "two"].forEach((key) => {
      const input = $(`#player-${key}`);
      const error = $(`#player-${key}-error`);
      if (!input.value.trim()) {
        error.textContent = "请写下一个名字。";
        input.setAttribute("aria-invalid", "true");
        input.setAttribute("aria-describedby", error.id);
        valid = false;
      } else {
        error.textContent = "";
        input.removeAttribute("aria-invalid");
      }
    });
    if (!valid) $("#player-one").focus();
    return valid;
  }

  function readConfig() {
    const data = new FormData($("#setup-form"));
    return {
      players: [data.get("playerOne").trim(), data.get("playerTwo").trim()],
      mood: data.get("mood"),
      drinkMode: data.get("drinkMode"),
      rounds: Number(data.get("rounds"))
    };
  }

  function resetState(config) {
    Object.assign(state, {
      config,
      round: 1,
      currentPlayer: 0,
      currentCard: null,
      usedIds: [],
      history: [],
      loveScore: 100,
      streak: 0,
      maxStreak: 0,
      buffCount: 0,
      specialEventHistory: [],
      lastSpecialEventId: null,
      activeEffects: {
        penaltyShield: false,
        reverseNext: false,
        doubleScore: false,
        kingNext: false,
        kingPlayer: null,
        skipShield: false,
        streakShield: false,
        streakBoost: false,
        duoNext: false
      }
    });
  }

  function startGame() {
    if (!$("#consent").checked) {
      $("#consent-error").textContent = "请双方确认后再开始。";
      $("#consent").focus();
      return;
    }
    $("#consent-error").textContent = "";
    resetState(readConfig());
    showScreen("game");
    renderGame();
    saveGame();
  }

  function resumeSavedGame() {
    const saved = getSavedGame();
    if (!saved || !saved.config) {
      updateContinueButton();
      showToast("没有找到可继续的游戏");
      return;
    }
    Object.assign(state, saved);
    state.loveScore = calculateLoveScore();
    state.streak ??= 0;
    state.maxStreak ??= 0;
    state.buffCount ??= Math.floor(state.maxStreak / 3);
    state.specialEventHistory ??= [];
    state.lastSpecialEventId ??= state.specialEventHistory.at(-1)?.id ?? null;
    state.activeEffects = {
      penaltyShield: false,
      reverseNext: false,
      doubleScore: false,
      kingNext: false,
      kingPlayer: null,
      skipShield: false,
      streakShield: false,
      streakBoost: false,
      duoNext: false,
      ...state.activeEffects
    };
    showScreen("game");
    renderGame();
  }

  function eligibleCards() {
    const pool = cards.filter((card) => state.config.mood === "mixed" || card.level === state.config.mood);
    const unused = pool.filter((card) => !state.usedIds.includes(card.id));
    if (unused.length) return unused;
    state.usedIds = [];
    showToast("题库已玩一轮，开始新的循环");
    return pool;
  }

  function pickCard() {
    const pool = eligibleCards();
    const card = pool[Math.floor(Math.random() * pool.length)];
    state.currentCard = card;
    state.usedIds.push(card.id);
    renderCard(true);
    saveGame();
  }

  function targetText(card) {
    const current = state.config.players[state.currentPlayer];
    const other = state.config.players[1 - state.currentPlayer];
    if (state.activeEffects.kingNext) {
      const king = state.config.players[state.activeEffects.kingPlayer];
      return `由 ${king} 指定本轮执行者`;
    }
    if (state.activeEffects.duoNext) return `${current} 和 ${other} 一起完成`;
    if (card.target === "both") return `${current} 和 ${other} 一起完成`;
    if (card.target === "other") return `由 ${other} 完成`;
    return `由 ${current} 完成`;
  }

  function renderCard(animate) {
    const hasCard = Boolean(state.currentCard);
    if (hasCard) {
      $("#card-type").textContent = state.currentCard.type;
      $("#card-text").textContent = state.currentCard.text;
      $("#card-target").textContent = targetText(state.currentCard);
    }
    $("#game-card").classList.toggle("is-flipped", hasCard);
    $(".game-card__back").setAttribute("aria-hidden", String(hasCard));
    $(".game-card__front").setAttribute("aria-hidden", String(!hasCard));
    if (hasCard) {
      $("#game-card").removeAttribute("role");
      $("#game-card").removeAttribute("tabindex");
      $("#game-card").removeAttribute("aria-label");
      $("#card-announcer").textContent = `${state.currentCard.type}。${state.currentCard.text}。${targetText(state.currentCard)}`;
    } else {
      $("#game-card").setAttribute("role", "button");
      $("#game-card").setAttribute("tabindex", "0");
      $("#game-card").setAttribute("aria-label", "翻开卡牌");
      $("#card-announcer").textContent = "";
    }
    $("#draw-button").classList.toggle("is-hidden", hasCard);
    $("#result-actions").classList.toggle("is-hidden", !hasCard);
    if (animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && navigator.vibrate) navigator.vibrate(20);
  }

  function renderGame() {
    const limit = state.config.rounds;
    $("#round-label").textContent = limit ? `第 ${state.round} / ${limit} 回合` : `第 ${state.round} 回合`;
    $(".progress-track").classList.toggle("is-hidden", !limit);
    const progress = limit ? Math.min(100, Math.round((state.round / limit) * 100)) : 0;
    $("#progress-bar").style.width = `${progress}%`;
    $(".progress-track").setAttribute("aria-valuenow", String(progress));
    $(".progress-track").setAttribute("aria-valuetext", limit ? `第 ${state.round} 回合，共 ${limit} 回合` : "无限模式");
    $("#mode-badge").textContent = moodNames[state.config.mood];
    $("#current-player").textContent = state.config.players[state.currentPlayer];
    $("[data-result='penalty']").textContent = penaltyNames[state.config.drinkMode];
    renderActiveEffects();
    renderCard(false);
  }

  function renderActiveEffects() {
    const labels = [];
    if (state.activeEffects.penaltyShield) labels.push("免罚一次");
    if (state.activeEffects.skipShield) labels.push("跳过保护");
    if (state.activeEffects.doubleScore) labels.push("双倍积分");
    if (state.activeEffects.kingNext) labels.push("指定执行者");
    if (state.activeEffects.streakShield) labels.push("连胜保护");
    if (state.activeEffects.streakBoost) labels.push("心动加速");
    if (state.activeEffects.duoNext) labels.push("双人回合");
    const status = $("#active-effect-status");
    status.textContent = labels.length ? `当前 BUFF：${labels.join(" · ")}` : "";
    status.classList.toggle("is-hidden", !labels.length);
  }

  function calculateLoveScore() {
    if (!state.history.length) return 100;
    const performanceScore = state.history.reduce((total, item) => {
      if (item.result === "complete") return total + 100;
      if (item.result === "penalty" || item.protectedSkip) return total + 45;
      return total;
    }, 0) / state.history.length;
    const streakBonus = Math.min(10, Math.floor(state.maxStreak / 3) * 3);
    const eventBonus = Math.min(6, state.specialEventHistory.length * 2);
    const roundBonus = state.history.reduce((total, item) => total + (item.scoreBonus || 0), 0);
    return Math.max(0, Math.min(100, Math.round(performanceScore + streakBonus + eventBonus + roundBonus)));
  }

  function maybeTriggerSpecialEvent() {
    const completedRounds = state.history.length;
    const hasNextRound = !state.config.rounds || state.round < state.config.rounds;
    if (!hasNextRound || completedRounds === 0 || completedRounds % 5 !== 0 || Math.random() >= SPECIAL_EVENT_CHANCE) return null;

    const availableEvents = specialEvents.filter((event) => event.id !== state.lastSpecialEventId);
    const event = availableEvents[Math.floor(Math.random() * availableEvents.length)];
    state.activeEffects[event.effect] = true;
    if (event.effect === "kingNext") state.activeEffects.kingPlayer = state.currentPlayer;
    if (event.type === "buff") state.buffCount += 1;
    state.lastSpecialEventId = event.id;
    state.specialEventHistory.push({
      id: event.id,
      type: event.type,
      name: event.name,
      round: state.round
    });
    return event;
  }

  function updateGameMechanics(result, messages) {
    if (result === "complete") {
      const streakGain = state.activeEffects.streakBoost ? 2 : 1;
      if (state.activeEffects.streakBoost) {
        state.activeEffects.streakBoost = false;
        messages.push("心动加速生效，本题累计两次连续完成");
      }
      state.streak += streakGain;
      state.maxStreak = Math.max(state.maxStreak, state.streak);
      if (state.streak >= 3 && Math.floor((state.streak - streakGain) / 3) < Math.floor(state.streak / 3)) {
        state.buffCount += 1;
        messages.push(`连续完成 ${state.streak} 次，获得情侣 BUFF`);
      }
    } else {
      if (state.activeEffects.streakShield) {
        state.activeEffects.streakShield = false;
        messages.push("默契续航生效，连续完成记录得到保留");
      } else {
        state.streak = 0;
      }
    }

    const specialEvent = maybeTriggerSpecialEvent();
    if (specialEvent) messages.push(`特殊事件 · ${specialEvent.name}：${specialEvent.message}`);
    state.loveScore = calculateLoveScore();
    if (messages.length) showToast(messages.join(" · "));
  }

  function getGameEvaluation(score) {
    if (score >= 85) {
      return { title: "灵魂伴侣", comment: "默契、坦诚和行动力全部满格，今晚的你们几乎读懂了彼此的心。" };
    }
    if (score >= 65) {
      return { title: "甜蜜搭档", comment: "你们很会接住彼此的情绪，也愿意一起认真完成有趣的小事。" };
    }
    if (score >= 40) {
      return { title: "需要更多了解", comment: "已经拥有一些默契，再多一点表达和倾听，会发现更多惊喜。" };
    }
    return { title: "重新认识一下", comment: "今晚只是新的开始，轻松聊天、尊重边界，会让你们慢慢靠得更近。" };
  }

  function recordResult(result) {
    if (!state.currentCard) return;
    const messages = [];
    const hasDoubleScore = state.activeEffects.doubleScore;
    const scoreBonus = result === "complete" && hasDoubleScore ? 5 : 0;
    const protectedSkip = result === "skip" && state.activeEffects.skipShield;
    const penaltyProtected = result === "penalty" && state.activeEffects.penaltyShield;
    if (hasDoubleScore) {
      state.activeEffects.doubleScore = false;
      if (result === "complete") messages.push("情侣默契生效，本题获得双倍积分 +10");
      else messages.push("情侣默契已使用，本题未获得完成积分");
    }
    if (protectedSkip) {
      state.activeEffects.skipShield = false;
      messages.push("勇气保护生效，本次跳过仍获得参与分");
    }
    if (penaltyProtected) {
      state.activeEffects.penaltyShield = false;
      messages.push("幸运保护生效，本次无需接受惩罚");
    }
    if (state.activeEffects.kingNext) {
      state.activeEffects.kingNext = false;
      state.activeEffects.kingPlayer = null;
    }
    if (state.activeEffects.duoNext) state.activeEffects.duoNext = false;
    let interactionChallenge = null;
    if (result === "penalty" && state.config.drinkMode === "none" && !penaltyProtected) {
      interactionChallenge = interactionChallenges[Math.floor(Math.random() * interactionChallenges.length)];
      messages.push(`小挑战 · ${interactionChallenge.type}：${interactionChallenge.text}`);
    }
    state.history.push({
      round: state.round,
      player: state.currentPlayer,
      cardId: state.currentCard.id,
      result,
      scoreBonus,
      protectedSkip,
      interactionChallenge,
      timestamp: Date.now()
    });
    updateGameMechanics(result, messages);
    if (state.config.rounds && state.round >= state.config.rounds) {
      finishGame();
      return;
    }
    state.round += 1;
    if (state.activeEffects.reverseNext) {
      state.activeEffects.reverseNext = false;
    } else {
      state.currentPlayer = 1 - state.currentPlayer;
    }
    state.currentCard = null;
    renderGame();
    saveGame();
    window.setTimeout(() => $("#game-card").focus(), 50);
  }

  function finishGame() {
    state.loveScore = calculateLoveScore();
    const evaluation = getGameEvaluation(state.loveScore);
    const counts = state.history.reduce((total, item) => {
      if (item.result === "complete") total.complete += 1;
      if (item.result === "skip") total.skip += 1;
      return total;
    }, { complete: 0, skip: 0 });
    const buffNote = state.buffCount ? `你们还获得了 ${state.buffCount} 个情侣 BUFF。` : "";
    const eventNote = state.specialEventHistory.length
      ? `特殊事件：${state.specialEventHistory.map((event) => event.name).join("、")}。`
      : "本局没有触发特殊事件。";
    $("#summary-copy").textContent = `今晚评价：${evaluation.comment}${buffNote}${eventNote}`;
    $("#stats-grid").innerHTML = `
      <div class="stat"><strong>${state.loveScore}</strong><span>最终分数</span></div>
      <div class="stat"><strong>${counts.complete}</strong><span>完成次数</span></div>
      <div class="stat"><strong>${counts.skip}</strong><span>跳过次数</span></div>
      <div class="stat"><strong>${evaluation.title}</strong><span>获得称号</span></div>`;
    clearGame();
    $("#pause-dialog").close();
    showScreen("summary");
  }

  function goHome() {
    $$("dialog[open]").forEach((dialog) => dialog.close());
    showScreen("home");
    updateContinueButton();
  }

  $("#start-button").addEventListener("click", () => { updateSetupStep(0); showScreen("setup"); });
  $("#continue-button").addEventListener("click", resumeSavedGame);
  $("#setup-back").addEventListener("click", () => state.setupStep ? updateSetupStep(state.setupStep - 1) : goHome());
  $("#previous-step").addEventListener("click", () => updateSetupStep(state.setupStep - 1));
  $("#next-step").addEventListener("click", () => {
    if (state.setupStep === 0 && !validateNames()) return;
    if (state.setupStep < 2) updateSetupStep(state.setupStep + 1);
    else startGame();
  });
  $("#setup-form").addEventListener("submit", (event) => event.preventDefault());
  ["one", "two"].forEach((key) => $(`#player-${key}`).addEventListener("input", (event) => {
    if (event.target.value.trim()) {
      event.target.removeAttribute("aria-invalid");
      $(`#player-${key}-error`).textContent = "";
    }
  }));
  $("#consent").addEventListener("change", () => { $("#consent-error").textContent = ""; });
  $("#draw-button").addEventListener("click", pickCard);
  $("#game-card").addEventListener("click", () => {
    if (!state.currentCard) pickCard();
  });
  $("#game-card").addEventListener("keydown", (event) => {
    if (!state.currentCard && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      pickCard();
    }
  });
  $$("[data-result]").forEach((button) => button.addEventListener("click", () => recordResult(button.dataset.result)));
  $("#pause-button").addEventListener("click", () => $("#pause-dialog").showModal());
  $("#resume-button").addEventListener("click", () => $("#pause-dialog").close());
  $("#finish-button").addEventListener("click", finishGame);
  $("#quit-button").addEventListener("click", () => {
    if (window.confirm("确定放弃本局吗？当前进度将无法恢复。")) {
      clearGame();
      goHome();
    }
  });
  $("#rules-button").addEventListener("click", () => $("#rules-dialog").showModal());
  $$("[data-close-dialog]").forEach((button) => button.addEventListener("click", () => button.closest("dialog").close()));
  $("#replay-button").addEventListener("click", () => { updateSetupStep(0); showScreen("setup"); });
  $("#home-button").addEventListener("click", goHome);
  $$("dialog").forEach((dialog) => dialog.addEventListener("click", (event) => {
    const bounds = dialog.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (outside) dialog.close();
  }));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.screen === "game" && !$("#pause-dialog").open) {
      event.preventDefault();
      $("#pause-dialog").showModal();
    }
  });

  updateContinueButton();
})();

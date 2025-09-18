// 神秘塔罗牌完整数据库
// 78张伟特系塔罗牌数据，包含正逆位解读

const TAROT_DECK = {
    // 大阿尔卡纳 (22张)
    majorArcana: [
        {
            id: 0,
            name: "愚者",
            symbol: "🃏",
            element: "风",
            keywords: ["新开始", "冒险", "纯真", "自由"],
            upright: {
                meaning: "新的开始即将到来，满怀希望与勇气踏上未知旅程。保持纯真的心，相信直觉的指引。",
                love: "对爱情充满憧憬，可能遇到令人心动的新恋情。单身者勇敢表达心意。",
                career: "新工作机会出现，或开始全新的职业道路。保持开放的心态学习。",
                money: "财运起伏，需谨慎理财。避免冲动消费，理性投资。"
            },
            reversed: {
                meaning: "缺乏计划和方向，过于冲动导致困境。需要更多思考和准备。",
                love: "感情中过于幼稚，缺乏责任感。可能因草率决定而产生矛盾。",
                career: "工作中缺乏远见，容易犯错。需要更多经验积累和指导。",
                money: "财务管理混乱，可能有不必要的损失。需要制定合理的理财计划。"
            }
        },
        {
            id: 1,
            name: "魔术师",
            symbol: "🎩",
            element: "风",
            keywords: ["意志", "创造", "技能", "专注"],
            upright: {
                meaning: "拥有强大的意志力和创造能力，能够将想法转化为现实。集中精神，发挥才能。",
                love: "充满魅力，能够吸引心仪对象。恋爱中主动出击，成功率很高。",
                career: "工作能力突出，容易获得认可和升迁。善用资源，创造佳绩。",
                money: "理财有方，投资眼光独到。通过技能和努力获得财富。"
            },
            reversed: {
                meaning: "能力被误用，缺乏专注力。可能欺骗他人或自欺欺人。",
                love: "在感情中不够真诚，可能有欺骗行为。缺乏承诺意识。",
                career: "工作上投机取巧，不够踏实。可能面临诚信问题。",
                money: "财务上有欺骗或损失，投资需要更加谨慎。"
            }
        },
        {
            id: 2,
            name: "女祭司",
            symbol: "🌙",
            element: "水",
            keywords: ["直觉", "智慧", "神秘", "内省"],
            upright: {
                meaning: "内在智慧觉醒，直觉力强。静心倾听内心声音，答案自然浮现。",
                love: "感情需要更多理解和包容。倾听内心，感受真实的感情。",
                career: "通过学习和思考获得成长。适合从事需要智慧和直觉的工作。",
                money: "财运平稳，需要耐心等待机会。不宜急于求成。"
            },
            reversed: {
                meaning: "忽视直觉，过分依赖理性。内心混乱，缺乏清晰判断。",
                love: "感情中缺乏沟通，可能有隐瞒或误解。需要更多坦诚。",
                career: "工作中过于理想化，缺乏实际行动。需要平衡理想与现实。",
                money: "理财缺乏规划，可能因为冲动而损失。"
            }
        },
        {
            id: 3,
            name: "皇后",
            symbol: "👑",
            element: "土",
            keywords: ["丰饶", "母性", "创造", "滋养"],
            upright: {
                meaning: "丰收在即，创造力旺盛。母性光辉照耀，滋养周围的人和事。",
                love: "感情丰富温暖，可能有婚姻或生育的喜讯。关系和谐美满。",
                career: "工作成果丰硕，创意无限。适合从事创造性或服务性工作。",
                money: "财运旺盛，收入稳定增长。投资获利，生活富足。"
            },
            reversed: {
                meaning: "创造力受阻，缺乏温暖关怀。可能过度保护或溺爱。",
                love: "感情中过于依赖或控制。需要给彼此更多空间。",
                career: "工作缺乏创新，可能因过度完美主义而停滞。",
                money: "消费过度，特别是在享受和奢侈品上。需要节制。"
            }
        },
        {
            id: 4,
            name: "皇帝",
            symbol: "⚡",
            element: "火",
            keywords: ["权威", "秩序", "控制", "稳定"],
            upright: {
                meaning: "权威地位稳固，具有强大的领导能力。建立秩序，掌控局面。",
                love: "感情中占主导地位，关系稳定。可能遇到成熟可靠的伴侣。",
                career: "事业有成，领导才能突出。权威地位得到认可，责任重大。",
                money: "财务状况稳定，理财有方。通过权威地位获得财富。"
            },
            reversed: {
                meaning: "权威受到挑战，可能过度控制或专制。缺乏灵活性。",
                love: "感情中过于强势，缺乏体贴。可能有控制欲过强的问题。",
                career: "领导方式有问题，可能面临下属反抗。需要改变管理风格。",
                money: "财务控制过严，缺乏投资眼光。可能因固执而错失机会。"
            }
        },
        {
            id: 5,
            name: "教皇",
            symbol: "⛪",
            element: "土",
            keywords: ["传统", "教导", "信仰", "道德"],
            upright: {
                meaning: "遵循传统智慧，寻求精神指导。通过学习和信仰获得成长。",
                love: "感情需要道德和传统的支撑。可能通过传统方式相识恋爱。",
                career: "通过传统途径或导师指导获得成功。适合教育或宗教相关工作。",
                money: "财运稳定，通过正当途径获得收入。保守理财较为适合。"
            },
            reversed: {
                meaning: "过分拘泥于传统，缺乏创新。可能有道德或信仰方面的困惑。",
                love: "感情受到传统观念束缚，缺乏自由。可能有道德冲突。",
                career: "工作中过于保守，难以突破。需要更多创新思维。",
                money: "理财过于保守，可能错失良好投资机会。"
            }
        },
        {
            id: 6,
            name: "恋人",
            symbol: "💕",
            element: "风",
            keywords: ["爱情", "选择", "结合", "和谐"],
            upright: {
                meaning: "真挚的爱情来临，关系和谐美满。面临重要选择，需要跟随内心。",
                love: "浪漫恋情或婚姻关系美满。双方深深相爱，感情稳定。",
                career: "工作中需要做重要选择。团队合作愉快，人际关系良好。",
                money: "财运通过合作伙伴或爱人得到改善。投资需要慎重选择。"
            },
            reversed: {
                meaning: "感情出现问题，可能面临分离。选择困难，关系失衡。",
                love: "恋情遇到阻碍，可能有第三者介入。感情不够稳定。",
                career: "工作中人际关系紧张，合作困难。决策失误。",
                money: "财务因感情问题受到影响。投资伙伴可能不可靠。"
            }
        },
        {
            id: 7,
            name: "战车",
            symbol: "🏇",
            element: "水",
            keywords: ["胜利", "意志", "控制", "前进"],
            upright: {
                meaning: "通过强大意志力获得胜利。掌控方向，勇往直前。",
                love: "感情中主动出击，成功赢得芳心。关系向前发展。",
                career: "事业取得重大突破，升迁在望。克服困难，达成目标。",
                money: "财运大涨，投资获利。通过努力获得财富。"
            },
            reversed: {
                meaning: "失去控制，方向不明。可能因冲动而失败。",
                love: "感情失控，可能有激烈争吵。关系缺乏方向。",
                career: "工作缺乏计划，容易失败。需要重新制定策略。",
                money: "财务失控，投资失利。需要谨慎理财。"
            }
        },
        {
            id: 8,
            name: "力量",
            symbol: "🦁",
            element: "火",
            keywords: ["勇气", "内在力量", "耐心", "自制"],
            upright: {
                meaning: "内在力量强大，能够克服困难。以柔克刚，耐心制胜。",
                love: "感情中展现真正的勇气和耐心。用爱化解冲突。",
                career: "工作中展现领导魅力，以德服人。内在才能被认可。",
                money: "财运稳健，通过耐心积累财富。理财有道。"
            },
            reversed: {
                meaning: "缺乏自制力，可能过于冲动。内在力量被压抑。",
                love: "感情中缺乏耐心，可能因冲动而产生问题。",
                career: "工作中缺乏自信，不敢表现真实能力。",
                money: "理财缺乏耐心，可能因急于求成而损失。"
            }
        },
        {
            id: 9,
            name: "隐者",
            symbol: "🏮",
            element: "土",
            keywords: ["内省", "智慧", "寻找", "指导"],
            upright: {
                meaning: "需要独处思考，寻找内在智慧。通过反省获得答案。",
                love: "感情需要时间思考，可能暂时单身。通过自我了解找到真爱。",
                career: "工作中需要更多学习和思考。适合独立工作或研究。",
                money: "财运需要耐心等待，不宜急躁。通过学习改善财务状况。"
            },
            reversed: {
                meaning: "过度孤立，拒绝外界帮助。可能迷失方向。",
                love: "感情中过于封闭，不愿意敞开心扉。错失良缘。",
                career: "工作中过于孤立，缺乏团队合作。需要更多沟通。",
                money: "理财过于保守，拒绝好的建议。可能错失机会。"
            }
        },
        {
            id: 10,
            name: "命运之轮",
            symbol: "🎰",
            element: "火",
            keywords: ["变化", "循环", "机遇", "命运"],
            upright: {
                meaning: "命运转机到来，好运当头。把握机会，顺应变化。",
                love: "感情出现转机，可能有意外的恋情。命运安排的相遇。",
                career: "事业迎来转折点，机会难得。适应变化，抓住时机。",
                money: "财运大转，可能有意外收入。投资时机成熟。"
            },
            reversed: {
                meaning: "运势低迷，可能面临挫折。需要耐心等待转机。",
                love: "感情遇到困难，关系可能恶化。需要时间修复。",
                career: "工作遇到阻碍，可能有不利变化。需要积极应对。",
                money: "财运不佳，可能有损失。避免重大投资决策。"
            }
        },
        {
            id: 11,
            name: "正义",
            symbol: "⚖️",
            element: "风",
            keywords: ["公正", "平衡", "真相", "决断"],
            upright: {
                meaning: "公正判断，真相大白。平衡各方面，做出正确决定。",
                love: "感情中需要公平对待，真诚相待。可能有法律相关事务。",
                career: "工作中得到公正对待，努力得到回报。法律事务顺利。",
                money: "财务状况公正合理，收支平衡。法律财务事务顺利。"
            },
            reversed: {
                meaning: "不公正待遇，真相被掩盖。判断失误，偏离正道。",
                love: "感情中不够公平，可能有欺骗。关系失衡。",
                career: "工作中遭受不公，可能有法律纠纷。需要维权。",
                money: "财务纠纷，可能有不正当收入。法律问题影响财务。"
            }
        },
        {
            id: 12,
            name: "倒吊人",
            symbol: "🙃",
            element: "水",
            keywords: ["牺牲", "等待", "换位思考", "暂停"],
            upright: {
                meaning: "需要换个角度看问题，暂时牺牲换取长远利益。耐心等待时机。",
                love: "感情需要牺牲和等待，可能异地恋。换位思考理解对方。",
                career: "工作进展缓慢，需要耐心。可能需要做出某种牺牲。",
                money: "财运暂时停滞，需要等待机会。避免急躁投资。"
            },
            reversed: {
                meaning: "无谓的牺牲，固执己见。拒绝改变，错失机会。",
                love: "感情中过度牺牲，关系不平等。需要更多自爱。",
                career: "工作中固步自封，不愿改变。错失发展机会。",
                money: "理财观念固化，不愿接受新方法。可能损失机会。"
            }
        },
        {
            id: 13,
            name: "死神",
            symbol: "💀",
            element: "水",
            keywords: ["结束", "转变", "重生", "释放"],
            upright: {
                meaning: "旧的结束，新的开始。必要的改变即将到来，迎接转变。",
                love: "感情关系可能结束，但为新的开始让路。释放过去。",
                career: "工作或职业生涯重大转变。结束旧阶段，迎接新挑战。",
                money: "财务状况重大变化。旧的收入来源结束，新机会出现。"
            },
            reversed: {
                meaning: "拒绝改变，抗拒结束。停滞不前，错失新生机会。",
                love: "不愿结束不健康的关系，痛苦延续。害怕新的开始。",
                career: "抗拒工作变化，固守过时方法。缺乏创新。",
                money: "理财观念陈旧，不愿改变投资策略。错失新机会。"
            }
        },
        {
            id: 14,
            name: "节制",
            symbol: "⚗️",
            element: "火",
            keywords: ["平衡", "节制", "融合", "治愈"],
            upright: {
                meaning: "保持平衡和节制，融合对立元素。通过耐心获得治愈。",
                love: "感情关系和谐平衡，相互治愈。学会包容和理解。",
                career: "工作中保持平衡，团队融合。通过合作获得成功。",
                money: "财务管理得当，收支平衡。理性投资，稳健增长。"
            },
            reversed: {
                meaning: "失去平衡，过度极端。缺乏耐心，急于求成。",
                love: "感情关系失衡，缺乏和谐。可能过于极端。",
                career: "工作中缺乏团队精神，合作困难。急躁冒进。",
                money: "财务管理失控，支出失衡。投资过于冒险。"
            }
        },
        {
            id: 15,
            name: "恶魔",
            symbol: "😈",
            element: "土",
            keywords: ["束缚", "诱惑", "物质", "上瘾"],
            upright: {
                meaning: "被物质欲望束缚，面临诱惑考验。需要觉察并打破束缚。",
                love: "感情中可能有不健康的依赖。被激情冲昏头脑。",
                career: "工作中被利益诱惑，可能违背原则。小心职场陷阱。",
                money: "过度追求财富，可能陷入贪婪。谨防投资陷阱。"
            },
            reversed: {
                meaning: "开始觉醒，挣脱束缚。认识到问题所在，寻求解脱。",
                love: "从不健康的关系中解脱，重获自由。认清真相。",
                career: "摆脱不良工作环境，寻求更好发展。道德觉醒。",
                money: "理财观念改善，摆脱消费主义。理性管理财务。"
            }
        },
        {
            id: 16,
            name: "塔",
            symbol: "🗼",
            element: "火",
            keywords: ["突变", "毁灭", "启示", "解放"],
            upright: {
                meaning: "突如其来的变化，旧结构被摧毁。虽然痛苦，但带来解放。",
                love: "感情关系突然结束或剧变。虽然痛苦，但或许是解脱。",
                career: "工作或事业遭受重大打击。需要重新开始。",
                money: "财务状况突然恶化，可能有重大损失。需要重新规划。"
            },
            reversed: {
                meaning: "避免了灾难，或正在缓慢重建。从危机中学到教训。",
                love: "感情危机得到缓解，关系开始修复。学会珍惜。",
                career: "工作危机过去，开始重建。从失败中吸取经验。",
                money: "财务危机缓解，开始恢复。理财更加谨慎。"
            }
        },
        {
            id: 17,
            name: "星星",
            symbol: "⭐",
            element: "风",
            keywords: ["希望", "指引", "灵感", "治愈"],
            upright: {
                meaning: "希望之光照耀，得到宇宙指引。灵感涌现，内心治愈。",
                love: "感情充满希望，可能遇到理想伴侣。爱情带来治愈。",
                career: "事业前景光明，得到贵人指引。创意工作特别有利。",
                money: "财运渐佳，长远投资有利。理财目标清晰。"
            },
            reversed: {
                meaning: "失去希望，缺乏信心。可能过度理想化，脱离现实。",
                love: "感情失去信心，可能过于理想化。需要面对现实。",
                career: "工作缺乏方向，理想与现实差距过大。需要调整目标。",
                money: "财务规划不切实际，投资过于理想化。需要现实评估。"
            }
        },
        {
            id: 18,
            name: "月亮",
            symbol: "🌙",
            element: "水",
            keywords: ["幻象", "直觉", "潜意识", "恐惧"],
            upright: {
                meaning: "面临幻象和不确定性，需要依靠直觉。探索潜意识深处。",
                love: "感情中可能有误解或不确定。需要更多沟通和理解。",
                career: "工作前景不明朗，可能有隐藏信息。依靠直觉判断。",
                money: "财务状况不明朗，可能有隐藏风险。谨慎投资。"
            },
            reversed: {
                meaning: "幻象消散，真相浮现。克服恐惧，获得清晰认知。",
                love: "感情中的误会得到澄清，关系更加真实。",
                career: "工作中的困惑得到解决，前景变得清晰。",
                money: "财务状况明朗化，隐藏风险得到控制。"
            }
        },
        {
            id: 19,
            name: "太阳",
            symbol: "☀️",
            element: "火",
            keywords: ["成功", "喜悦", "活力", "明朗"],
            upright: {
                meaning: "成功在望，充满喜悦和活力。一切都很明朗，前景光明。",
                love: "感情关系非常幸福，可能有婚姻喜讯。爱情充满阳光。",
                career: "事业成功，得到认可。工作充满活力，前景光明。",
                money: "财运极佳，收入丰厚。投资获利，生活富足。"
            },
            reversed: {
                meaning: "成功延迟，可能过于自信。喜悦中带有阴霾。",
                love: "感情虽好但可能过于理想化。需要更多现实考虑。",
                career: "成功来得不够稳定，可能有自满情绪。需要保持谦逊。",
                money: "财运虽好但不够稳定。避免过度乐观的投资。"
            }
        },
        {
            id: 20,
            name: "审判",
            symbol: "⚱️",
            element: "火",
            keywords: ["觉醒", "重生", "宽恕", "召唤"],
            upright: {
                meaning: "精神觉醒，获得重生机会。宽恕过去，迎接新的召唤。",
                love: "感情获得新生，可能重燃旧情。学会宽恕，关系升华。",
                career: "职业生涯重要转折，获得新的使命。过往经验得到升华。",
                money: "财务状况获得改善机会。过去投资可能有回报。"
            },
            reversed: {
                meaning: "拒绝觉醒，逃避责任。无法宽恕，错失重生机会。",
                love: "不愿面对感情问题，逃避责任。无法原谅过去。",
                career: "拒绝工作中的新机会，逃避责任。无法从过去学习。",
                money: "理财观念固化，拒绝改善机会。无法从过去错误中学习。"
            }
        },
        {
            id: 21,
            name: "世界",
            symbol: "🌍",
            element: "土",
            keywords: ["完成", "成就", "圆满", "新循环"],
            upright: {
                meaning: "圆满完成，达成目标。一个周期结束，新的开始即将到来。",
                love: "感情关系完美圆满，可能步入婚姻。爱情达到理想状态。",
                career: "事业达到巅峰，获得最终成功。完成重要项目或目标。",
                money: "财务目标达成，经济状况非常理想。投资获得丰厚回报。"
            },
            reversed: {
                meaning: "目标尚未达成，缺乏完整性。可能过于追求完美。",
                love: "感情关系还不够完美，需要更多努力。期望过高。",
                career: "工作目标尚未完成，需要更多时间。不要急于求成。",
                money: "财务目标尚未达成，需要继续努力。避免过高期望。"
            }
        }
    ],

    // 小阿尔卡纳 - 权杖组 (火元素)
    wands: [
        {
            id: 22, name: "权杖王牌", symbol: "🔥", suit: "权杖",
            upright: { meaning: "新的创意和热情，事业新开始", love: "新恋情充满激情", career: "新项目或职位机会", money: "新的收入来源" },
            reversed: { meaning: "创意受阻，缺乏动力", love: "激情消退", career: "项目延迟", money: "投资失利" }
        },
        {
            id: 23, name: "权杖二", symbol: "🏗️", suit: "权杖",
            upright: { meaning: "制定计划，展望未来", love: "关系需要规划", career: "职业规划重要", money: "财务计划制定" },
            reversed: { meaning: "缺乏规划，目标不明", love: "关系缺乏方向", career: "职业迷茫", money: "理财无序" }
        },
        {
            id: 24, name: "权杖三", symbol: "⛵", suit: "权杖",
            upright: { meaning: "拓展视野，长远眼光", love: "关系发展前景好", career: "业务扩展", money: "投资眼光长远" },
            reversed: { meaning: "眼光短浅，缺乏远见", love: "关系缺乏未来", career: "发展受限", money: "投资短视" }
        },
        {
            id: 25, name: "权杖四", symbol: "🏡", suit: "权杖",
            upright: { meaning: "庆祝成就，稳定基础", love: "关系稳定，值得庆祝", career: "阶段性成功", money: "财务稳定" },
            reversed: { meaning: "成功不稳，缺乏基础", love: "关系不够稳固", career: "成功短暂", money: "财务不稳" }
        },
        {
            id: 26, name: "权杖五", symbol: "⚔️", suit: "权杖",
            upright: { meaning: "竞争激烈，需要坚持", love: "感情竞争", career: "职场竞争", money: "财务竞争" },
            reversed: { meaning: "避免冲突，寻求和解", love: "化解感情矛盾", career: "合作代替竞争", money: "避免财务纠纷" }
        },
        {
            id: 27, name: "权杖六", symbol: "🏆", suit: "权杖",
            upright: { meaning: "胜利在望，获得认可", love: "感情获得支持", career: "工作获得认可", money: "财务成功" },
            reversed: { meaning: "成功延迟，缺乏支持", love: "感情缺乏支持", career: "工作不被认可", money: "财务挫折" }
        },
        {
            id: 28, name: "权杖七", symbol: "🛡️", suit: "权杖",
            upright: { meaning: "坚持立场，勇敢防御", love: "为爱情坚持", career: "职场坚持原则", money: "保护财产" },
            reversed: { meaning: "放弃抵抗，缺乏坚持", love: "感情妥协过多", career: "工作缺乏原则", money: "财务防护不足" }
        },
        {
            id: 29, name: "权杖八", symbol: "🚀", suit: "权杖",
            upright: { meaning: "快速发展，事情加速", love: "感情快速发展", career: "工作进展迅速", money: "财务快速增长" },
            reversed: { meaning: "发展受阻，进展缓慢", love: "感情停滞", career: "工作进展慢", money: "财务增长缓慢" }
        },
        {
            id: 30, name: "权杖九", symbol: "⚡", suit: "权杖",
            upright: { meaning: "坚持到底，最后一搏", love: "感情需要坚持", career: "工作最后冲刺", money: "财务最终努力" },
            reversed: { meaning: "精疲力竭，需要休息", love: "感情疲惫", career: "工作压力大", money: "财务压力" }
        },
        {
            id: 31, name: "权杖十", symbol: "📦", suit: "权杖",
            upright: { meaning: "责任重大，承担压力", love: "感情责任重", career: "工作负担重", money: "财务责任大" },
            reversed: { meaning: "放下负担，委托他人", love: "感情负担减轻", career: "工作授权", money: "财务压力释放" }
        },
        {
            id: 32, name: "权杖侍者", symbol: "🔥👤", suit: "权杖",
            upright: { meaning: "充满热情的新手", love: "热情的追求者", career: "新员工或实习生", money: "新的投资机会" },
            reversed: { meaning: "缺乏经验，急躁冒进", love: "感情不成熟", career: "工作缺乏经验", money: "投资不成熟" }
        },
        {
            id: 33, name: "权杖骑士", symbol: "🏇", suit: "权杖",
            upright: { meaning: "行动迅速，充满冒险精神", love: "浪漫的冒险", career: "积极进取", money: "冒险投资" },
            reversed: { meaning: "鲁莽行动，缺乏计划", love: "感情冲动", career: "工作鲁莽", money: "投资鲁莽" }
        },
        {
            id: 34, name: "权杖王后", symbol: "👸", suit: "权杖",
            upright: { meaning: "热情领导，富有魅力", love: "充满魅力的恋人", career: "优秀的女性领导", money: "理财有魅力" },
            reversed: { meaning: "过度控制，缺乏耐心", love: "感情控制欲强", career: "领导风格问题", money: "理财缺乏耐心" }
        },
        {
            id: 35, name: "权杖国王", symbol: "👑", suit: "权杖",
            upright: { meaning: "领导才能，事业有成", love: "成熟可靠的伴侣", career: "优秀的领导者", money: "财务领导能力" },
            reversed: { meaning: "专制独裁，缺乏远见", love: "感情专制", career: "领导能力不足", money: "财务管理专制" }
        }
    ],

    // 小阿尔卡纳 - 圣杯组 (水元素)
    cups: [
        {
            id: 36, name: "圣杯王牌", symbol: "💧", suit: "圣杯",
            upright: { meaning: "新感情开始，心灵满足", love: "新恋情降临", career: "工作带来满足感", money: "财务满足" },
            reversed: { meaning: "感情失望，心灵空虚", love: "恋情受挫", career: "工作不满足", money: "财务不满" }
        },
        {
            id: 37, name: "圣杯二", symbol: "💕", suit: "圣杯",
            upright: { meaning: "爱情和谐，合作愉快", love: "恋情和谐", career: "团队合作", money: "财务合作" },
            reversed: { meaning: "关系不和，合作困难", love: "感情不和", career: "合作问题", money: "财务分歧" }
        },
        {
            id: 38, name: "圣杯三", symbol: "🥂", suit: "圣杯",
            upright: { meaning: "友谊欢聚，庆祝成功", love: "感情值得庆祝", career: "工作成功庆祝", money: "财务成功" },
            reversed: { meaning: "友谊破裂，过度放纵", love: "感情问题", career: "工作庆祝过度", money: "过度消费" }
        },
        {
            id: 39, name: "圣杯四", symbol: "😑", suit: "圣杯",
            upright: { meaning: "内心平静，深度思考", love: "感情需要思考", career: "工作需要反思", money: "财务需要规划" },
            reversed: { meaning: "错失机会，过于被动", love: "错失感情机会", career: "错失工作机会", money: "错失投资机会" }
        },
        {
            id: 40, name: "圣杯五", symbol: "😢", suit: "圣杯",
            upright: { meaning: "失望伤心，需要治愈", love: "感情受伤", career: "工作失望", money: "财务损失" },
            reversed: { meaning: "重新振作，寻找希望", love: "感情恢复", career: "工作重新开始", money: "财务恢复" }
        },
        {
            id: 41, name: "圣杯六", symbol: "🌸", suit: "圣杯",
            upright: { meaning: "怀念过去，童真回归", love: "旧情复燃", career: "回到过去工作", money: "传统投资" },
            reversed: { meaning: "沉溺过去，无法前进", love: "过度怀念", career: "工作停滞", money: "投资保守" }
        },
        {
            id: 42, name: "圣杯七", symbol: "🌈", suit: "圣杯",
            upright: { meaning: "幻想过多，选择困难", love: "感情选择多", career: "工作选择多", money: "投资选择多" },
            reversed: { meaning: "现实清醒，做出选择", love: "感情明确", career: "工作决定", money: "投资决定" }
        },
        {
            id: 43, name: "圣杯八", symbol: "🚶", suit: "圣杯",
            upright: { meaning: "离开过去，寻找新路", love: "结束感情寻找新爱", career: "离职寻找新工作", money: "改变投资策略" },
            reversed: { meaning: "害怕改变，停滞不前", love: "不敢结束关系", career: "不敢换工作", money: "投资保守" }
        },
        {
            id: 44, name: "圣杯九", symbol: "😊", suit: "圣杯",
            upright: { meaning: "心愿达成，内心满足", love: "感情如愿", career: "工作满意", money: "财务满足" },
            reversed: { meaning: "愿望落空，内心不满", love: "感情不如意", career: "工作不满", money: "财务不满" }
        },
        {
            id: 45, name: "圣杯十", symbol: "👨‍👩‍👧‍👦", suit: "圣杯",
            upright: { meaning: "家庭幸福，感情圆满", love: "家庭幸福", career: "工作家庭平衡", money: "家庭财务稳定" },
            reversed: { meaning: "家庭不和，感情破裂", love: "家庭问题", career: "工作影响家庭", money: "家庭财务问题" }
        },
        {
            id: 46, name: "圣杯侍者", symbol: "💧👤", suit: "圣杯",
            upright: { meaning: "感情敏感，富有创意", love: "纯真的爱情", career: "创意工作", money: "直觉投资" },
            reversed: { meaning: "过度敏感，情绪不稳", love: "感情敏感", career: "工作情绪化", money: "投资情绪化" }
        },
        {
            id: 47, name: "圣杯骑士", symbol: "🏇💧", suit: "圣杯",
            upright: { meaning: "浪漫理想，追求梦想", love: "浪漫追求", career: "理想主义", money: "理想投资" },
            reversed: { meaning: "不切实际，过度浪漫", love: "感情不现实", career: "工作不实际", money: "投资不现实" }
        },
        {
            id: 48, name: "圣杯王后", symbol: "👸💧", suit: "圣杯",
            upright: { meaning: "直觉敏锐，富有同情心", love: "体贴的恋人", career: "人际关系好", money: "理财有直觉" },
            reversed: { meaning: "情绪化，缺乏理性", love: "感情情绪化", career: "工作情绪化", money: "理财情绪化" }
        },
        {
            id: 49, name: "圣杯国王", symbol: "👑💧", suit: "圣杯",
            upright: { meaning: "情感成熟，富有智慧", love: "成熟的感情", career: "领导有方", money: "理财成熟" },
            reversed: { meaning: "情感压抑，过度控制", love: "感情压抑", career: "管理过严", money: "理财过度控制" }
        }
    ],

    // 小阿尔卡纳 - 宝剑组 (风元素)
    swords: [
        {
            id: 50, name: "宝剑王牌", symbol: "⚡", suit: "宝剑",
            upright: { meaning: "新想法，智慧启发", love: "理性分析感情", career: "新的思路", money: "理性投资" },
            reversed: { meaning: "思路混乱，缺乏清晰", love: "感情困惑", career: "工作混乱", money: "投资不理性" }
        },
        {
            id: 51, name: "宝剑二", symbol: "🤔", suit: "宝剑",
            upright: { meaning: "左右为难，需要决断", love: "感情选择困难", career: "工作决策困难", money: "投资选择困难" },
            reversed: { meaning: "做出决定，解除困惑", love: "感情有决定", career: "工作有决断", money: "投资有决定" }
        },
        {
            id: 52, name: "宝剑三", symbol: "💔", suit: "宝剑",
            upright: { meaning: "心碎分离，痛苦经历", love: "分手痛苦", career: "工作挫折", money: "财务损失" },
            reversed: { meaning: "治愈康复，走出阴霾", love: "感情恢复", career: "工作恢复", money: "财务恢复" }
        },
        {
            id: 53, name: "宝剑四", symbol: "😴", suit: "宝剑",
            upright: { meaning: "休息恢复，静心思考", love: "感情需要冷静", career: "工作需要休息", money: "投资需要观望" },
            reversed: { meaning: "重新行动，结束休息", love: "感情重新开始", career: "工作重新开始", money: "投资重新开始" }
        },
        {
            id: 54, name: "宝剑五", symbol: "⚔️💔", suit: "宝剑",
            upright: { meaning: "冲突失败，损失惨重", love: "感情冲突", career: "工作失败", money: "投资失败" },
            reversed: { meaning: "和解改善，学习教训", love: "感情和解", career: "工作改善", money: "投资学习" }
        },
        {
            id: 55, name: "宝剑六", symbol: "⛵", suit: "宝剑",
            upright: { meaning: "离开困境，寻找平静", love: "感情平静", career: "工作过渡", money: "财务平稳" },
            reversed: { meaning: "无法离开，继续困扰", love: "感情困扰", career: "工作困难", money: "财务困难" }
        },
        {
            id: 56, name: "宝剑七", symbol: "🥷", suit: "宝剑",
            upright: { meaning: "欺骗偷盗，需要小心", love: "感情欺骗", career: "工作小人", money: "财务欺诈" },
            reversed: { meaning: "真相大白，诚实面对", love: "感情诚实", career: "工作诚实", money: "财务透明" }
        },
        {
            id: 57, name: "宝剑八", symbol: "🔒", suit: "宝剑",
            upright: { meaning: "束缚困境，无法脱身", love: "感情束缚", career: "工作困境", money: "财务困境" },
            reversed: { meaning: "解除束缚，获得自由", love: "感情自由", career: "工作自由", money: "财务自由" }
        },
        {
            id: 58, name: "宝剑九", symbol: "😰", suit: "宝剑",
            upright: { meaning: "焦虑恐惧，失眠多梦", love: "感情焦虑", career: "工作压力", money: "财务焦虑" },
            reversed: { meaning: "放松心情，恐惧消除", love: "感情放松", career: "工作减压", money: "财务放心" }
        },
        {
            id: 59, name: "宝剑十", symbol: "💀⚔️", suit: "宝剑",
            upright: { meaning: "结束痛苦，彻底完结", love: "感情结束", career: "工作结束", money: "财务结束" },
            reversed: { meaning: "重新开始，复苏希望", love: "感情重生", career: "工作重生", money: "财务重生" }
        },
        {
            id: 60, name: "宝剑侍者", symbol: "⚡👤", suit: "宝剑",
            upright: { meaning: "机智敏锐，善于学习", love: "理性恋爱", career: "学习能力强", money: "理性理财" },
            reversed: { meaning: "过于尖锐，缺乏圆滑", love: "感情尖锐", career: "工作尖锐", money: "理财过于理性" }
        },
        {
            id: 61, name: "宝剑骑士", symbol: "🏇⚡", suit: "宝剑",
            upright: { meaning: "行动迅速，思维敏捷", love: "快速恋爱", career: "工作效率高", money: "快速投资" },
            reversed: { meaning: "鲁莽冲动，考虑不周", love: "感情冲动", career: "工作鲁莽", money: "投资冲动" }
        },
        {
            id: 62, name: "宝剑王后", symbol: "👸⚡", suit: "宝剑",
            upright: { meaning: "理性独立，洞察力强", love: "理性恋爱", career: "领导能力", money: "理财独立" },
            reversed: { meaning: "过于冷漠，缺乏感情", love: "感情冷漠", career: "管理冷漠", money: "理财冷酷" }
        },
        {
            id: 63, name: "宝剑国王", symbol: "👑⚡", suit: "宝剑",
            upright: { meaning: "理性权威，公正明智", love: "理性伴侣", career: "权威领导", money: "理财权威" },
            reversed: { meaning: "专制独裁，过于严厉", love: "感情专制", career: "管理严厉", money: "理财专制" }
        }
    ],

    // 小阿尔卡纳 - 五角星组 (土元素)
    pentacles: [
        {
            id: 64, name: "五角星王牌", symbol: "💰", suit: "五角星",
            upright: { meaning: "新的财富机会，物质收获", love: "稳定的感情基础", career: "新的工作机会", money: "新的收入来源" },
            reversed: { meaning: "机会错失，物质损失", love: "感情缺乏基础", career: "工作机会失去", money: "收入减少" }
        },
        {
            id: 65, name: "五角星二", symbol: "⚖️💰", suit: "五角星",
            upright: { meaning: "平衡财务，灵活应对", love: "感情需要平衡", career: "工作需要平衡", money: "财务平衡" },
            reversed: { meaning: "失去平衡，财务混乱", love: "感情失衡", career: "工作失衡", money: "财务混乱" }
        },
        {
            id: 66, name: "五角星三", symbol: "🔨", suit: "五角星",
            upright: { meaning: "技能提升，团队合作", love: "共同努力建设", career: "技能得到认可", money: "收入稳步增长" },
            reversed: { meaning: "技能不足，合作困难", love: "缺乏共同目标", career: "技能需要提升", money: "收入不稳定" }
        },
        {
            id: 67, name: "五角星四", symbol: "🔐💰", suit: "五角星",
            upright: { meaning: "财务保守，安全第一", love: "感情保守", career: "工作稳定", money: "储蓄增加" },
            reversed: { meaning: "过于吝啬，错失机会", love: "感情吝啬", career: "工作过于保守", money: "理财过于保守" }
        },
        {
            id: 68, name: "五角星五", symbol: "💸", suit: "五角星",
            upright: { meaning: "财务困难，需要帮助", love: "感情困难", career: "工作困难", money: "财务困难" },
            reversed: { meaning: "困难缓解，重新振作", love: "感情改善", career: "工作改善", money: "财务改善" }
        },
        {
            id: 69, name: "五角星六", symbol: "🤝💰", suit: "五角星",
            upright: { meaning: "慷慨分享，公平交易", love: "感情付出", career: "工作得到回报", money: "财务分享" },
            reversed: { meaning: "不公平，自私贪婪", love: "感情不公", career: "工作不公", money: "财务不公" }
        },
        {
            id: 70, name: "五角星七", symbol: "🌱💰", suit: "五角星",
            upright: { meaning: "耐心投资，长期回报", love: "感情需要耐心", career: "工作需要耐心", money: "投资需要耐心" },
            reversed: { meaning: "缺乏耐心，急于求成", love: "感情急躁", career: "工作急躁", money: "投资急躁" }
        },
        {
            id: 71, name: "五角星八", symbol: "🔧", suit: "五角星",
            upright: { meaning: "技能精进，专业发展", love: "感情需要用心", career: "专业技能发展", money: "通过技能赚钱" },
            reversed: { meaning: "技能停滞，缺乏专注", love: "感情不够用心", career: "技能退步", money: "收入下降" }
        },
        {
            id: 72, name: "五角星九", symbol: "🏡💰", suit: "五角星",
            upright: { meaning: "财务独立，享受成果", love: "感情独立", career: "工作独当一面", money: "财务自由" },
            reversed: { meaning: "过度依赖，缺乏独立", love: "感情依赖", career: "工作依赖", money: "财务依赖" }
        },
        {
            id: 73, name: "五角星十", symbol: "👨‍👩‍👧‍👦💰", suit: "五角星",
            upright: { meaning: "家族财富，代代传承", love: "家庭稳定", career: "事业传承", money: "财富传承" },
            reversed: { meaning: "家族负担，财富流失", love: "家庭负担", career: "事业负担", money: "财富损失" }
        },
        {
            id: 74, name: "五角星侍者", symbol: "💰👤", suit: "五角星",
            upright: { meaning: "学习理财，踏实努力", love: "踏实的感情", career: "认真学习", money: "理财学习" },
            reversed: { meaning: "不够踏实，学习不专心", love: "感情不踏实", career: "学习不认真", money: "理财不认真" }
        },
        {
            id: 75, name: "五角星骑士", symbol: "🏇💰", suit: "五角星",
            upright: { meaning: "稳健进取，可靠执行", love: "可靠的恋人", career: "可靠的员工", money: "稳健投资" },
            reversed: { meaning: "过于保守，缺乏进取", love: "感情缺乏激情", career: "工作缺乏进取", money: "投资过于保守" }
        },
        {
            id: 76, name: "五角星王后", symbol: "👸💰", suit: "五角星",
            upright: { meaning: "理财有道，生活富足", love: "富有的恋人", career: "成功的女性", money: "理财专家" },
            reversed: { meaning: "物质主义，过度追求", love: "感情物质化", career: "工作物质化", money: "过度追求财富" }
        },
        {
            id: 77, name: "五角星国王", symbol: "👑💰", suit: "五角星",
            upright: { meaning: "财富王者，事业成功", love: "成功的伴侣", career: "事业有成", money: "财富巨大" },
            reversed: { meaning: "贪婪腐败，失去原则", love: "感情腐败", career: "事业腐败", money: "财富腐败" }
        }
    ]
};

// 获取完整牌组函数
function getFullDeck() {
    return [
        ...TAROT_DECK.majorArcana,
        ...TAROT_DECK.wands,
        ...TAROT_DECK.cups,
        ...TAROT_DECK.swords,
        ...TAROT_DECK.pentacles
    ];
}

// 根据ID获取卡牌
function getCardById(id) {
    const fullDeck = getFullDeck();
    return fullDeck.find(card => card.id === id);
}

// 洗牌函数
function shuffleDeck(deck) {
    const shuffled = [...deck];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// 随机抽取指定数量的牌
function drawCards(count = 1) {
    const fullDeck = getFullDeck();
    const shuffled = shuffleDeck(fullDeck);
    const drawn = shuffled.slice(0, count);

    // 为每张牌随机分配正位或逆位
    return drawn.map(card => ({
        ...card,
        reversed: Math.random() < 0.5,
        position: Math.random() < 0.5 ? 'upright' : 'reversed'
    }));
}

// 牌阵配置
const SPREADS = {
    daily: {
        name: "单日指引",
        positions: 1,
        layout: "daily",
        description: "为你的今日提供智慧指引"
    },
    threecards: {
        name: "三牌阵",
        positions: 3,
        layout: "triangle",
        description: "探索过去、现在、未来的奥秘",
        positionNames: ["过去", "现在", "未来"]
    },
    celtic: {
        name: "凯尔特十字",
        positions: 10,
        layout: "cross",
        description: "深度解析你的人生状况",
        positionNames: [
            "现状", "挑战", "远方过去", "近期过去", "可能未来",
            "近期未来", "你的态度", "外在影响", "内心渴望", "最终结果"
        ]
    }
};

// 根据牌阵类型抽牌
function drawSpread(spreadType) {
    const spread = SPREADS[spreadType];
    if (!spread) {
        throw new Error("未知的牌阵类型");
    }

    const cards = drawCards(spread.positions);
    return {
        spreadInfo: spread,
        cards: cards
    };
}
// PLC 文化价值内容数据（原文摘录，来自 content.md 第四部分，未做任何编造）
// pillar: "professionalism" | "learnability" | "credibility"

const PLC_VALUES = [
  // ---- Professionalism 专业形象 ----
  {
    id: 1,
    pillar: "professionalism",
    nameEn: "Professional Etiquette",
    nameCn: "专业形象",
    keyword: "以礼待人",
    habit: "Habit 1 \"Be Proactive\" 主动积极",
    descEn: "Practice coaching culture and maintain Professional Courtesy attitude to boost team & self confidence.",
    descCn: "展现专业【以礼待人】的行为，培育高维度客服心态与自信。"
  },
  {
    id: 2,
    pillar: "professionalism",
    nameEn: "Expertise",
    nameCn: "专业知识",
    keyword: "价值咨询",
    habit: null,
    descEn: "To expand and apply our expertise with Value Consulting by providing valuable insights with clients & our team.",
    descCn: "扩大和应用我们的专业知识，并向客户宣导及提供【价值咨询】。"
  },
  {
    id: 3,
    pillar: "professionalism",
    nameEn: "Positive Attitude",
    nameCn: "正向思维",
    keyword: "幸福企业文化",
    habit: "Habit 1 \"Be Proactive\" 主动积极",
    descEn: "Be a source of willingness, positive energy, courage, commitment and be supportive for our Team in creating Happiness in our Culture.",
    descCn: "成为同事们的正能量和鼓励来源，主动积极推动【幸福企业文化】的理念。"
  },

  // ---- Learnability 学习力 ----
  {
    id: 4,
    pillar: "learnability",
    nameEn: "Collaborative Learning",
    nameCn: "协作学习",
    keyword: "共同创造",
    habit: "Habit 4 \"Think Win Win\" 双赢思维",
    descEn: "Actively sharing precision knowledge and information to create solutions together.",
    descCn: "分享先驱知识和正确信息，【共同创造】解决方案。"
  },
  {
    id: 5,
    pillar: "learnability",
    nameEn: "Learning Agility",
    nameCn: "敏捷性学习力",
    keyword: "持续更新",
    habit: "Habit 7 \"Sharpen the Saw\" 不断更新",
    descEn: "Stay curious and explore opportunities to learn with an open mind in gaining happiness in Career & Life.",
    descCn: "保持求知的好奇心，寻找提升学习的机会并【持续更新】。"
  },
  {
    id: 6,
    pillar: "learnability",
    nameEn: "Adaptability",
    nameCn: "适应能力",
    keyword: "成长思维",
    habit: "Habit 2 \"Begin with the End in Mind\" 以终为始",
    descEn: "Understand process and result need to be aligned and willing to take up challenges with a growth mindset.",
    descCn: "明确理解以终为始的理念，聚焦成果导向，保持高意愿以【成长思维】面对挑战和机遇。"
  },

  // ---- Credibility 可信度 ----
  {
    id: 7,
    pillar: "credibility",
    nameEn: "Accountability",
    nameCn: "责任心",
    keyword: "主动接受",
    habit: "Habit 3 \"Put First Things First\" 要事第一",
    descEn: "Have courage and understand the purpose of tasks, take ownership of entrusted tasks.",
    descCn: "【主动接受】和承担被委托的任务。"
  },
  {
    id: 8,
    pillar: "credibility",
    nameEn: "Objectivity",
    nameCn: "客观沟通力",
    keyword: "支持性沟通",
    habit: "Habit 5 \"Seek First to Understand, Then to Be Understood\" 知彼解己",
    descEn: "Coaching Culture is our core team support model, we communicate in clarity with un-biased rationale with supportive conversation mindset.",
    descCn: "以清晰、无偏见的进行【支持性沟通】模式。"
  },
  {
    id: 9,
    pillar: "credibility",
    nameEn: "Client Focus",
    nameCn: "客户导向",
    keyword: "创造价值",
    habit: "Habit 6 \"Synergise\" 统合综效",
    descEn: "Listen & be responsive to client needs, continuously create sustainable value that matches clients expectation.",
    descCn: "倾听并回应客户需求，不断更好满足客户需求，持续为客户【创造价值】。"
  }
];

// 支柱元信息（名称、颜色 key，供 style.css / script.js 共用）
const PILLARS = {
  professionalism: {
    nameEn: "Professionalism",
    nameCn: "专业思维",
    colorVar: "--color-professionalism",
    mascot: "assets/mascot-fox.svg",
    mascotAlt: "Orange fox mascot"
  },
  learnability: {
    nameEn: "Learnability",
    nameCn: "持续更新",
    colorVar: "--color-learnability",
    mascot: "assets/mascot-owl.svg",
    mascotAlt: "Mint green owl mascot"
  },
  credibility: {
    nameEn: "Credibility",
    nameCn: "高效可靠",
    colorVar: "--color-credibility",
    mascot: "assets/mascot-shiba.svg",
    mascotAlt: "Sky blue shiba mascot"
  }
};

// 游戏模式二：情境判断题（9题改写自 content.md 第六部分原文，11题为新增原创情境；
// 每支柱题库扩充到 7/7/6 题，实际作答时从题库随机抽3题，"全部挑战"每支柱各抽3题共9题）
const QUIZ_QUESTIONS = [
  // ---- Professionalism：Professional Etiquette（targetId 1）----
  {
    id: 1,
    pillar: "professionalism",
    targetId: 1,
    en: "A client sends you an email with a slightly sharp tone. What is the most PLC-aligned way to respond?",
    cn: "客户发来的电邮语气略显尖锐。以下哪一种回应方式最符合 PLC 精神？",
    options: [
      { en: "Reply calmly and courteously, maintaining professionalism regardless of the client's tone.", cn: "无论客户的语气如何，都保持冷静、有礼，并以专业的方式回应。", correct: true },
      { en: "Point out the valuable insights the client may have overlooked.", cn: "指出客户可能忽略了一些有价值的观点。", correct: false },
      { en: "Use an encouraging and upbeat tone to lighten the mood.", cn: "以鼓励和积极的语气回应，尝试缓和气氛。", correct: false }
    ]
  },
  {
    id: 2,
    pillar: "professionalism",
    targetId: 1,
    en: "You are running five minutes late for a client call. What is the PLC way to handle it?",
    cn: "你预计会迟到五分钟才加入与客户的通话。以下哪一种处理方式最符合 PLC 精神？",
    options: [
      { en: "Send a brief advance notice, apologize courteously, and then join the call.", cn: "提前发送简短通知，并礼貌致歉后再加入通话。", correct: true },
      { en: "Join the call without mentioning the delay and hope no one notices.", cn: "直接加入通话，不提及迟到，并希望没有人注意到。", correct: false },
      { en: "Skip the apology because a few minutes should not matter.", cn: "无需道歉，因为只是迟到几分钟，应该无关紧要。", correct: false }
    ]
  },

  // ---- Professionalism：Expertise（targetId 2）----
  {
    id: 3,
    pillar: "professionalism",
    targetId: 2,
    en: "A client asks a question outside the original scope of work. What is the PLC way to handle it?",
    cn: "客户提出一个超出原定服务范围的问题。以下哪一种处理方式最符合 PLC 精神？",
    options: [
      { en: "Politely decline because the matter is outside the agreed scope.", cn: "礼貌婉拒，因为该事项不在原定服务范围内。", correct: false },
      { en: "Take the opportunity to share relevant expertise and provide value-added insights.", cn: "把握机会分享相关专业知识，并提供具附加价值的见解。", correct: true },
      { en: "Tell the client that you will get back to them later.", cn: "告诉客户稍后再回复。", correct: false }
    ]
  },
  {
    id: 4,
    pillar: "professionalism",
    targetId: 2,
    en: "A client casually mentions a problem unrelated to your project scope. What is the PLC way to respond?",
    cn: "客户随口提到一个与当前项目范围无关的问题。以下哪一种回应方式最符合 PLC 精神？",
    options: [
      { en: "Politely note that it is outside the scope and move on.", cn: "礼貌说明该问题不在服务范围内，然后继续原本的话题。", correct: false },
      { en: "Offer a brief but valuable perspective, even though it is outside the formal scope.", cn: "即使该问题不在正式服务范围内，也主动提供简短而有价值的观点。", correct: true },
      { en: "Ignore it because it is not part of your job.", cn: "不予理会，因为那不是你的职责范围。", correct: false }
    ]
  },

  // ---- Professionalism：Positive Attitude（targetId 3）----
  {
    id: 5,
    pillar: "professionalism",
    targetId: 3,
    en: "A teammate is stressed about a tight deadline. What is the PLC way to support them?",
    cn: "同事因紧迫的截止日期而感到压力。以下哪一种支持方式最符合 PLC 精神？",
    options: [
      { en: "Calmly and professionally explain the correct process.", cn: "冷静且专业地说明正确流程。", correct: false },
      { en: "Be a source of positive energy, encouragement, and support to lift their spirits.", cn: "成为正能量、鼓励与支持的来源，帮助他们提振士气。", correct: true },
      { en: "Share additional tips from your expertise to help them solve the issue faster.", cn: "根据你的专业知识提供额外技巧，帮助他们更快解决问题。", correct: false }
    ]
  },
  {
    id: 6,
    pillar: "professionalism",
    targetId: 3,
    en: "The team has just lost an important pitch. What is the PLC way to respond?",
    cn: "团队刚失去一个重要的提案机会。以下哪一种应对方式最符合 PLC 精神？",
    options: [
      { en: "Analyse exactly what went wrong before saying anything else.", cn: "先仔细分析问题出在哪里，其他事情暂且不谈。", correct: false },
      { en: "Acknowledge the setback, then rally the team with encouragement and positive energy.", cn: "承认这次挫折，并以鼓励和正能量重新凝聚团队士气。", correct: true },
      { en: "Suggest moving on quickly without dwelling on the outcome.", cn: "建议尽快翻篇，不要过度纠结结果。", correct: false }
    ]
  },
  {
    id: 7,
    pillar: "professionalism",
    targetId: 3,
    en: "A new hire seems nervous on their first day. What is the PLC way to help them feel welcome?",
    cn: "新同事在第一天上班时看起来有些紧张。以下哪一种做法最符合 PLC 精神，并能让他们感到受欢迎？",
    options: [
      { en: "Give them a detailed manual and let them read it at their own pace.", cn: "给他们一份详细手册，让他们按自己的步调阅读。", correct: false },
      { en: "Offer warmth, encouragement, and positive energy so they feel supported.", cn: "给予温暖、鼓励与正能量，让他们感受到支持。", correct: true },
      { en: "Let them settle in on their own before checking in later.", cn: "先让他们自行适应，之后再去关心。", correct: false }
    ]
  },

  // ---- Learnability：Collaborative Learning（targetId 4）----
  {
    id: 8,
    pillar: "learnability",
    targetId: 4,
    en: "You have just learned something useful that could help your team. What is the PLC way to act?",
    cn: "你刚学到一项可能对团队有帮助的知识或方法。以下哪一种做法最符合 PLC 精神？",
    options: [
      { en: "Actively share it with the team so you can co-create solutions together.", cn: "主动与团队分享，一起共同创造解决方案。", correct: true },
      { en: "Continue exploring it out of curiosity before sharing it.", cn: "先带着好奇心继续探索，再与团队分享。", correct: false },
      { en: "Wait to see whether the team actually needs it first.", cn: "先观望，看看团队是否真的需要再说。", correct: false }
    ]
  },
  {
    id: 9,
    pillar: "learnability",
    targetId: 4,
    en: "Two teammates have conflicting ideas about how to solve a problem. What is the PLC way to move forward?",
    cn: "两位同事对问题的解决方式有不同看法。以下哪一种推进方式最符合 PLC 精神？",
    options: [
      { en: "Choose the idea that is faster to implement.", cn: "选择较容易或较快速执行的方案。", correct: false },
      { en: "Bring both perspectives together to co-create a stronger solution.", cn: "整合双方观点，共同创造出更完善的解决方案。", correct: true },
      { en: "Let the more senior person's idea prevail by default.", cn: "默认采用资历较深者的意见。", correct: false }
    ]
  },

  // ---- Learnability：Learning Agility（targetId 5）----
  {
    id: 10,
    pillar: "learnability",
    targetId: 5,
    en: "A new tool or method emerges that could change how you work. What is the PLC way to respond?",
    cn: "出现了一项可能改变你工作方式的新工具或新方法。以下哪一种回应最符合 PLC 精神？",
    options: [
      { en: "Stay curious and explore it with an open mind.", cn: "保持好奇心，并以开放的心态去探索。", correct: true },
      { en: "Share it immediately with teammates to create a joint solution.", cn: "立刻分享给团队成员，一起创造解决方案。", correct: false },
      { en: "Adjust your goals because the process and outcome need to be aligned.", cn: "调整目标，因为过程与结果需要保持一致。", correct: false }
    ]
  },
  {
    id: 11,
    pillar: "learnability",
    targetId: 5,
    en: "Your industry has just introduced a major new best practice. What is the PLC way to respond?",
    cn: "你所在的行业刚发布了一项重要的新最佳实践。以下哪一种应对方式最符合 PLC 精神？",
    options: [
      { en: "Continue using the current approach because it still works.", cn: "继续沿用现有做法，因为目前仍然可行。", correct: false },
      { en: "Study it with curiosity and explore how it can improve your work.", cn: "带着好奇心深入研究，并探索它如何优化你的工作。", correct: true },
      { en: "Wait for management to officially announce a change.", cn: "等待管理层正式宣布改变后再行动。", correct: false }
    ]
  },

  // ---- Learnability：Adaptability（targetId 6）----
  {
    id: 12,
    pillar: "learnability",
    targetId: 6,
    en: "The project direction suddenly changes midway. What is the PLC way to react?",
    cn: "项目进行到一半时，方向突然改变。以下哪一种应对方式最符合 PLC 精神？",
    options: [
      { en: "Recognise that the process and outcome need to be realigned, and take on the challenge with a growth mindset.", cn: "理解过程与结果需要重新校准，并以成长思维迎接挑战。", correct: true },
      { en: "Look for opportunities to learn something new from the change.", cn: "从这个变化中寻找学习新事物的机会。", correct: false },
      { en: "Share the new information with the team immediately.", cn: "立刻将新信息分享给团队。", correct: false }
    ]
  },
  {
    id: 13,
    pillar: "learnability",
    targetId: 6,
    en: "A client suddenly requests an outcome that is completely different from what was originally agreed. What is the PLC way to respond?",
    cn: "客户突然提出一个与原先约定完全不同的成果要求。以下哪一种应对方式最符合 PLC 精神？",
    options: [
      { en: "Refuse because it does not match the original agreement.", cn: "直接拒绝，因为这与原先约定不符。", correct: false },
      { en: "Take on the challenge with a growth mindset, realigning the process and outcome together.", cn: "以成长思维迎接挑战，并重新校准过程与成果。", correct: true },
      { en: "Complain to the team about the sudden change.", cn: "向团队抱怨这项突如其来的改变。", correct: false }
    ]
  },
  {
    id: 14,
    pillar: "learnability",
    targetId: 6,
    en: "You are transferred to a new team with an unfamiliar workflow. What is the PLC way to adjust?",
    cn: "你被调到一个流程不熟悉的新团队。以下哪一种调整方式最符合 PLC 精神？",
    options: [
      { en: "Insist on using your old workflow because it worked before.", cn: "坚持使用原有工作流程，因为过去一直有效。", correct: false },
      { en: "Embrace the challenge with a growth mindset and align yourself with the new process.", cn: "以成长思维拥抱挑战，并积极配合新的工作流程。", correct: true },
      { en: "Wait for someone to guide you through every step.", cn: "等待别人一步一步带着你完成所有工作。", correct: false }
    ]
  },

  // ---- Credibility：Accountability（targetId 7）----
  {
    id: 15,
    pillar: "credibility",
    targetId: 7,
    en: "You are assigned a task outside your comfort zone. What is the PLC way to respond?",
    cn: "你被交付一项超出自己舒适圈的任务。以下哪一种应对方式最符合 PLC 精神？",
    options: [
      { en: "Have the courage to understand its purpose and take ownership of it.", cn: "鼓起勇气了解任务的目的，并主动承担责任。", correct: true },
      { en: "Clearly and objectively communicate your concerns.", cn: "清楚且不带偏见地表达你的顾虑。", correct: false },
      { en: "Focus on how the task serves the client's needs.", cn: "专注于这项任务如何满足客户需求。", correct: false }
    ]
  },
  {
    id: 16,
    pillar: "credibility",
    targetId: 7,
    en: "You realise that you made a mistake in a deliverable that has already been sent to the client. What is the PLC way to respond?",
    cn: "你发现已交付给客户的成果中出现错误。以下哪一种处理方式最符合 PLC 精神？",
    options: [
      { en: "Take ownership, notify the client courageously, and correct the error promptly.", cn: "主动承担责任，勇敢通知客户，并尽快修正错误。", correct: true },
      { en: "Wait to see whether the client notices it first.", cn: "先观察客户是否会发现该错误。", correct: false },
      { en: "Correct it quietly without informing anyone.", cn: "悄悄修正，不向任何人说明。", correct: false }
    ]
  },

  // ---- Credibility：Objectivity（targetId 8）----
  {
    id: 17,
    pillar: "credibility",
    targetId: 8,
    en: "You disagree with a colleague's approach. What is the PLC way to communicate?",
    cn: "你不认同同事的做法。以下哪一种沟通方式最符合 PLC 精神？",
    options: [
      { en: "Communicate clearly and without bias, using a supportive conversation mindset.", cn: "以支持性沟通为基础，清晰且不带偏见地表达观点。", correct: true },
      { en: "Take ownership and do it your way to get the task completed.", cn: "直接主导，并按照自己的方式完成任务。", correct: false },
      { en: "Focus first on what the client would prefer.", cn: "先考虑客户可能更倾向的做法。", correct: false }
    ]
  },
  {
    id: 18,
    pillar: "credibility",
    targetId: 8,
    en: "A teammate gives you feedback that feels overly critical. What is the PLC way to respond?",
    cn: "同事给你的反馈让你觉得过于苛刻。以下哪一种回应方式最符合 PLC 精神？",
    options: [
      { en: "Become defensive and explain why they are wrong.", cn: "采取防卫姿态，并解释为什么对方是错的。", correct: false },
      { en: "Listen with an open and unbiased mindset, then respond in a supportive manner.", cn: "以开放且不带偏见的心态倾听，并以支持性的方式回应。", correct: true },
      { en: "Ignore the feedback because it feels unfair.", cn: "因为觉得不公平，所以选择忽略这项反馈。", correct: false }
    ]
  },

  // ---- Credibility：Client Focus（targetId 9）----
  {
    id: 19,
    pillar: "credibility",
    targetId: 9,
    en: "A client's needs appear to be evolving beyond the original agreement. What is the PLC way to respond?",
    cn: "客户的需求似乎已发展到原先约定范围以外。以下哪一种应对方式最符合 PLC 精神？",
    options: [
      { en: "Listen and respond proactively, continuously creating sustainable value that meets their expectations.", cn: "认真倾听并积极回应，持续创造符合客户期待的可持续价值。", correct: true },
      { en: "Clearly and objectively communicate the service boundaries.", cn: "清楚且客观地沟通服务边界。", correct: false },
      { en: "Take ownership of delivering exactly what was originally promised.", cn: "主动承担责任，精准交付原先承诺的内容。", correct: false }
    ]
  },
  {
    id: 20,
    pillar: "credibility",
    targetId: 9,
    en: "A long-time client has not been in touch for a while. What is the PLC way to re-engage them?",
    cn: "一位长期合作的客户已有一段时间未联系。以下哪一种重新建立联系的方式最符合 PLC 精神？",
    options: [
      { en: "Wait for them to contact you first because they know how to reach you.", cn: "等待客户主动联系，因为他们知道如何找到你。", correct: false },
      { en: "Proactively check in and explore how you can continue creating value for them.", cn: "主动联系客户，了解近况，并探索如何继续为他们创造价值。", correct: true },
      { en: "Only reach out when you have something to sell.", cn: "只有在需要推销产品或服务时才联系客户。", correct: false }
    ]
  }
];

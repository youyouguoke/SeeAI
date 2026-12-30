/**
 * 共享界面文案（中文）—— 页内主要内容以各页面/MDX 内容为准。
 */
export const zh = {
  locale: 'zh',
  htmlLang: 'zh-CN',
  site: {
    name: 'SeeAI',
    title: 'SeeAI — 看清 AI 如何真正运作',
    tagline: '交互式 AI 概念学习平台',
    description:
      'SeeAI 用真实企业场景与交互演示讲清企业 AI：本体论——AI 如何理解企业世界；数字员工——AI 如何在企业里承担工作；Agent（智能体）——AI 如何完成多步任务。',
  },
  header: {
    badge: '交互式 AI 概念',
    nav: {
      concepts: '概念',
      methodology: '方法论',
      ontology: '本体论 · Ontology',
      digitalEmployee: '数字员工 · Digital Employee',
      agent: 'Agent · 智能体',
    },
  },
  lang: {
    label: '语言',
    zh: '中文',
    en: 'English',
    switchToEn: 'English',
  },
  footer: {
    tagline: 'Understand AI by Seeing It in Action.',
    note: '确定性教学演示 · 不调用外部 LLM API',
    allConcepts: '所有概念',
    methodology: '方法论',
    privacy: '隐私政策',
    terms: '使用条款',
    contact: '联系我们',
  },
  common: {
    minExperience: '分钟交互体验',
    readingTime: '阅读时长',
    concept: '概念',
    beginReading: '开始阅读',
    scenario: '场景',
  },
  /** 首页。键与 en.ts 互锁；次按钮锚点 #concepts；主按钮与页尾进入 /zh/ontology。 */
  home: {
    hero: {
      sentence: '看见 AI 怎么工作，才真正懂',
      ctaPrimary: '进入本体论演示',
      ctaPrimaryHref: '/zh/ontology',
      ctaSecondary: '浏览概念',
      ctaSecondaryHref: '#concepts',
    },
    steps: {
      eyebrow: '三步怎么学',
      title: '看到问题 → 看到区别 → 自己试一次',
      seeProblem: {
        title: '看到问题',
        body: '先碰到一个真实的企业问题，看清少了哪一层，答案就会错。',
      },
      seeDifference: {
        title: '看到区别',
        body: '把两种做法并排放开，看清多出来的结构怎样改变结果。',
      },
      tryOnce: {
        title: '自己试一次',
        body: '亲手走完一遍交互演示，把看见的机制变成自己的判断。',
      },
    },
    concepts: {
      title: '已发布的概念',
      outcomeLabel: '学完能看懂什么',
      ontology: {
        title: '本体论',
        outcome: 'AI 怎样把对象、关系和业务动作组织成可推理的企业上下文，而不只是搜到散落的字段。',
        cta: '进入本体论',
        href: '/zh/ontology',
      },
      digitalEmployee: {
        title: '数字员工',
        outcome: 'AI 怎样以明确角色、授权和人工监督承担一项工作，而不只是回答一句问题。',
        cta: '进入数字员工',
        href: '/zh/digital-employee',
      },
      agent: {
        title: '智能体',
        outcome: 'AI 怎样从目标走到规划、工具和行动，并在看到结果后调整下一步。',
        cta: '进入智能体',
        href: '/zh/agent',
      },
    },
    audience: {
      title: '适合谁',
      practitioner: {
        who: '企业 AI 从业者',
        benefit: '拿到一次能当场演示的机制，用来向同事讲清这个概念在企业里为什么成立。',
      },
      productManager: {
        who: '产品经理',
        benefit: '看清概念的边界，知道产品该建模什么，什么不该交给说不清的黑箱。',
      },
      manager: {
        who: '管理者',
        benefit: '用几分钟看懂一项 AI 能力实际在做什么，再判断值不值得投入。',
      },
      beginner: {
        who: '初学者',
        benefit: '不必先背术语，先看见它怎么工作，再记住它叫什么。',
      },
    },
    faq: {
      title: '常见问题',
      what: {
        q: '这是什么？',
        a: 'SeeAI 用交互演示讲企业 AI 概念。你看见本体论、智能体和数字员工怎么工作，而不是只读一段定义。',
      },
      difference: {
        q: '与普通 AI 解释有何不同？',
        a: '普通解释停在定义和比喻。这里你先看到问题，再看到区别，然后自己走一遍演示。',
      },
      fee: {
        q: '要不要付费？',
        a: '不用。已发布的概念可以直接打开，没有付费步骤。',
      },
      duration: {
        q: '多久能看懂一个概念？',
        a: '大约几分钟。走完三步并自己试一次，就能说清这个概念在企业里怎么工作。',
      },
    },
    closing: {
      title: '再进入一次演示',
      body: '本体论是第一个交互演示。',
      cta: '再次进入本体论演示',
      href: '/zh/ontology',
    },
  },
  /** 概念页页顶与返回首页。不改演示正文。 */
  conceptPage: {
    home: '首页',
    backHome: '返回首页',
    demoLabel: '交互演示',
    topNote: '本页是交互演示。看完后返回首页，继续下一个概念。',
  },
};

export type UIStrings = typeof zh;

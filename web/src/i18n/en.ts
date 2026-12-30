import type { UIStrings } from './zh';

/**
 * Shared UI strings (English) — shape is locked to UIStrings at compile time.
 */
export const en: UIStrings = {
  locale: 'en',
  htmlLang: 'en',
  site: {
    name: 'SeeAI',
    title: 'SeeAI — Understand AI by Seeing It in Action',
    tagline: 'Interactive AI Concept Learning',
    description:
      'SeeAI teaches enterprise AI through real business scenarios and interactive simulations: Ontology — how AI understands the enterprise world; Digital Employee — how AI takes on work within it; Agent — how AI completes multi-step tasks.',
  },
  header: {
    badge: 'Interactive AI Concepts',
    nav: {
      concepts: 'Concepts',
      methodology: 'Methodology',
      ontology: 'Ontology',
      digitalEmployee: 'Digital Employee',
      agent: 'Agent',
    },
  },
  lang: {
    label: 'Language',
    zh: '中文',
    en: 'English',
    switchToEn: 'English',
  },
  footer: {
    tagline: 'Understand AI by Seeing It in Action.',
    note: 'Deterministic pedagogical simulation · No external LLM API calls',
    allConcepts: 'All Concepts',
    methodology: 'Methodology',
    privacy: 'Privacy',
    terms: 'Terms',
    contact: 'Contact',
  },
  common: {
    minExperience: 'min interactive experience',
    readingTime: 'Reading time',
    concept: 'Concept',
    beginReading: 'Begin reading',
    scenario: 'Scenario',
  },
  /** Homepage. Keys locked to zh; secondary anchor #concepts; primary and closing go to /en/ontology. */
  home: {
    hero: {
      sentence: 'See how AI works, and you truly understand.',
      ctaPrimary: 'Enter the Ontology demo',
      ctaPrimaryHref: '/en/ontology',
      ctaSecondary: 'Browse concepts',
      ctaSecondaryHref: '#concepts',
    },
    steps: {
      eyebrow: 'Three steps to learn',
      title: 'See the problem → See the difference → Try it once yourself',
      seeProblem: {
        title: 'See the problem',
        body: 'Start with a real enterprise problem, and see which missing layer makes the answer wrong.',
      },
      seeDifference: {
        title: 'See the difference',
        body: 'Set the two approaches side by side, and see how the added structure changes the result.',
      },
      tryOnce: {
        title: 'Try it once yourself',
        body: 'Walk through the interactive demo yourself, and turn what you saw into your own judgment.',
      },
    },
    concepts: {
      title: 'Published concepts',
      outcomeLabel: 'What you will understand',
      ontology: {
        title: 'Ontology',
        outcome: 'How AI organizes objects, relationships, and business actions into enterprise context it can reason over, not just scattered fields it can search.',
        cta: 'Enter Ontology',
        href: '/en/ontology',
      },
      digitalEmployee: {
        title: 'Digital Employee',
        outcome: 'How AI takes on a piece of work as a defined role, with access, limits, and human oversight, not just an answer to a question.',
        cta: 'Enter Digital Employee',
        href: '/en/digital-employee',
      },
      agent: {
        title: 'Agent',
        outcome: 'How AI moves from a goal to a plan, tools, and action, then adjusts the next step after what it observes.',
        cta: 'Enter Agent',
        href: '/en/agent',
      },
    },
    audience: {
      title: 'Who it is for',
      practitioner: {
        who: 'Enterprise AI practitioners',
        benefit: 'You get a mechanism you can demonstrate on the spot, so colleagues can see why the concept holds inside a company.',
      },
      productManager: {
        who: 'Product managers',
        benefit: 'You see where the concept stops, so you know what the product should model and what not to leave unexplained.',
      },
      manager: {
        who: 'Managers',
        benefit: 'In a few minutes you see what an AI capability actually does, and then you can judge whether it is worth backing.',
      },
      beginner: {
        who: 'Beginners',
        benefit: 'You skip the glossary, see how it works first, and only then remember the name.',
      },
    },
    faq: {
      title: 'Common questions',
      what: {
        q: 'What is this?',
        a: 'SeeAI teaches enterprise AI concepts with interactive demos. You see how ontology, agents, and digital employees work, instead of only reading a definition.',
      },
      difference: {
        q: 'How is this different from a typical AI explanation?',
        a: 'A typical explanation stops at a definition or a metaphor. Here you see the problem, see the difference, then walk through the demo yourself.',
      },
      fee: {
        q: 'Do I need to pay?',
        a: 'No. Published concepts open directly, with no payment step.',
      },
      duration: {
        q: 'How long does it take to understand one concept?',
        a: 'A few minutes. After the three steps and one try yourself, you can explain how that concept works in an enterprise.',
      },
    },
    closing: {
      title: 'Enter the demo once more',
      body: 'Ontology is the first interactive demo.',
      cta: 'Enter the Ontology demo again',
      href: '/en/ontology',
    },
  },
  /** Concept page top and return home. Demo body copy stays unchanged. */
  conceptPage: {
    home: 'Home',
    backHome: 'Back to homepage',
    demoLabel: 'Interactive demo',
    topNote: 'This page is the interactive demo. When you finish, return home and continue with the next concept.',
  },
};

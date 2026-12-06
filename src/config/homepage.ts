export type HomepageSectionState<T, TReason extends string> =
  | { readonly content: T; readonly status: 'published' }
  | { readonly reason: TReason; readonly status: 'withheld' }

export interface HomepageLink {
  readonly href: string
  readonly label: string
}

export interface HomepageStatement {
  readonly description: string
  readonly title: string
}

export interface HomepageStep extends HomepageStatement {
  readonly number: string
}

export interface HomepageFaq {
  readonly answer: string
  readonly question: string
}

export interface HomepageProject {
  readonly href: string
  readonly summary: string
  readonly title: string
}

export interface HomepageTestimonial {
  readonly attribution: string
  readonly quote: string
}

export interface HomepageInsight {
  readonly href: string
  readonly title: string
}

export interface HomepageCareer {
  readonly href: string
  readonly title: string
}

const homepageDescription =
  'Codedway helps teams shape, design, and engineer useful digital products through clear strategy, thoughtful experience design, and dependable technology.'

export const homepageContent = {
  metadata: {
    description: homepageDescription,
    title: 'Codedway — Thoughtful digital products, built with clarity',
  },
  hero: {
    heading: 'Complex software, made clear—and built to last.',
    introduction:
      'Codedway brings product strategy, experience design, and software engineering together to shape dependable digital products and platforms.',
    primaryAction: { href: '/contact', label: 'Start a conversation' },
    secondaryAction: { href: '#services', label: 'Explore our capabilities' },
  },
  positioning: {
    heading: 'From ambiguity to a clear way forward.',
    introduction:
      'Strong digital products connect a real need, a considered experience, and technology that can be maintained.',
    statements: [
      {
        title: 'Clarity at the start',
        description: 'Understand the context before choosing the direction.',
      },
      {
        title: 'People in the decisions',
        description: 'Make choices understandable to the people they affect.',
      },
      {
        title: 'Quality in the details',
        description: 'Consider accessibility, performance, and maintainability together.',
      },
    ],
  },
  why: {
    heading: 'Clarity is a delivery advantage.',
    statements: [
      {
        title: 'Start with the problem',
        description: 'Clarify the need before choosing the solution.',
      },
      {
        title: 'Make complexity legible',
        description: 'Turn competing requirements into a path people can understand.',
      },
      {
        title: 'Build for change',
        description: 'Favor clear systems that can be maintained and evolved.',
      },
    ],
  },
  approach: {
    heading: 'Make the complex feel workable.',
    introduction:
      'A connected product process keeps strategy, design, and engineering moving in the same direction.',
    steps: [
      {
        number: '01',
        title: 'Understand',
        description: 'Learn the context, constraints, and people involved.',
      },
      {
        number: '02',
        title: 'Shape',
        description: 'Define the problem, priorities, and decisions that matter.',
      },
      {
        number: '03',
        title: 'Build',
        description: 'Design and engineer the experience as one coherent system.',
      },
      {
        number: '04',
        title: 'Evolve',
        description: 'Test, learn, and refine with maintainability in view.',
      },
    ],
  },
  technology: {
    heading: 'Technology in service of the product.',
    introduction:
      'The current toolkit supports fast, accessible interfaces, structured content, and maintainable delivery.',
    items: ['Next.js', 'React', 'TypeScript', 'Payload CMS', 'PostgreSQL', 'Vercel'],
  },
  culture: {
    heading: 'Good work is a human practice.',
    introduction:
      'Clear questions, careful listening, and shared context keep product, design, and engineering moving together.',
    statements: [
      {
        title: 'Listen before deciding',
        description: 'Begin with the people, context, and constraints around the work.',
      },
      {
        title: 'Share work early',
        description: 'Make progress visible while decisions are still easy to improve.',
      },
      {
        title: 'Care for the handoff',
        description: 'Leave clear systems and shared understanding behind.',
      },
    ],
  },
  faq: {
    heading: 'Useful answers, before we begin.',
    introduction: 'Straight answers to common questions about working with Codedway.',
    items: [
      {
        question: 'What kind of work does Codedway take on?',
        answer:
          'Codedway helps shape, design, and engineer digital products, from early product definition through interface and platform implementation.',
      },
      {
        question: 'When should we involve you?',
        answer:
          'You can start the conversation while the problem is still taking shape or when an existing product needs a clearer way forward.',
      },
      {
        question: 'Can you work with an existing team?',
        answer:
          'The right working model depends on the challenge. Share your team context and we can determine whether Codedway is a suitable fit.',
      },
      {
        question: 'What happens after launch?',
        answer:
          'Any support after launch is agreed around the product’s needs, from focused iteration to ongoing technical improvement.',
      },
    ],
  },
  contact: {
    heading: 'Bring the challenge. We’ll help make the path clear.',
    introduction:
      'Share what you are working through, and we can begin with a focused conversation.',
    action: { href: '/contact', label: "Let's Talk" },
  },
  selectedWork: {
    status: 'withheld',
    reason: 'verified-projects-required',
  },
  testimonials: {
    status: 'withheld',
    reason: 'verified-testimonials-required',
  },
  insights: {
    status: 'withheld',
    reason: 'published-articles-required',
  },
  careers: {
    status: 'withheld',
    reason: 'confirmed-open-roles-required',
  },
} as const satisfies {
  metadata: { description: string; title: string }
  hero: {
    heading: string
    introduction: string
    primaryAction: HomepageLink
    secondaryAction: HomepageLink
  }
  positioning: {
    heading: string
    introduction: string
    statements: readonly HomepageStatement[]
  }
  why: { heading: string; statements: readonly HomepageStatement[] }
  approach: {
    heading: string
    introduction: string
    steps: readonly HomepageStep[]
  }
  technology: { heading: string; introduction: string; items: readonly string[] }
  culture: {
    heading: string
    introduction: string
    statements: readonly HomepageStatement[]
  }
  faq: { heading: string; introduction: string; items: readonly HomepageFaq[] }
  contact: { heading: string; introduction: string; action: HomepageLink }
  selectedWork: HomepageSectionState<readonly HomepageProject[], 'verified-projects-required'>
  testimonials: HomepageSectionState<readonly HomepageTestimonial[], 'verified-testimonials-required'>
  insights: HomepageSectionState<readonly HomepageInsight[], 'published-articles-required'>
  careers: HomepageSectionState<readonly HomepageCareer[], 'confirmed-open-roles-required'>
}

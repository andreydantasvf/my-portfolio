export type Project = {
  title: string;
  imgURL: string;
  details: string;
  technologies: string[];
  webLink?: string;
  githubLink?: string;
};

export const projects: Project[] = [
  {
    title: 'Flotte',
    imgURL: '/projects/flotte.png',
    details:
      'Gestão de frotas para mais de 30 prefeituras e 3 mil veículos, com abastecimento validado por QR Code no posto.',
    technologies: [
      'Next.js',
      'NestJS',
      'PostgreSQL',
      'TypeORM',
      'Capacitor',
      'Sentry',
      'Better Stack'
    ],
    webLink: 'https://flotte.com.br'
  },
  {
    title: 'Patos Empregos',
    imgURL: '/projects/patosempregos.png',
    details:
      'Plataforma de vagas de emprego com painel para empresas, pagamento via PIX (Mercado Pago com webhooks) e publicação automática no site e em um grupo do WhatsApp via bot.',
    technologies: [
      'Next.js',
      'TypeScript',
      'TailwindCSS',
      'Express',
      'Prisma',
      'PostgreSQL',
      'Mercado Pago',
      'Evolution API',
      'Docker'
    ],
    webLink: 'https://patos-empregos-demo.vercel.app',
    githubLink: 'https://github.com/andreydantasvf/patos-empregos'
  },
  {
    title: 'Racing of Legends',
    imgURL: '/projects/racing-of-legends.png',
    details:
      'Crie campeonatos de League of Legends com seus amigos. Pontuação customizável baseada em kills, mortes, assistências e muito mais.',
    technologies: [
      'Next.js',
      'TypeScript',
      'TailwindCSS',
      'Nest.js',
      'Prisma',
      'PostgreSQL',
      'Redis',
      'BullMQ',
      'LUA',
      'Docker'
    ],
    githubLink: 'https://github.com/andreydantasvf/racing-of-legends'
  },
  {
    title: 'Auto Aula',
    imgURL: '/projects/autoaula.png',
    details:
      'Plataforma que conecta alunos a instrutores de direção. O aluno encontra instrutores, compra planos de aula e agenda horários; o instrutor gerencia disponibilidade, planos e recebimentos, com pagamentos via PIX pelo Mercado Pago.',
    technologies: [
      'Next.js',
      'TypeScript',
      'TailwindCSS',
      'Nest.js',
      'TypeORM',
      'PostgreSQL',
      'Mercado Pago',
      'Google OAuth',
      'Resend',
      'Cloudinary'
    ],
    webLink: 'https://auto-aula-demo.vercel.app',
    githubLink: 'https://github.com/andreydantasvf/auto-aula'
  },
  {
    title: 'Meu Dinheirinho',
    imgURL: '/projects/meu-dinheirinho.png',
    details:
      'App de controle financeiro pessoal instalável como PWA: lançamentos por conta e categoria, cartões de crédito com fatura e limite, compras parceladas, gastos fixos, metas mensais e lembretes via Web Push e Discord, com login por Face ID.',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'TanStack Query',
      'TailwindCSS',
      'Express',
      'Prisma',
      'SQLite',
      'PWA',
      'Docker'
    ],
    webLink: 'https://meu-dinheirinho-demo.vercel.app',
    githubLink: 'https://github.com/andreydantasvf/meu-dinheirinho'
  },
  {
    title: 'Nara Instrutora',
    imgURL: '/projects/nara-instrutora.png',
    details:
      'Site e sistema de agendamento de aulas de direção para uma instrutora autônoma. Landing page com SEO local e contato por WhatsApp, e um painel com agenda, disponibilidade configurável e links de pré-agendamento para os alunos escolherem horários sem precisar de conta.',
    technologies: [
      'Next.js',
      'TypeScript',
      'TailwindCSS',
      'shadcn/ui',
      'PostgreSQL',
      'Prisma',
      'Better Auth',
      'Vercel'
    ],
    webLink: 'https://narainstrutora.com.br'
  }
];

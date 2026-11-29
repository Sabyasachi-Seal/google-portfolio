export const siteUrl = 'https://www.sabyasachiseal.com'
export const siteName = 'Sabyasachi Seal'
export const professionalTitle = 'GenAI & ML Engineer'
export const socialImage = `${siteUrl}/images/social-card.jpg`

export const defaultDescription =
  'Official website of Sabyasachi Seal, GenAI and ML engineer at Tata Consultancy Services. Explore his AI, cloud and DevOps projects, writing and profiles.'

export const pageSeo: Record<string, { title: string; description: string }> = {
  '/': {
    title: `${siteName} | ${professionalTitle}`,
    description: defaultDescription,
  },
  '/projects': {
    title: `AI, Cloud & Software Projects | ${siteName}`,
    description: `Explore software, AI, cloud and DevOps projects built by ${siteName}, with source code and project details on GitHub.`,
  },
  '/skills': {
    title: `AI, Cloud & Engineering Skills | ${siteName}`,
    description: `Explore ${siteName}'s connected technology graph: languages, agentic AI, cloud platforms, DevOps, backend systems, and the projects that connect them.`,
  },
  '/blogs': {
    title: `AI, Cloud & DevOps Articles | ${siteName}`,
    description: `Read articles by ${siteName} about generative AI, cloud computing, DevOps, AWS and software engineering.`,
  },
  '/videos': {
    title: `Technology Videos | ${siteName}`,
    description: `Watch technology tutorials and project videos by ${siteName}, covering cloud computing, DevOps and software development.`,
  },
  '/images': {
    title: `Photos & Project Images | ${siteName}`,
    description: `Photos and project images from ${siteName}'s official portfolio.`,
  },
  '/playground': {
    title: `The Search Playground | ${siteName}`,
    description: `Explore ${siteName}'s interactive portfolio playground: projects, agentic AI architecture, career, identity, community and hidden surprises.`,
  },
  '/playground/badge': {
    title: `Flip My ID | ${siteName}`,
    description: `Meet ${siteName}, GenAI and ML engineer, cloud builder and community enthusiast. Flip an interactive badge to discover both sides.`,
  },
  '/playground/projects': {
    title: `Explore Selected Work | ${siteName}`,
    description: `Explore selected AI, cloud, automation and web projects by ${siteName}, with technical context and links to source code and demos.`,
  },
  '/playground/career': {
    title: `Query My Career | ${siteName}`,
    description: `Explore ${siteName}'s experience, education and developer communities through an interactive, accessible career terminal.`,
  },
  '/playground/community': {
    title: `Beyond the Code | ${siteName}`,
    description: `A gallery for ${siteName}'s developer community, speaking, travel, music and moments beyond engineering.`,
  },
  '/playground/agent-lab': {
    title: `Agentic AI Architecture Lab | ${siteName}`,
    description: `Trace agentic AI workflows with ${siteName}: explore incident remediation, data-quality assistance and predictive maintenance architectures.`,
  },
  '/playground/surprises': {
    title: `Hidden Surprises | ${siteName}`,
    description: `A few playful search experiments and a familiar dinosaur, hidden in ${siteName}'s portfolio playground.`,
  },
}

export const profileStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: siteName,
      description: defaultDescription,
      publisher: { '@id': `${siteUrl}/#person` },
      inLanguage: 'en',
    },
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}/#profile`,
      url: `${siteUrl}/`,
      name: `${siteName} | ${professionalTitle}`,
      description: defaultDescription,
      isPartOf: { '@id': `${siteUrl}/#website` },
      about: { '@id': `${siteUrl}/#person` },
      mainEntity: { '@id': `${siteUrl}/#person` },
      inLanguage: 'en',
    },
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: siteName,
      givenName: 'Sabyasachi',
      familyName: 'Seal',
      alternateName: 'sabyasachiseal',
      url: `${siteUrl}/`,
      image: `${siteUrl}/images/profile.jpg`,
      description: defaultDescription,
      jobTitle: 'GenAI and ML Engineer',
      worksFor: {
        '@type': 'Organization',
        name: 'Tata Consultancy Services',
        url: 'https://www.tcs.com/',
      },
      homeLocation: {
        '@type': 'City',
        name: 'Kolkata',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Techno Main Salt Lake',
      },
      knowsAbout: [
        'Generative AI',
        'Machine Learning',
        'Cloud Computing',
        'DevOps',
      ],
      sameAs: [
        'https://github.com/Sabyasachi-Seal',
        'https://www.linkedin.com/in/sabyasachi-seal-4461711bb/',
        'https://x.com/sabyasachi_seal',
        'https://medium.com/@yoboy907',
        'https://www.youtube.com/channel/UC5VBAKQWkYdrALsQ_W8woCg',
        'https://leetcode.com/u/sabyasachiseal/',
        'https://builder.aws.com/community/@seal',
      ],
    },
  ],
}

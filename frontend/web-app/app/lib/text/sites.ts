const NAME = 'PRJ // ZERO';

export const SITE_TEXT = {
  name: NAME,
  subtitle: 'Gameified Social media. (Alpha Build)',
  description: '',
  notes: '',

  alpha: {
    title: 'Project Zero - Alpha Build',
    notes: [
      'This is a demo for Project ZERO',
      'Changes made to improve reliability.',
      'Please report any issues or feedback to the team.',
      'Database will reset anytime.',
      'Visit the repository at https://github.com/runvicm/project-zero-dev for more details and updates.',
    ],
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} ${NAME}. All rights reserved.`,
    links: [
      { label: 'Terms', path: '/terms' },
      { label: 'Privacy', path: '/privacy' },
      { label: 'Contact', path: '/contact' },
    ],
  },
} as const;

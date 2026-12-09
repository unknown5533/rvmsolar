export const sitePages = [
  { path: '/', title: 'Renewable Energy Land & Project Solutions', description: 'RVM Renewable Energy Private Limited provides land, wind and solar project support, documentation and liaisoning.' },
  { path: '/about', title: 'About RVM Renewable Energy', description: 'Learn about RVM Renewable Energy, its vision, mission, values and approach to renewable energy projects.' },
  { path: '/capabilities', title: 'Renewable Energy Project Capabilities', description: 'Explore RVM capabilities in land procurement, project development, liaisoning, documentation and execution support.' },
  { path: '/projects', title: 'Renewable Energy Projects in Maharashtra', description: 'Review RVM project records for Ausa, Parli and Chakur in Maharashtra.' },
  { path: '/leadership', title: 'RVM Leadership & Team', description: 'Meet the leadership and team members listed in RVM Renewable Energy company material.' },
  { path: '/gallery', title: 'RVM Project Execution Gallery', description: 'View company presentation and project execution imagery supplied by RVM Renewable Energy.' },
  { path: '/careers', title: 'Careers at RVM Renewable Energy', description: 'Career information and locally validated application details for RVM Renewable Energy.' },
  { path: '/contact', title: 'Contact RVM Renewable Energy', description: 'Contact RVM Renewable Energy Private Limited in Aurangabad, Maharashtra.' },
]

export const getProjectPageMeta = (name, location) => ({
  title: `${name} Renewable Energy Project`,
  description: `Review recorded project details for ${name}, ${location}, Maharashtra.`,
})

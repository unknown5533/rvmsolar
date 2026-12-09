function normalizeSiteUrl(value) {
  try {
    const url = new URL(value)
    return ['http:', 'https:'].includes(url.protocol) ? url.origin : ''
  } catch {
    return ''
  }
}

export const companyProfile = {
  name: 'RVM Renewable Energy Private Limited',
  shortName: 'RVM Renewable Energy',
  tagline: 'Trusted Partner for Renewable Energy Projects',
  overview: 'RVM Renewable Energy Private Limited provides end-to-end land and project solutions for renewable energy projects, with wind and solar project support, documentation, and liaisoning.',
  vision: 'To become India’s most trusted and preferred partner for renewable energy projects.',
  mission: [
    'Deliver quality and reliable services',
    'Build long-term partnerships',
    'Ensure timely and efficient execution',
    'Maintain legal compliance',
    'Drive sustainable growth',
  ],
  values: [
    { name: 'Integrity', description: 'Conduct every project with honesty, transparency and accountability.' },
    { name: 'Commitment', description: 'Deliver every assignment on time without compromising quality.' },
    { name: 'Professional excellence', description: 'Maintain high standards in execution, documentation and client service.' },
    { name: 'Safety', description: 'Promote a culture where safety is the first priority in every activity.' },
    { name: 'Innovation', description: 'Adopt modern technologies and efficient processes to improve project delivery.' },
    { name: 'Sustainability', description: 'Support clean energy initiatives and long-term environmental and social value.' },
  ],
  statedStrengths: [
    { title: 'End-to-end solutions', description: 'Complete land and project solutions from identification to execution.' },
    { title: 'Experienced team', description: 'Skilled professionals with domain knowledge and industry experience.' },
    { title: 'Strong local network', description: 'Relationships with landowners, local authorities and government offices.' },
    { title: 'Legal and compliant', description: 'Legal documentation and statutory compliance at each project step.' },
    { title: 'Timely delivery', description: 'Efficient planning and fast execution to support on-time project delivery.' },
    { title: 'Client focused', description: 'Transparency, quality and long-term partnerships.' },
  ],
  capabilities: [
    {
      id: 'land-acquisition', title: 'Land procurement and acquisition',
      description: 'Land acquisition, leasing, purchase, and farmer and landowner coordination.',
      items: ['Land acquisition', 'Land leasing', 'Land purchase', 'Farmer and landowner coordination'],
    },
    {
      id: 'project-development', title: 'Project planning and development',
      description: 'Site identification, feasibility, project planning, scheduling and technical coordination.',
      items: ['Site identification and feasibility', 'Project planning and scheduling', 'Infrastructure development support', 'Technical coordination'],
    },
    {
      id: 'liaisoning-approvals', title: 'Liaisoning and government approvals',
      description: 'Government liaisoning, statutory clearances, revenue department coordination and regulatory compliance.',
      items: ['Government liaisoning and approvals', 'Statutory clearances', 'Revenue department coordination', 'Regulatory compliance'],
    },
    {
      id: 'documentation-legal', title: 'Documentation and legal support',
      description: 'Registration, agreements, mutation and revenue records, and legal documentation support.',
      items: ['Registration and agreements', 'Mutation and revenue records', 'Legal documentation', 'End-to-end documentation support'],
    },
    {
      id: 'project-execution', title: 'Project execution support',
      description: 'Survey, demarcation, farmer coordination, site mobilisation, project monitoring and management.',
      items: ['Survey and demarcation', 'Farmer coordination', 'Site mobilisation support', 'Project monitoring and management'],
    },
    {
      id: 'renewable-energy-solutions', title: 'Renewable energy solutions',
      description: 'Support for wind and solar energy projects, storage and ancillary solutions, and PSS land acquisition.',
      items: ['Wind energy projects', 'Solar energy projects', 'Storage and ancillary solutions', 'PSS land acquisition support'],
    },
  ],
 leadership: [
  {
    name: 'Deepak Vynkatrao More',
    role: 'Chief Executive Officer',
    image: '/reference/deepak-vynkatrao-more.jpg',
    biography: 'Deepak Vynkatrao More is a visionary leader with extensive industry knowledge and a strong commitment to sustainable growth. He leads the mission to deliver reliable land solutions that empower renewable energy projects across Maharashtra.',
    profileFocus: [
      'Trusted partner in enabling renewable energy infrastructure',
      'Integrity, relationships and reliable execution',
    ],
  },
  {
    name: 'Ashutosh Chandrakant More',
    role: 'Director',
    image: '/reference/ashutosh-chandrakant-more.jpg',
    biography: 'Ashutosh Chandrakant More provides leadership and strategic guidance, helping strengthen the company’s foundation and support its long-term vision.',
    profileFocus: [
      'Leadership, trust and a people-centric approach',
      'Building strong foundations for sustainable success',
    ],
  },
],
  team: [
    { name: 'Abhishek Deepak More', role: 'Company Manager' },
    { name: 'Vijay Janardhan Shendge', role: 'Office Operator' },
    { name: 'Pradeep Shivaji Wavalkar', role: 'Office Operator' },
    { name: 'Amar Vyankatrao Dhumal', role: 'Land Manager' },
    { name: 'Chandrashekhar Arunrao Lakhe', role: 'Land Executive' },
    { name: 'Vasant Umare', role: 'Land & ROW' },
    { name: 'Sanjay Paraji Dake', role: 'Land Executive' },
    { name: 'Vishwajeet Dattatray Solanke', role: 'Land Executive' },
    { name: 'Deep Prakash Singh', role: 'Surveyor Head' },
    { name: 'Dinesh Kakanu Jadhav', role: 'Surveyor' },
    { name: 'Rangnath Bhaskar More', role: 'Document Executive' },
    { name: 'Yuvraj Manjramkar', role: 'Document Executive' },
    { name: 'Vitthal Dhondiram Dhumal', role: 'Document Executive' },
    { name: 'Ashutosh Chandrakant More', role: 'Aggregator' },
    { name: 'Abhijit Madhukar Ubale', role: 'Aggregator' },
  ],
  contact: {
    address: 'Flat No. 06, Plot No. 36 & 37, Gut No. 70, Vijay Rekha Residency, Aurangabad–Satara Road, Aurangabad – 431002, Maharashtra, India',
    telephone: '+91 9604240505',
    email: 'rvm.repl@gmail.com',
    cin: 'U42201MH2025PTC449952',
  },
  website: normalizeSiteUrl(import.meta.env.VITE_SITE_URL || ''),
}

export const companyImages = {
  presentationCover: '/reference/ppt-slide-1.jpg',

  deepakPortrait: '/reference/deepak-vynkatrao-more.jpg',
  ashutoshPortrait: '/reference/ashutosh-chandrakant-more.jpg',

  projectExecutionGallery: '/reference/project-execution-gallery.jpg',
  landDocumentationTeam: '/reference/land-documentation-team.jpg',
}

export type Product = { name: string; category: string; description: string; url: string; mark: string }
export type Article = { slug: string; category: string; title: string; excerpt: string; date: string; readTime: string; image: string }
export type Role = { title: string; department: string; location: string; type: string; description: string }

export const products: Product[] = [
  { name: 'A new idea is taking shape', category: 'IN DEVELOPMENT', description: 'We are exploring thoughtful new products at the intersection of intelligence and everyday work.', url: '#', mark: '01' },
  { name: 'Something meaningful, soon', category: 'ON THE HORIZON', description: 'A considered collection of digital tools designed to make complex things feel simple.', url: '#', mark: '02' },
]

export const articles: Article[] = [
  { slug: 'building-with-intention', category: 'PERSPECTIVES', title: 'Building technology with intention', excerpt: 'Why the most meaningful digital products begin with a better question, not a bigger feature list.', date: 'November 12, 2026', readTime: '5 min read', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85' },
  { slug: 'ai-as-a-partner', category: 'ARTIFICIAL INTELLIGENCE', title: 'AI is a new kind of creative partner', excerpt: 'A practical look at how intelligent systems can make room for more human work.', date: 'October 28, 2026', readTime: '6 min read', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=85' },
  { slug: 'designing-for-change', category: 'ENGINEERING', title: 'Designing software for a world in motion', excerpt: 'Resilient architecture is less about predicting the future and more about being ready to adapt.', date: 'October 06, 2026', readTime: '4 min read', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85' },
]

export const roles: Role[] = [
  { title: 'Senior Product Designer', department: 'Design', location: 'Remote · India', type: 'Full-time', description: 'Shape thoughtful digital experiences from early concept through polished product. You will work closely with engineering and strategy to turn complex ideas into simple, useful interfaces.' },
  { title: 'Frontend Engineer', department: 'Engineering', location: 'Remote · India', type: 'Full-time', description: 'Build accessible, fast and expressive interfaces with modern web technologies. Help define our frontend foundations and bring product experiences to life.' },
  { title: 'AI / ML Engineer', department: 'Artificial Intelligence', location: 'Hybrid · Bengaluru', type: 'Full-time', description: 'Explore practical applications of machine learning, prototype intelligent systems and bring responsible AI features into real products.' },
]

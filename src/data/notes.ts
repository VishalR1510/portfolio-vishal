import type { Note } from '../types'

export const notes: Note[] = [
  {
    number: '001',
    title: 'Exploring Local AI on Raspberry Pi',
    category: 'Systems',
    summary: 'Constraints, trade-offs and engineering decisions when moving language models toward the edge.',
    date: '2026.03',
    readingTime: '6 min',
    href: '#engineering-notes',
  },
  {
    number: '002',
    title: 'Understanding Retrieval-Augmented Generation',
    category: 'Applied AI',
    summary: 'A technical look at context retrieval, grounding and the boundaries of generated answers.',
    date: '2026.02',
    readingTime: '8 min',
    href: '#engineering-notes',
  },
  {
    number: '003',
    title: 'Designing Maintainable Backend Systems',
    category: 'Architecture',
    summary: 'Notes on boundaries, explicit contracts and reducing accidental complexity in service code.',
    date: '2026.01',
    readingTime: '7 min',
    href: '#engineering-notes',
  },
]

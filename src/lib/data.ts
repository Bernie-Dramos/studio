import { HardHat, Wrench, Plug, Droplets, PaintRoller } from 'lucide-react';

export const jobCategories = [
  { id: 1, name: 'construction', icon: HardHat, color: 'text-yellow-600' },
  { id: 2, name: 'plumbing', icon: Droplets, color: 'text-blue-600' },
  { id: 3, name: 'electrical', icon: Plug, color: 'text-orange-600' },
  { id: 4, name: 'mechanic', icon: Wrench, color: 'text-gray-600' },
  { id: 5, name: 'painting', icon: PaintRoller, color: 'text-purple-600' },
];

export const jobs = [
  {
    id: 1,
    title: 'job_title_1',
    description: 'job_desc_1',
    company: 'Constructa Lda.',
    location: 'Maputo',
    payment: '25,000 MZN',
    category: jobCategories[0],
  },
  {
    id: 2,
    title: 'job_title_2',
    description: 'job_desc_2',
    company: 'Canalizações Veloz',
    location: 'Matola',
    payment: '18,000 MZN',
    category: jobCategories[1],
  },
  {
    id: 3,
    title: 'job_title_3',
    description: 'job_desc_3',
    company: 'Faísca & Fio',
    location: 'Beira',
    payment: '30,000 MZN',
    category: jobCategories[2],
  },
  {
    id: 4,
    title: 'job_title_4',
    description: 'job_desc_4',
    company: 'Oficina do Zé',
    location: 'Nampula',
    payment: '15,000 MZN',
    category: jobCategories[3],
  },
  {
    id: 5,
    title: 'job_title_5',
    description: 'job_desc_5',
    company: 'Pinturas arco-íris',
    location: 'Maputo',
    payment: '20,000 MZN',
    category: jobCategories[4],
  },
  {
    id: 6,
    title: 'job_title_6',
    description: 'job_desc_6',
    company: 'Constructa Lda.',
    location: 'Matola',
    payment: '22,000 MZN',
    category: jobCategories[0],
  },
];

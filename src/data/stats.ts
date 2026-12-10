import type { ImpactStat } from '../types';

export const statsData: ImpactStat[] = [
  {
    id: 'stat-programs',
    value: '6+',
    numValue: 6,
    suffix: '+',
    label: 'Program Kerja',
    description: 'Inisiatif berdampak positif yang terlaksana penuh energi',
    iconName: 'Sparkles',
  },
  {
    id: 'stat-periods',
    value: '2',
    numValue: 2,
    suffix: '',
    label: 'Periode Kepengurusan',
    description: 'Perjalanan dedikasi periode 2024/2025 & 2025/2026',
    iconName: 'CalendarCheck',
  },
  {
    id: 'stat-collabs',
    value: '3',
    numValue: 3,
    suffix: '',
    label: 'Kolaborasi & Kegiatan Utama',
    description: 'Kemitraan lintas sekolah, OSIS, dan forum PIK-R teladan',
    iconName: 'Users',
  },
  {
    id: 'stat-spirit',
    value: '∞',
    label: 'Semangat Berkarya',
    description: 'Dedikasi tanpa henti untuk remaja berkarakter dan berdaya',
    iconName: 'HeartHandshake',
  },
];

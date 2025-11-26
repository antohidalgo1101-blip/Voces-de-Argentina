import { Artist } from './types';

export const ARTISTS: Artist[] = [
  {
    id: '1',
    name: 'Duki',
    genre: 'Trap / Reggaeton',
    imageUrl: '', // Will be generated dynamically
    color: 'from-purple-600 to-red-600',
    seed: 101
  },
  {
    id: '2',
    name: 'Emilia Mernes',
    genre: 'Pop Urbano',
    imageUrl: '',
    color: 'from-pink-500 to-rose-400',
    seed: 102
  },
  {
    id: '3',
    name: 'Bizarrap',
    genre: 'Producer / DJ',
    imageUrl: '',
    color: 'from-blue-600 to-indigo-900',
    seed: 103
  },
  {
    id: '4',
    name: 'Nicki Nicole',
    genre: 'R&B / Trap',
    imageUrl: '',
    color: 'from-emerald-500 to-teal-800',
    seed: 104
  },
  {
    id: '5',
    name: 'Tiago PZK',
    genre: 'Urban / R&B',
    imageUrl: '',
    color: 'from-orange-500 to-red-500',
    seed: 105
  },
  {
    id: '6',
    name: 'WOS',
    genre: 'Rap / Rock',
    imageUrl: '',
    color: 'from-yellow-600 to-orange-700',
    seed: 106
  },
  {
    id: '7',
    name: 'Maria Becerra',
    genre: 'Reggaeton / Pop',
    imageUrl: '',
    color: 'from-cyan-500 to-blue-500',
    seed: 107
  },
  {
    id: '8',
    name: 'Trueno',
    genre: 'Hip Hop / Rap',
    imageUrl: '',
    color: 'from-gray-700 to-black',
    seed: 108
  }
];

export const STARTER_PROMPT = "Tell me about the Argentine urban music scene.";
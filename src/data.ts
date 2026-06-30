export const HERO_IMG =
  'https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=2400&q=80'

export const HERO_SLIDES = [
  {
    img: 'https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=2400&q=80',
    kicker: 'Heißluftballon · Sonnenaufgang',
  },
  {
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2400&q=80',
    kicker: 'Candle-Light-Dinner',
  },
  {
    img: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=2400&q=80',
    kicker: 'Wellness für Zwei',
  },
]

export type Experience = {
  category: string
  title: string
  line: string
  price: string
  img: string
}

export const EXPERIENCES: Experience[] = [
  {
    category: 'Abenteuer & Sport',
    title: 'Heißluftballon-Fahrt',
    line: 'Lautlos über Felder und Flüsse, wenn der Morgen erwacht.',
    price: 'ab €179',
    img: 'https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Essen & Trinken',
    title: 'Candle-Light-Dinner',
    line: 'Ein mehrgängiger Abend, der allein euch beiden gehört.',
    price: 'ab €129',
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Fahrerlebnisse',
    title: 'Renntaxi & Rennsimulator',
    line: 'Der Moment, in dem die Boxengasse hinter euch verschwimmt.',
    price: 'ab €99',
    img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Wellness & Entspannung',
    title: 'Wellness für Zwei',
    line: 'Stunden, in denen die Zeit endlich langsamer wird.',
    price: 'ab €89',
    img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Kurse & Workshops',
    title: 'Kochkurs mit dem Profi',
    line: 'Ein Handwerk lernen, das ein Leben lang bleibt.',
    price: 'ab €119',
    img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Abenteuer & Sport',
    title: 'Tandem-Fallschirmsprung',
    line: 'Die Sekunde, in der ihr loslasst und der Himmel beginnt.',
    price: 'ab €299',
    img: 'https://images.unsplash.com/photo-1521673252667-e05da380b252?auto=format&fit=crop&w=1200&q=80',
  },
]

export const TRUST = [
  'Über 7.000 Erlebnisse',
  '3 Jahre gültig',
  'Kostenlose Geschenkverpackung',
  'Flexibel umtauschbar',
]

export const CATEGORIES = [
  'Abenteuer & Sport',
  'Essen & Trinken',
  'Fahrerlebnisse',
  'Wellness & Entspannung',
  'Kurse & Workshops',
]

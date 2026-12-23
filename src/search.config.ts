// Pages shown when the search box opens, in this order. Paths have no locale prefix.
export const hotTopics = [
  'emergency-survival/cpr-and-defibrillation',
  'emergency-survival/choking',
  'money-identity/emergency-response',
  'ai-safety/voice-cloning-scams',
  'digital/phishing-and-scams',
  'personal-safety/stalking-and-harassment',
]

const en = { hot: 'Hot topics', move: 'Move', open: 'Open', close: 'Close' }
const labels: Record<string, typeof en> = {
  en,
  bn: { hot: 'আলোচিত বিষয়', move: 'সরান', open: 'খুলুন', close: 'বন্ধ' },
  ar: { hot: 'مواضيع رائجة', move: 'تنقّل', open: 'فتح', close: 'إغلاق' },
  hi: { hot: 'चर्चित विषय', move: 'आगे-पीछे', open: 'खोलें', close: 'बंद करें' },
  es: { hot: 'Temas destacados', move: 'Mover', open: 'Abrir', close: 'Cerrar' },
}
export const searchHints = (locale: string) => labels[locale] ?? en

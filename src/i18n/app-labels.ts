// Short labels for the hero and the mobile bottom bar. Please have native speakers check them.
// code: [headline, home, topics, search, emergency]
const labels: Record<string, string[]> = {
  en: ['Stay safe. Whatever comes.', 'Home', 'Topics', 'Search', 'Emergency'],
  bn: ['নিরাপদ থাকুন। যা-ই আসুক।', 'হোম', 'বিষয়', 'খুঁজুন', 'জরুরি'],
  ar: ['ابقَ آمنًا مهما حدث.', 'الرئيسية', 'المواضيع', 'بحث', 'طوارئ'],
  hi: ['सुरक्षित रहें। चाहे जो हो।', 'होम', 'विषय', 'खोजें', 'आपातकाल'],
  'zh-Hans': ['无论发生什么，保护好自己。', '首页', '主题', '搜索', '紧急求助'],
  es: ['A salvo, pase lo que pase.', 'Inicio', 'Temas', 'Buscar', 'Emergencia'],
  fr: ['En sécurité, quoi qu’il arrive.', 'Accueil', 'Sujets', 'Rechercher', 'Urgence'],
  ru: ['Будьте в безопасности, что бы ни случилось.', 'Главная', 'Темы', 'Поиск', 'Экстренно'],
  pt: ['Em segurança, aconteça o que acontecer.', 'Início', 'Temas', 'Pesquisar', 'Emergência'],
  ur: ['محفوظ رہیں، چاہے کچھ بھی ہو۔', 'ہوم', 'موضوعات', 'تلاش', 'ہنگامی مدد'],
  id: ['Tetap aman, apa pun yang terjadi.', 'Beranda', 'Topik', 'Cari', 'Darurat'],
}
export const appLabels = (locale: string) => {
  const [headline, home, topics, search, emergency] = labels[locale] ?? labels.en
  return { headline, home, topics, search, emergency }
}

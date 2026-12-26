import {
  type CountryEmergency,
  emergencyTelephoneNumbers as data,
} from '@/data/emergency-telephone-numbers'
import { must } from '@/lib/must'

// Names in the data that differ from the standard region names.
const ALIASES: Record<string, string> = {
  'Republic of Congo': 'CG',
  'Democratic Republic of Congo': 'CD',
  'Ivory Coast': 'CI',
  'The Bahamas': 'BS',
  'Caribbean Netherlands': 'BQ',
  Curacao: 'CW',
  'U.S. Virgin Islands': 'VI',
  'United States of America': 'US',
  "People's Republic of China": 'CN',
  'East Timor': 'TL',
  'Hong Kong': 'HK',
  Macau: 'MO',
  "Democratic People's Republic of Korea": 'KP',
  'Republic of Korea': 'KR',
  Myanmar: 'MM',
  'Saint Vincent and the Grenadines': 'VC',
  'Turks and Caicos': 'TC',
  Palestine: 'PS',
  'Republic of China (Taiwan)': 'TW',
  Turkey: 'TR',
  'Czech Republic': 'CZ',
  'Vatican City': 'VA',
}
const norm = (s: string) =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/&/g, 'and')
    .replace(/\bSt\./g, 'Saint')
    .replace(/[^a-z]/gi, '')
    .toLowerCase()
const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const names = new Intl.DisplayNames(['en'], { type: 'region', fallback: 'none' })
const codes = new Map<string, string>()
for (const a of AZ)
  for (const b of AZ) {
    const n = names.of(a + b)
    if (n && !codes.has(norm(n))) codes.set(norm(n), a + b)
  }

export type Country = CountryEmergency & { code?: string; label: string }

export function countries(locale: string) {
  const local = new Intl.DisplayNames([locale], { type: 'region' })
  return Object.entries(data.continents).map(([continent, list]) => ({
    continent,
    list: list.map((c): Country => {
      const code = ALIASES[c.country] ?? codes.get(norm(c.country))
      return { ...c, code, label: code ? must(local.of(code)) : c.country }
    }),
  }))
}
export const source = data.source

/** Dialable pieces of values like "112/116" or "10 111"; free text stays text. */
export const parts = (v: string) =>
  /^[\d *#/]+$/.test(v)
    ? v.split('/').map((n) => ({ text: n.trim(), tel: `tel:${n.replace(/ /g, '')}` }))
    : [{ text: v, tel: undefined }]

// title, police, ambulance, fire, other, choose country, all numbers, search, disclaimer
const L: Record<string, string[]> = {
  en: [
    'Emergency numbers',
    'Police',
    'Ambulance',
    'Fire',
    'Other',
    'Choose your country',
    'All countries',
    'Search a country',
    'Numbers can change. Confirm them locally.',
  ],
  bn: [
    'জরুরি নম্বর',
    'পুলিশ',
    'অ্যাম্বুলেন্স',
    'ফায়ার সার্ভিস',
    'অন্যান্য',
    'আপনার দেশ বেছে নিন',
    'সব দেশ',
    'দেশ খুঁজুন',
    'নম্বর বদলাতে পারে। স্থানীয়ভাবে যাচাই করুন।',
  ],
  'zh-Hans': [
    '紧急电话',
    '警察',
    '救护车',
    '消防',
    '其他',
    '选择国家或地区',
    '所有国家和地区',
    '搜索国家或地区',
    '号码可能变更，请在当地核实。',
  ],
  hi: [
    'आपातकालीन नंबर',
    'पुलिस',
    'एम्बुलेंस',
    'दमकल',
    'अन्य',
    'अपना देश चुनें',
    'सभी देश',
    'देश खोजें',
    'नंबर बदल सकते हैं। स्थानीय रूप से पुष्टि करें।',
  ],
  es: [
    'Números de emergencia',
    'Policía',
    'Ambulancia',
    'Bomberos',
    'Otros',
    'Elige tu país',
    'Todos los países',
    'Buscar un país',
    'Los números pueden cambiar. Confírmalos en tu zona.',
  ],
  ar: [
    'أرقام الطوارئ',
    'الشرطة',
    'الإسعاف',
    'الإطفاء',
    'أخرى',
    'اختر بلدك',
    'كل البلدان',
    'ابحث عن بلد',
    'قد تتغير الأرقام. تأكد منها محليًا.',
  ],
  fr: [
    'Numéros d’urgence',
    'Police',
    'Ambulance',
    'Pompiers',
    'Autres',
    'Choisissez votre pays',
    'Tous les pays',
    'Rechercher un pays',
    'Les numéros peuvent changer. Vérifiez-les sur place.',
  ],
  ru: [
    'Экстренные номера',
    'Полиция',
    'Скорая помощь',
    'Пожарная служба',
    'Другое',
    'Выберите страну',
    'Все страны',
    'Поиск страны',
    'Номера могут меняться. Проверьте их на месте.',
  ],
  pt: [
    'Números de emergência',
    'Polícia',
    'Ambulância',
    'Bombeiros',
    'Outros',
    'Escolha seu país',
    'Todos os países',
    'Buscar um país',
    'Os números podem mudar. Confirme no local.',
  ],
  ur: [
    'ہنگامی نمبر',
    'پولیس',
    'ایمبولینس',
    'فائر بریگیڈ',
    'دیگر',
    'اپنا ملک منتخب کریں',
    'تمام ممالک',
    'ملک تلاش کریں',
    'نمبر بدل سکتے ہیں۔ مقامی طور پر تصدیق کریں۔',
  ],
  id: [
    'Nomor darurat',
    'Polisi',
    'Ambulans',
    'Pemadam kebakaran',
    'Lainnya',
    'Pilih negara Anda',
    'Semua negara',
    'Cari negara',
    'Nomor dapat berubah. Pastikan di tempat Anda.',
  ],
}
export const words = (locale: string) => L[locale] ?? L.en

// close, country
const EXTRA: Record<string, [string, string]> = {
  en: ['Close', 'Country'],
  bn: ['বন্ধ করুন', 'দেশ'],
  'zh-Hans': ['关闭', '国家或地区'],
  hi: ['बंद करें', 'देश'],
  es: ['Cerrar', 'País'],
  ar: ['إغلاق', 'البلد'],
  fr: ['Fermer', 'Pays'],
  ru: ['Закрыть', 'Страна'],
  pt: ['Fechar', 'País'],
  ur: ['بند کریں', 'ملک'],
  id: ['Tutup', 'Negara'],
}
export const extra = (locale: string) => EXTRA[locale] ?? EXTRA.en

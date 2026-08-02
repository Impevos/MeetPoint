export type LocaleCode = string;

export type WorldLanguage = {
  code: string;
  /** Ana gösterim adı (konuşulduğu dilde) */
  native: string;
  /** Türkçe adı */
  nameTr: string;
  /** İngilizce adı */
  nameEn: string;
};

/**
 * Yaşayan / konuşulan dünya dilleri.
 * Ölü, tarihî veya yalnızca kod olarak bilinen diller (ae Avestan vb.) yok.
 */
export const WORLD_LANGUAGES: WorldLanguage[] = [
  // Sık kullanılanlar önce
  { code: "tr", native: "Türkçe", nameTr: "Türkçe", nameEn: "Turkish" },
  { code: "en", native: "English", nameTr: "İngilizce", nameEn: "English" },
  { code: "ar", native: "العربية", nameTr: "Arapça", nameEn: "Arabic" },
  { code: "de", native: "Deutsch", nameTr: "Almanca", nameEn: "German" },
  { code: "fr", native: "Français", nameTr: "Fransızca", nameEn: "French" },
  { code: "es", native: "Español", nameTr: "İspanyolca", nameEn: "Spanish" },
  { code: "it", native: "Italiano", nameTr: "İtalyanca", nameEn: "Italian" },
  { code: "pt", native: "Português", nameTr: "Portekizce", nameEn: "Portuguese" },
  { code: "ru", native: "Русский", nameTr: "Rusça", nameEn: "Russian" },
  { code: "zh", native: "中文", nameTr: "Çince", nameEn: "Chinese" },
  { code: "ja", native: "日本語", nameTr: "Japonca", nameEn: "Japanese" },
  { code: "ko", native: "한국어", nameTr: "Korece", nameEn: "Korean" },
  { code: "nl", native: "Nederlands", nameTr: "Felemenkçe", nameEn: "Dutch" },
  { code: "pl", native: "Polski", nameTr: "Lehçe", nameEn: "Polish" },
  { code: "hi", native: "हिन्दी", nameTr: "Hintçe", nameEn: "Hindi" },

  // Diğer yaşayan diller (Türkçe ada göre A–Z)
  { code: "af", native: "Afrikaans", nameTr: "Afrikaanca", nameEn: "Afrikaans" },
  { code: "sq", native: "Shqip", nameTr: "Arnavutça", nameEn: "Albanian" },
  { code: "am", native: "አማርኛ", nameTr: "Amharca", nameEn: "Amharic" },
  { code: "hy", native: "Հայերեն", nameTr: "Ermenice", nameEn: "Armenian" },
  { code: "as", native: "অসমীয়া", nameTr: "Assamca", nameEn: "Assamese" },
  { code: "ay", native: "Aymar aru", nameTr: "Aymara", nameEn: "Aymara" },
  { code: "az", native: "Azərbaycan", nameTr: "Azerbaycan Türkçesi", nameEn: "Azerbaijani" },
  { code: "eu", native: "Euskara", nameTr: "Baskça", nameEn: "Basque" },
  { code: "be", native: "Беларуская", nameTr: "Belarusça", nameEn: "Belarusian" },
  { code: "bn", native: "বাংলা", nameTr: "Bengalce", nameEn: "Bengali" },
  { code: "bs", native: "Bosanski", nameTr: "Boşnakça", nameEn: "Bosnian" },
  { code: "bg", native: "Български", nameTr: "Bulgarca", nameEn: "Bulgarian" },
  { code: "my", native: "မြန်မာ", nameTr: "Birmanca", nameEn: "Burmese" },
  { code: "ca", native: "Català", nameTr: "Katalanca", nameEn: "Catalan" },
  { code: "ceb", native: "Cebuano", nameTr: "Cebuano", nameEn: "Cebuano" },
  { code: "ny", native: "Chichewa", nameTr: "Çevaca", nameEn: "Chichewa" },
  { code: "co", native: "Corsu", nameTr: "Korsikaca", nameEn: "Corsican" },
  { code: "hr", native: "Hrvatski", nameTr: "Hırvatça", nameEn: "Croatian" },
  { code: "cs", native: "Čeština", nameTr: "Çekçe", nameEn: "Czech" },
  { code: "da", native: "Dansk", nameTr: "Danca", nameEn: "Danish" },
  { code: "dv", native: "ދިވެހި", nameTr: "Divehice", nameEn: "Divehi" },
  { code: "eo", native: "Esperanto", nameTr: "Esperanto", nameEn: "Esperanto" },
  { code: "et", native: "Eesti", nameTr: "Estonca", nameEn: "Estonian" },
  { code: "ee", native: "Eʋegbe", nameTr: "Eve", nameEn: "Ewe" },
  { code: "fo", native: "Føroyskt", nameTr: "Faroece", nameEn: "Faroese" },
  { code: "fj", native: "Na Vosa Vakaviti", nameTr: "Fijice", nameEn: "Fijian" },
  { code: "fi", native: "Suomi", nameTr: "Fince", nameEn: "Finnish" },
  { code: "fy", native: "Frysk", nameTr: "Frizce", nameEn: "Western Frisian" },
  { code: "gl", native: "Galego", nameTr: "Galiçyaca", nameEn: "Galician" },
  { code: "ka", native: "ქართული", nameTr: "Gürcüce", nameEn: "Georgian" },
  { code: "el", native: "Ελληνικά", nameTr: "Yunanca", nameEn: "Greek" },
  { code: "gn", native: "Avañe'ẽ", nameTr: "Guarani", nameEn: "Guarani" },
  { code: "gu", native: "ગુજરાતી", nameTr: "Güceratça", nameEn: "Gujarati" },
  { code: "ht", native: "Kreyòl ayisyen", nameTr: "Haiti Kreyolu", nameEn: "Haitian Creole" },
  { code: "ha", native: "Hausa", nameTr: "Hausa", nameEn: "Hausa" },
  { code: "haw", native: "ʻŌlelo Hawaiʻi", nameTr: "Hawaii dili", nameEn: "Hawaiian" },
  { code: "he", native: "עברית", nameTr: "İbranice", nameEn: "Hebrew" },
  { code: "hmn", native: "Hmong", nameTr: "Hmong", nameEn: "Hmong" },
  { code: "hu", native: "Magyar", nameTr: "Macarca", nameEn: "Hungarian" },
  { code: "is", native: "Íslenska", nameTr: "İzlandaca", nameEn: "Icelandic" },
  { code: "ig", native: "Igbo", nameTr: "İgbo", nameEn: "Igbo" },
  { code: "id", native: "Bahasa Indonesia", nameTr: "Endonezce", nameEn: "Indonesian" },
  { code: "ga", native: "Gaeilge", nameTr: "İrlandaca", nameEn: "Irish" },
  { code: "jv", native: "Basa Jawa", nameTr: "Cava dili", nameEn: "Javanese" },
  { code: "kn", native: "ಕನ್ನಡ", nameTr: "Kannada", nameEn: "Kannada" },
  { code: "kk", native: "Қазақ тілі", nameTr: "Kazakça", nameEn: "Kazakh" },
  { code: "km", native: "ខ្មែរ", nameTr: "Kmerce", nameEn: "Khmer" },
  { code: "rw", native: "Kinyarwanda", nameTr: "Ruandaca", nameEn: "Kinyarwanda" },
  { code: "ky", native: "Кыргызча", nameTr: "Kırgızca", nameEn: "Kyrgyz" },
  { code: "lo", native: "ລາວ", nameTr: "Laoca", nameEn: "Lao" },
  { code: "lv", native: "Latviešu", nameTr: "Letonca", nameEn: "Latvian" },
  { code: "lt", native: "Lietuvių", nameTr: "Litvanca", nameEn: "Lithuanian" },
  { code: "lb", native: "Lëtzebuergesch", nameTr: "Lüksemburgca", nameEn: "Luxembourgish" },
  { code: "mk", native: "Македонски", nameTr: "Makedonca", nameEn: "Macedonian" },
  { code: "mg", native: "Malagasy", nameTr: "Malgaşça", nameEn: "Malagasy" },
  { code: "ms", native: "Bahasa Melayu", nameTr: "Malayca", nameEn: "Malay" },
  { code: "ml", native: "മലയാളം", nameTr: "Malayalam", nameEn: "Malayalam" },
  { code: "mt", native: "Malti", nameTr: "Maltaca", nameEn: "Maltese" },
  { code: "mi", native: "Te Reo Māori", nameTr: "Maori", nameEn: "Maori" },
  { code: "mr", native: "मराठी", nameTr: "Marathi", nameEn: "Marathi" },
  { code: "mn", native: "Монгол", nameTr: "Moğolca", nameEn: "Mongolian" },
  { code: "ne", native: "नेपाली", nameTr: "Nepalce", nameEn: "Nepali" },
  { code: "no", native: "Norsk", nameTr: "Norveççe", nameEn: "Norwegian" },
  { code: "or", native: "ଓଡ଼ିଆ", nameTr: "Oriya", nameEn: "Odia" },
  { code: "ps", native: "پښتو", nameTr: "Peştuca", nameEn: "Pashto" },
  { code: "fa", native: "فارسی", nameTr: "Farsça", nameEn: "Persian" },
  { code: "pa", native: "ਪੰਜਾਬੀ", nameTr: "Pencapça", nameEn: "Punjabi" },
  { code: "ro", native: "Română", nameTr: "Rumence", nameEn: "Romanian" },
  { code: "sm", native: "Gagana Samoa", nameTr: "Samoaca", nameEn: "Samoan" },
  { code: "gd", native: "Gàidhlig", nameTr: "İskoçça (Gael)", nameEn: "Scottish Gaelic" },
  { code: "sr", native: "Српски", nameTr: "Sırpça", nameEn: "Serbian" },
  { code: "st", native: "Sesotho", nameTr: "Sotho", nameEn: "Southern Sotho" },
  { code: "sn", native: "chiShona", nameTr: "Şona", nameEn: "Shona" },
  { code: "sd", native: "سنڌي", nameTr: "Sintçe", nameEn: "Sindhi" },
  { code: "si", native: "සිංහල", nameTr: "Sinhala", nameEn: "Sinhala" },
  { code: "sk", native: "Slovenčina", nameTr: "Slovakça", nameEn: "Slovak" },
  { code: "sl", native: "Slovenščina", nameTr: "Slovence", nameEn: "Slovenian" },
  { code: "so", native: "Soomaali", nameTr: "Somalice", nameEn: "Somali" },
  { code: "su", native: "Basa Sunda", nameTr: "Sunda dili", nameEn: "Sundanese" },
  { code: "sw", native: "Kiswahili", nameTr: "Svahili", nameEn: "Swahili" },
  { code: "sv", native: "Svenska", nameTr: "İsveççe", nameEn: "Swedish" },
  { code: "tl", native: "Tagalog", nameTr: "Tagalog", nameEn: "Tagalog" },
  { code: "tg", native: "Тоҷикӣ", nameTr: "Tacikçe", nameEn: "Tajik" },
  { code: "ta", native: "தமிழ்", nameTr: "Tamilce", nameEn: "Tamil" },
  { code: "tt", native: "Татарча", nameTr: "Tatarca", nameEn: "Tatar" },
  { code: "te", native: "తెలుగు", nameTr: "Teluguca", nameEn: "Telugu" },
  { code: "th", native: "ไทย", nameTr: "Tayca", nameEn: "Thai" },
  { code: "ti", native: "ትግርኛ", nameTr: "Tigrinya", nameEn: "Tigrinya" },
  { code: "ts", native: "Xitsonga", nameTr: "Tsonga", nameEn: "Tsonga" },
  { code: "tk", native: "Türkmençe", nameTr: "Türkmence", nameEn: "Turkmen" },
  { code: "uk", native: "Українська", nameTr: "Ukraynaca", nameEn: "Ukrainian" },
  { code: "ur", native: "اردو", nameTr: "Urduca", nameEn: "Urdu" },
  { code: "ug", native: "ئۇيغۇرچە", nameTr: "Uygurca", nameEn: "Uyghur" },
  { code: "uz", native: "Oʻzbekcha", nameTr: "Özbekçe", nameEn: "Uzbek" },
  { code: "vi", native: "Tiếng Việt", nameTr: "Vietnamca", nameEn: "Vietnamese" },
  { code: "cy", native: "Cymraeg", nameTr: "Galce", nameEn: "Welsh" },
  { code: "xh", native: "isiXhosa", nameTr: "Xhosa", nameEn: "Xhosa" },
  { code: "yi", native: "ייִדיש", nameTr: "Yidiş", nameEn: "Yiddish" },
  { code: "yo", native: "Yorùbá", nameTr: "Yoruba", nameEn: "Yoruba" },
  { code: "zu", native: "isiZulu", nameTr: "Zulu", nameEn: "Zulu" },
];

const PRIORITY = new Set([
  "tr",
  "en",
  "ar",
  "de",
  "fr",
  "es",
  "it",
  "pt",
  "ru",
  "zh",
  "ja",
  "ko",
  "nl",
  "pl",
  "hi",
]);

const RTL_CODES = new Set(["ar", "he", "fa", "ur", "yi", "dv", "ps", "sd", "ug"]);

export function isWorldLanguage(code: string): boolean {
  return WORLD_LANGUAGES.some((lang) => lang.code === code);
}

export function getLanguageDir(code: string): "ltr" | "rtl" {
  return RTL_CODES.has(code.split("-")[0] ?? code) ? "rtl" : "ltr";
}

export type WorldLanguageOption = {
  code: string;
  label: string;
};

/** UI dictionaries exist only for these locales (full translation). */
export const SUPPORTED_UI_LOCALES = ["tr", "en"] as const;
export type SupportedUiLocale = (typeof SUPPORTED_UI_LOCALES)[number];

export function isSupportedUiLocale(code: string): code is SupportedUiLocale {
  return (SUPPORTED_UI_LOCALES as readonly string[]).includes(code);
}

export function resolveUiLocale(code: string | null | undefined): SupportedUiLocale {
  if (code && isSupportedUiLocale(code)) return code;
  return "tr";
}

export function getSupportedLanguageOptions(
  displayLocale: SupportedUiLocale = "tr",
): WorldLanguageOption[] {
  const useTr = displayLocale === "tr";
  return SUPPORTED_UI_LOCALES.map((code) => {
    const lang = WORLD_LANGUAGES.find((item) => item.code === code)!;
    const localName = useTr ? lang.nameTr : lang.nameEn;
    const label =
      lang.native === localName
        ? lang.native
        : `${lang.native} — ${localName}`;
    return { code, label };
  });
}

export function getWorldLanguageOptions(
  displayLocale = "tr",
): WorldLanguageOption[] {
  const useTr = displayLocale === "tr" || displayLocale.startsWith("tr");

  const mapped = WORLD_LANGUAGES.map((lang) => {
    const localName = useTr ? lang.nameTr : lang.nameEn;
    const label =
      lang.native === localName
        ? lang.native
        : `${lang.native} — ${localName}`;
    return { code: lang.code, label, priority: PRIORITY.has(lang.code) };
  });

  return mapped.sort((a, b) => {
    if (a.priority !== b.priority) return a.priority ? -1 : 1;
    return a.label.localeCompare(b.label, useTr ? "tr" : "en");
  });
}

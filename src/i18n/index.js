import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import ar from "./locales/ar.json";

const savedLang = localStorage.getItem("lang") || "en";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: savedLang,
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

/* ===============================
   ✅ أهم سطرين
================================ */
const applyDir = (lang) => {
  const dir = lang === "ar" ? "rtl" : "ltr";
  document.documentElement.dir = dir;
  document.documentElement.lang = lang;
};

// عند أول تحميل
applyDir(i18n.language);

// عند تغيير اللغة
i18n.on("languageChanged", (lang) => {
  localStorage.setItem("lang", lang);
  applyDir(lang);
});

export default i18n;

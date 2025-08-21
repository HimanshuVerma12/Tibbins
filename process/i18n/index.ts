import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "../locales/en";

const resources = {
  en: en,
};

const initI18n = async () => {
  i18n.use(initReactI18next).init({
    compatibilityJSON: "v4",
    resources,
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  });
};

initI18n();

export default i18n;

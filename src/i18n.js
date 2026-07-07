import { createI18n } from "vue-i18n";

import uz from "./locales/uz";
import en from "./locales/en";
import ru from "./locales/ru";

const locale =
  localStorage.getItem("language") || "uz";

export default createI18n({
  legacy: false,
  locale,
  fallbackLocale: "uz",
  messages: {
    uz,
    en,
    ru
  }
});
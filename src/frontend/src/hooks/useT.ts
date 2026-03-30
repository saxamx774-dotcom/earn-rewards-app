import { useContext } from "react";
import { AppContext } from "../contexts/AppContext";
import { translations } from "../i18n/translations";

export function useT() {
  const { language } = useContext(AppContext);
  return (key: keyof typeof translations.en): string => {
    return translations[language][key] || translations.en[key] || key;
  };
}

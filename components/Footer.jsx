import { t } from "@/lib/i18n";

export default function Footer({ lang }) {
  const year = new Date().getFullYear();
  return <footer>{t(lang, "footer").replace("{year}", year)}</footer>;
}

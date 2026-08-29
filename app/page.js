import { loadDrinks } from "@/lib/content";
import PageClient from "./PageClient";

export default function Page() {
  const drinksEn = loadDrinks("en");
  const drinksSv = loadDrinks("sv");

  return <PageClient drinksEn={drinksEn} drinksSv={drinksSv} />;
}

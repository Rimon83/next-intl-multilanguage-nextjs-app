import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("Home");
  return (
    <div className="p-8">
      <h1>{t("title")}</h1>
      <p>{t("description")}</p>
      {/* use dynamic values: */}
      <h1 className="text-xl text-green-500">use dynamic values</h1>
      <p>{t("welcomeUser", { name: "Alice", count: 5 })}</p>
      <br />

      {/* Cardinal Pluralization (one / other) */}
      <h1 className="text-xl text-green-500">Cardinal Pluralization</h1>
      <p>{t("notifications", { count: 0 })}</p>
      <p>{t("notifications", { count: 5 })}</p>
      <br/>

      {/* Number Formatting */}
      <h1 className="text-xl text-green-500">Number Formatting</h1>
      <p>{t("price", { amount: 1234.56 })}</p>
      <p>{t("percentage", { value: 0.75 })}</p>
      <p>{t("custom", { value: 3.14159 })}</p>
      <br/>

      {/* Date and Time Formatting */}
      <h1 className="text-xl text-green-500">Date and Time Formatting</h1>
      <p>{t("date", { date: new Date() })}</p>
      <p>{t("time", { time: new Date() })}</p>
      <p>{t("fullDateTime", { date: new Date() })}</p>
    </div>
  );
}

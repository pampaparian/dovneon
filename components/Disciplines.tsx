import { site } from "@/content/site";

export function Disciplines() {
  return (
    <ol className="disciplines">
      {site.disciplines.map((d, i) => (
        <li key={d.name} className="discipline">
          <span className="numeral">{["I", "II", "III", "IV", "V", "VI", "VII"][i]}</span>
          <h3 className="discipline-name">{d.name}</h3>
          <p>{d.text}</p>
        </li>
      ))}
    </ol>
  );
}

import { site } from '../content/site';

export default function Experience() {
  return (
    <>
      <ol className="experience">
        {site.experience.map((entry) => (
          <li key={entry.company}>
            <p className="entry-head">
              <strong>{entry.company}</strong> · {entry.role}{' '}
              <span className="entry-dates">{entry.dates}</span>
            </p>
            <p>{entry.detail}</p>
          </li>
        ))}
      </ol>
      <p className="education">{site.education}</p>
    </>
  );
}

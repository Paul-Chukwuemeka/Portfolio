import { site } from '../content/site';

export default function Skills() {
  return (
    <dl className="skills">
      {site.skillGroups.map((group) => (
        <div key={group.label}>
          <dt>{group.label}</dt>
          <dd>{group.items.join(', ')}</dd>
        </div>
      ))}
    </dl>
  );
}

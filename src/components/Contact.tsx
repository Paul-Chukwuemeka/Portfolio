import { site } from '../content/site';
import ExternalLink from './ExternalLink';

export default function Contact() {
  return (
    <>
      <p className="contact-line">I am open to mobile and web roles. Email is the fastest way to reach me.</p>
      <p className="contact-links">
        <a className="primary-link" href={`mailto:${site.email}`}>
          Email
        </a>
        <ExternalLink className="secondary-link" href={site.github}>
          GitHub
        </ExternalLink>
        <a className="secondary-link" href={site.resumePath}>
          Resume
        </a>
      </p>
    </>
  );
}

import { site } from '../content/site';
import ExternalLink from './ExternalLink';

export default function Contact() {
  return (
    <>
      <p>I am open to mobile and web roles. Email is the fastest way to reach me.</p>
      <p className="contact-links">
        <a href={`mailto:${site.email}`}>Email</a>
        <ExternalLink href={site.github}>GitHub</ExternalLink>
        <a href={site.resumePath}>Resume</a>
      </p>
    </>
  );
}

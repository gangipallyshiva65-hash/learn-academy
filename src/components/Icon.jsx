import { icons } from '../icons.js';

export default function Icon({ name, className = '' }) {
  return <span className={`icon ${className}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: icons[name] }} />;
}

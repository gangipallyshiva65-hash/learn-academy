import Header from './Header.jsx';
import Icon from './Icon.jsx';
import { go } from '../router.js';

export default function Layout({ className = '', children }) {
  return (
    <>
      <Header />
      <main className={`page ${className}`}>{children}</main>
    </>
  );
}

export function BackLink({ to, className = '', children }) {
  return <button className={`back ${className}`} onClick={() => go(to)}><Icon name="back" /> <span>{children}</span></button>;
}

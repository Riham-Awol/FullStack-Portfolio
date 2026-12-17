import { Link } from 'react-router-dom';
import { TitleStack, usePageMeta } from '../components/ui.jsx';

export default function NotFound() {
  usePageMeta('Page not found');
  return (
    <section className="section cta">
      <div className="wrap">
        <TitleStack script="Oops" as="h1" size="xl" center>404</TitleStack>
        <p className="lead">That page doesn’t exist. It may have moved.</p>
        <div className="btn-row"><Link className="btn" to="/">Back home</Link><Link className="btn outline" to="/projects">See projects</Link></div>
      </div>
    </section>
  );
}

import { Footer } from './Footer.jsx';

const { Logo } = window.Ember;

// A page of plain writing, such as the privacy policy. Its words are in src/pages/.
export const TextPage = ({ html }) => (
  <div class="em-root" data-theme="light">
    <a class="w-skip" href="#main">Skip to the main content</a>
    <header class="w-sky" data-theme="dark">
      <div class="w-wrap" style="display: flex; align-items: center; min-height: 88px"><a href="/" class="w-link" aria-label="Halfsun home page"><Logo size={36} /></a></div>
    </header>
    <main id="main" class="w-wrap"><div class="w-text" dangerouslySetInnerHTML={{ __html: html }} /></main>
    <Footer />
  </div>
);

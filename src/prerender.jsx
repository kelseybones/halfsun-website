import './ember.js';
import './ds.js';
import { renderToString } from 'preact-render-to-string';
import { App } from './App.jsx';
import { Footer } from './Footer.jsx';
import { TextPage } from './TextPage.jsx';

export const home = () => renderToString(<App />);
export const textPage = (html) => renderToString(<TextPage html={html} />);
export const footer = () => renderToString(<Footer />);

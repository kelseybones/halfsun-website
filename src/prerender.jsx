import './ember.js';
import './ds.js';
import { renderToString } from 'preact-render-to-string';
import { App } from './App.jsx';

export default () => renderToString(<App />);

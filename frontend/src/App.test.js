import React from 'react';
import ReactDOMServer from 'react-dom/server';
import App from './App';

test('renders KisanAI App without crashing', () => {
  const html = ReactDOMServer.renderToString(<App />);
  expect(html).toContain('KisanAI');
});

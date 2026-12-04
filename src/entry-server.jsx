import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { SsrContext } from './ssr';

// Used by scripts/postbuild.mjs to prerender every route to static HTML.
export function render(url) {
  return renderToString(
    <SsrContext.Provider value>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </SsrContext.Provider>,
  );
}

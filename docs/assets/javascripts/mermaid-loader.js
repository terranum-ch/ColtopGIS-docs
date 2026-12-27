/*
 * Loads the local copy of Mermaid, and only when a page displays a diagram.
 *
 * Without a global "mermaid" object, the theme downloads Mermaid from a public
 * CDN. This stand-in prevents that download: the first diagram to render loads
 * "vendor/mermaid.min.js", which then replaces the stand-in.
 */
(() => {
  const source = new URL("vendor/mermaid.min.js", document.currentScript.src).href;
  let settings;
  let loading;

  const load = () => {
    loading ??= new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = source;
      script.onload = () => {
        window.mermaid.initialize(settings);
        resolve(window.mermaid);
      };
      script.onerror = () => reject(new Error("Unable to load Mermaid"));
      document.head.append(script);
    });
    return loading;
  };

  window.mermaid = {
    initialize: (value) => { settings = value; },
    render: async (...args) => (await load()).render(...args),
  };
})();

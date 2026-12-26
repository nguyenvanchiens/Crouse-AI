// Phiên bản Pyodide dùng để chạy Python trong trình duyệt.
// Khi đổi số ở đây: đổi luôn "pyodide" trong devDependencies và đường dẫn trong public/_headers (CSP),
// rồi chạy `npm run test:python` để chấm lại mọi bài tập bằng phiên bản mới.
export const PYODIDE_VERSION = '314.0.8';
export const PYODIDE_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

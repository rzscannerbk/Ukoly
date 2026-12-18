/* Rozpoznání textu z fotky (Tesseract, čeština) – běží v pozadí, mimo hlavní vlákno */
let M = null, api = null;
const base = self.location.href.replace(/[^/]*$/, '');
async function simdOk() {
  try { return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11])); } catch (e) { return false; }
}
async function init() {
  const name = (await simdOk()) ? 'tesseract-core-simd-lstm' : 'tesseract-core-lstm';
  self.postMessage({ progress: 'Načítám rozpoznávání textu…' });
  importScripts(base + name + '.js');
  M = await self.TesseractCore({ locateFile: f => base + f });
  self.postMessage({ progress: 'Načítám češtinu…' });
  const td = new Uint8Array(await (await fetch(base + 'ces.traineddata')).arrayBuffer());
  M.FS.writeFile('/ces.traineddata', td);
  api = new M.TessBaseAPI();
  if (api.Init('/', 'ces', 1) !== 0) throw new Error('init');
  api.SetVariable('user_defined_dpi', '300');
}
self.onmessage = async e => {
  try {
    if (!api) await init();
    self.postMessage({ progress: 'Čtu plakát…' });
    M.FS.writeFile('/input', e.data.img);
    // dva průchody: automatické rozvržení (drží řádky) + řídký text (velké nápisy na plakátech)
    const tsv = [];
    for (const psm of ['3', '11']) {
      api.SetVariable('tessedit_pageseg_mode', psm);
      if (api.SetImageFile(1, 0) === 1) throw new Error('img');
      api.Recognize(null);
      tsv.push(api.GetTSVText());
    }
    self.postMessage({ tsv });
  } catch (err) { self.postMessage({ error: String(err && err.message || err) }); }
};

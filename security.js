'use strict';
// क्लिकजैकिंग से बचाव: पेज किसी दूसरी साइट के फ्रेम में न खुले
if (window.top !== window.self) {
  document.documentElement.hidden = true;
  try { window.top.location.replace(window.self.location.href); } catch (e) { /* फ्रेम ने रोका, पेज छिपा रहेगा */ }
}

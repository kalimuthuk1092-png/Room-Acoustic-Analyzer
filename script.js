'use strict';

/**
 * Room Acoustic Analyzer — script.js
 * Uses Sabine's Formula: RT60 = 0.161 × V / A
 */

function analyze() {
  const errorEl   = document.getElementById('error-msg');
  const resultSec = document.getElementById('resultSection');
  const rt60El    = document.getElementById('rt60Value');
  const qualEl    = document.getElementById('qualityLabel');
  const traceEl   = document.getElementById('formulaTrace');

  // ── Gather inputs ──────────────────────────────
  const length = parseFloat(document.getElementById('length').value);
  const width  = parseFloat(document.getElementById('width').value);
  const height = parseFloat(document.getElementById('height').value);
  const alpha  = parseFloat(document.getElementById('material').value);

  // ── Validate ───────────────────────────────────
  const valid =
    !isNaN(length) && length > 0 &&
    !isNaN(width)  && width  > 0 &&
    !isNaN(height) && height > 0;

  if (!valid) {
    errorEl.textContent = '⚠ Please enter valid positive values for all dimensions.';
    resultSec.hidden = true;
    return;
  }

  errorEl.textContent = '';

  // ── Calculations ───────────────────────────────
  const volume      = length * width * height;                           // m³
  const surfaceArea = 2 * (length*width + length*height + width*height); // m²
  const absorption  = surfaceArea * alpha;                               // sabins
  const rt60        = 0.161 * (volume / absorption);                    // seconds

  // ── Classify quality ───────────────────────────
  let qualityText, qualityClass;

  if (rt60 < 0.5) {
    qualityText  = 'Overdamped\n(Too Dead)';
    qualityClass = 'quality--dead';
  } else if (rt60 <= 1.5) {
    qualityText  = 'Good Acoustics';
    qualityClass = 'quality--good';
  } else {
    qualityText  = 'Too Echoey';
    qualityClass = 'quality--echo';
  }

  // ── Render results ─────────────────────────────
  rt60El.textContent = rt60.toFixed(2);

  qualEl.textContent = qualityText;
  qualEl.className   = 'result-quality ' + qualityClass;

  traceEl.innerHTML =
    `V = ${length} × ${width} × ${height} = <span>${volume.toFixed(2)} m³</span><br>` +
    `SA = 2(LW + LH + WH) = <span>${surfaceArea.toFixed(2)} m²</span><br>` +
    `A = SA × α = ${surfaceArea.toFixed(2)} × ${alpha} = <span>${absorption.toFixed(4)} sabins</span><br>` +
    `RT60 = 0.161 × V / A = <span>${rt60.toFixed(2)} s</span>`;

  // Show results (with re-animation trick)
  resultSec.hidden = true;
  requestAnimationFrame(() => {
    resultSec.hidden = false;
  });
}

// ── Allow Enter key to trigger analysis ───────────
document.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') analyze();
});

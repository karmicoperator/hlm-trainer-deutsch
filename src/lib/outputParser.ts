export interface ParsedOutput {
  fixedEffects: { name: string; estimate: number; se: number; t: number }[];
  randomEffects: { name: string; variance: number; sd: number; corr?: number }[];
  residualVariance: number;
  residualSD: number;
  logLik: number;
  aic: number;
  bic: number;
  nObs: number;
  nGroups: number;
  icc?: number;
}

export function parseOutput(raw: string): ParsedOutput {
  const result: ParsedOutput = {
    fixedEffects: [],
    randomEffects: [],
    residualVariance: 0,
    residualSD: 0,
    logLik: 0,
    aic: 0,
    bic: 0,
    nObs: 0,
    nGroups: 0,
  };

  // Parse AIC/BIC/logLik line
  const aicLine = raw.match(/AIC\s+([\d.]+)\s+BIC\s+([\d.]+)\s+logLik\s+([-\d.]+)/);
  if (aicLine) {
    result.aic = parseFloat(aicLine[1]);
    result.bic = parseFloat(aicLine[2]);
    result.logLik = parseFloat(aicLine[3]);
  }

  // Alternative: logLik on separate line
  const logLikLine = raw.match(/logLik[:\s]+([-\d.]+)/);
  if (!aicLine && logLikLine) {
    result.logLik = parseFloat(logLikLine[1]);
  }

  // Parse number of observations and groups
  const obsLine = raw.match(/Number of obs:\s*(\d+),\s*groups:\s*\w+,\s*(\d+)/);
  if (obsLine) {
    result.nObs = parseInt(obsLine[1]);
    result.nGroups = parseInt(obsLine[2]);
  }

  // Parse random effects block
  const reStart = raw.indexOf('Random effects:');
  const reEnd = raw.indexOf('Number of obs:', reStart);
  if (reStart !== -1) {
    const reBlock = reEnd !== -1 ? raw.slice(reStart, reEnd) : raw.slice(reStart, reStart + 800);
    const lines = reBlock.split('\n').slice(2); // skip header lines

    for (const line of lines) {
      if (line.trim() === '' || line.includes('Groups') || line.includes('Name')) continue;

      // Residual line
      const residLine = line.match(/Residual\s+([\d.]+)\s+([\d.]+)/);
      if (residLine) {
        result.residualVariance = parseFloat(residLine[1]);
        result.residualSD = parseFloat(residLine[2]);
        continue;
      }

      // Random effect line: may start with group name or parameter name
      const reLine = line.match(/\s*(\w+)\s+([\d.]+)\s+([\d.]+)\s*([-\d.]+)?/);
      if (reLine && !line.includes('Residual')) {
        const name = reLine[1].replace(/[()]/g, '');
        const variance = parseFloat(reLine[2]);
        const sd = parseFloat(reLine[3]);
        const corr = reLine[4] ? parseFloat(reLine[4]) : undefined;
        if (!isNaN(variance) && name !== 'Groups') {
          result.randomEffects.push({ name, variance, sd, corr });
        }
      }
    }
  }

  // Parse fixed effects block
  const feStart = raw.indexOf('Fixed effects:');
  if (feStart !== -1) {
    const feBlock = raw.slice(feStart);
    const lines = feBlock.split('\n').slice(2); // skip header

    for (const line of lines) {
      if (line.trim() === '' || line.includes('Estimate')) continue;
      if (line.match(/^[A-Za-z]/)) {
        const parts = line.trim().split(/\s+/);
        if (parts.length >= 4) {
          const name = parts[0];
          const estimate = parseFloat(parts[1]);
          const se = parseFloat(parts[2]);
          const t = parseFloat(parts[3]);
          if (!isNaN(estimate)) {
            result.fixedEffects.push({ name, estimate, se, t });
          }
        }
      }
    }
  }

  // Auto-compute ICC if possible
  const intercept = result.randomEffects.find(r =>
    r.name === 'Intercept' || r.name === '(Intercept)' || r.name.toLowerCase().includes('intercept')
  );
  if (intercept && result.residualVariance > 0) {
    result.icc = intercept.variance / (intercept.variance + result.residualVariance);
  }

  return result;
}

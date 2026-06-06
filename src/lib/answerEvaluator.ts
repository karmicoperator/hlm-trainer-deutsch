import type { Question, CorrectionResult, RubricItem } from '../types';

// ---------------------------------------------------------------------------
// Synonym-Map: deutsche, englische, italienische und gemischte Varianten
// ---------------------------------------------------------------------------
const SYNONYM_MAP: Record<string, string[]> = {
  'intraklassenkorrelation': [
    'icc', 'intraklassen-korrelation', 'intraclass', 'intraclass correlation',
    'korrelation innerhalb', 'ahnlichkeit innerhalb', 'korrelation zwischen gruppen',
    'intra-class', 'intraklassen korrelation', 'intraklassenkorr',
    'korrelazione intraclasse', 'correlazione', 'intra class',
    'ahnlichkeit', 'ahnlichkeit der beobachtungen', 'homogenitat', 'homogenitat',
    'within group similarity', 'gruppenähnlichkeit', 'gruppenkorrelation',
    'gruppenahhnlichkeit', 'gruppenkorr',
  ],
  'gesamtmittelwert': [
    'grand mean', 'grand-mean', 'overall mean', 'gesamter mittelwert',
    'mittelwert uber alle', 'durchschnitt aller', 'erwartungswert',
    'mittlerer wert', 'general mean', 'totaler mittelwert', 'mean aller',
    'mittelwert gesamt', 'overall average', 'media generale', 'media totale',
    'gesamtdurchschnitt', 'allgemeiner mittelwert', 'mittlerer intercept',
    'durchschnittlicher wert', 'average across', 'mean across all',
    'average overall', 'average value', 'mittleres niveau',
  ],
  'anteil': [
    'prozent', '%', 'teil der varianz', 'proportion', 'portion',
    'quote', 'share', 'percentage', 'wie viel', 'wieviel varianz',
    'part of', 'parte della', 'percentuale', 'quota', 'how much',
    'wie gross', 'wie gros', 'welcher anteil', 'prozentualer anteil',
    'fraction', 'bruchanteil',
  ],
  'between-group': [
    'zwischen gruppen', 'zwischengruppen', 'gruppenunterschiede',
    'zwischen klassen', 'between group', 'between groups', 'between-groups',
    'intergruppen', 'inter-group', 'varianz zwischen', 'unterschiede zwischen den gruppen',
    'gruppenebene', 'group differences', 'between persons', 'between-person',
    'variabilita tra', 'tra i gruppi', 'tra le classi',
    'unterschiede auf gruppenebene', 'auf ebene der gruppen',
    'level 2 varianz', 'l2 varianz', 'macro-level', 'gruppenspezifisch',
  ],
  'hlm gerechtfertigt': [
    'hlm notwendig', 'hlm notig', 'mehrebenenanalyse gerechtfertigt',
    'mehrere ebenen', 'nicht-unabhangig', 'nicht unabhangig',
    'abhangigkeit der beobachtungen', 'verschachtelung', 'nested',
    'nested data', 'nested structure', 'hierarchical', 'hierarchische daten',
    'beobachtungen sind nicht unabhangig', 'observations not independent',
    'clustered', 'cluster', 'non-independence', 'non independence',
    'abhangige beobachtungen', 'gruppierte daten', 'struttura gerarchica',
    'dati gerarchici', 'dati annidati', 'struttura nested',
    'multilevel', 'multi-level', 'mehrebenen', 'ebenen vorhanden',
    'verletzt unabhangigkeitsannahme', 'unabhangigkeit verletzt',
    'independence assumption violated', 'beobachtungen nicht unabhangig',
  ],
  'referenzgruppe': [
    'referenzkategorie', 'referenz', 'baseline', 'vergleichsgruppe',
    'fur klassen mit', 'mittlerer lehrererfahrung', 'mittelwert des moderators',
    'durchschnittliche klasse', 'reference group', 'reference category',
    'reference', 'kategorie 0', 'gruppe 0', 'erste gruppe',
    'gruppe mit mittelwert', 'average group', 'mean group',
    'gruppo di riferimento', 'categoria di riferimento', 'gruppo base',
    'fur den mittelwert', 'bei durchschnittlicher', 'wenn moderator null',
    'wenn l2 pradiktor null', 'wenn predictor zero', 'for the average',
  ],
  'simple slope': [
    'einfache steigung', 'bedingter slope', 'bedingter effekt',
    'slope fur', 'conditional slope', 'slope at', 'simple slopes',
    'slope bei', 'effekt bei', 'effekt fur', 'wirkung bei',
    'steigung fur', 'steigung bei', 'pendenza semplice', 'slope condizionale',
    'effekt von motivation', 'effekt des pradiktors',
    'slope in dieser gruppe', 'slope for this group', 'spezifischer slope',
    'gruppenspezifischer effekt', 'slope at mean', 'slope bei mittelwert',
  ],
  'unterschied zwischen slopes': [
    'differenz der steigungen', 'variation der slopes', 'steigung verandert sich',
    'unterschiedliche steigungen', 'moderiert den slope', 'moderation des effekts',
    'slope unterscheidet sich', 'slopes variieren', 'variation in slopes',
    'wie sehr sich der effekt andert', 'effekt andert sich', 'moderation',
    'slope difference', 'difference in slopes', 'effekt von motivation andert sich',
    'differenza tra pendenze', 'variazione degli slope',
    'wie stark sich der slope andert', 'veranderung des slopes',
    'slope wird starker', 'slope wird schwacher', 'slope increases', 'slope decreases',
    'effekt verstarkt sich', 'effekt abschwacht', 'effekt wachst',
    'change in slope', 'by how much the slope changes',
  ],
  'linearer verlauf': [
    'linear', 'gerade linie', 'gleichmasige steigung', 'konstante steigung',
    'proportional', 'linear trend', 'linearer trend', 'gleichmasig',
    'constant rate', 'konstante rate', 'gleichformig', 'grade linie',
    'andamento lineare', 'tendenza lineare', 'crescita lineare',
    'gleichbleibende veranderung', 'konstante veranderung', 'gleichmasige veranderung',
    'immer gleich', 'same rate', 'gerade steigung', 'stetige veranderung',
  ],
  'nicht-linearer': [
    'nicht linear', 'nonlinear', 'non-linear', 'kurvilinear',
    'unregelmasig', 'flexibler verlauf', 'verschiedene verlaufe',
    'kein linearer', 'kein fester trend', 'variierender verlauf',
    'unterschiedliche veranderungen', 'different changes',
    'non lineare', 'andamento non lineare', 'variabile',
    'nicht konstant', 'nicht gleichmasig', 'unterschiedliche steigungen',
    'different rates', 'variable rates', 'ungleichmassig',
  ],
  'dummy-codierung': [
    'dummy', 'dummy-variablen', 'dummy variablen', 'dummy coding',
    'indikatorvariablen', 'binare kodierung', 'kontrastvariablen',
    '0/1 kodierung', '0 und 1', 'binary coding', 'indicator variables',
    'dummy coded', 'dummykodierung', 'dummy codierung',
    'codifica dummy', 'variabili dummy', 'codifica binaria',
    'null eins kodierung', '0-1 kodierung', 'binar kodiert',
    'nullen und einsen', 'coded as 0 and 1', 'binary variable',
  ],
  'steigung': [
    'slope', 'anstieg', 'zuwachs pro', 'veranderung pro',
    'effekt von zeit', 'wachstumsrate', 'growth rate', 'rate of change',
    'change per', 'veranderung je', 'pro einheit', 'pro zeitpunkt',
    'zunahme', 'change', 'gradient', 'pendenza', 'coefficiente',
    'pro messzeitpunkt', 'pro zeitschritt', 'je zeiteinheit',
    'effekt der zeit', 'zeiteffekt', 'time effect', 'wachstum pro',
    'veranderung', 'anstieg pro',
  ],
  'referenzkategorie': [
    'referenzpunkt', 'baseline', 'vergleichspunkt', 'zeitpunkt 0',
    'reference category', 'reference point', 'erster zeitpunkt',
    'ausgangspunkt', 'starting point', 't0', 't=0', 'erste messung',
    'initial', 'anfangswert', 'categoria di riferimento', 'punto di riferimento',
    'erster messpunkt', 'messung 0', 'beginn', 'anfang', 'start',
    'time 0', 'time zero', 'beginning', 'initial measurement',
    'erste beobachtung', 'erster wert',
  ],
  'residualvarianz': [
    'residuale varianz', 'restliche varianz', 'within-group varianz',
    'within varianz', 'level-1 varianz', 'fehlerterm', 'sigma', 'residual variance',
    'error variance', 'within variance', 'unexplained variance',
    'unerklaerte varianz', 'restfehler', 'level 1 varianz', 'l1 varianz', 'residuals',
    'varianza residua', 'varianza residuale', 'errore', 'varianza errore',
    'within-person varianz', 'intraindividuelle varianz', 'within variability',
    'verbleibende varianz', 'nicht erklarte varianz', 'fehler varianz',
    'restvarianz', 'rest varianz', 'sigma quadrat', 'sigma squared',
  ],
  'random intercept varianz': [
    'tau00', 'between-person varianz', 'intercept varianz',
    'varianz der intercepts', 'gruppenspezifische abweichung',
    'random intercept variance', 'between group variance',
    'intercept variation', 'variance of intercepts', 'between-varianz',
    'varianz zwischen gruppen', 'group variance', 't00',
    'varianza degli intercept', 'varianza tra gruppi',
    'unterschiede in den ausgangswerten', 'unterschiede zwischen gruppen',
    'gruppenunterschiede im mittelwert', 'between-group variability',
    'tau 00', 'tau null null', 'zufaellige intercept varianz',
    'random intercept variation', 'variability in intercepts',
  ],
  'erklaert': [
    'reduziert', 'aufgeklart', 'aufgeklärt', 'vermindert', 'geringer',
    'weniger varianz', 'aufklarung', 'explains', 'explained',
    'accounts for', 'aufgeklart durch', 'varianzaufklarung',
    'r²', 'pseudo r²', 'erklart durch', 'durch x erklart',
    'explained by', 'reduces variance', 'variance explained',
    'spiega', 'spiegato', 'riduce', 'varianza spiegata',
    'aufklarungsrate', 'erklarungskraft', 'predictive power',
    'wird reduziert', 'sinkt', 'geht zuruck', 'kleiner wird',
    'nimmt ab', 'verringert sich', 'wird kleiner',
  ],
  'tau00': ['between-varianz', 'intercept-varianz', 'varianz zwischen', 'tau 00', 't00', 'random intercept var', 'τ00'],
  'tau11': ['slope-varianz', 'varianz der slopes', 'random slope varianz', 'tau 11', 't11', 'random slope var', 'τ11'],
  'unabhangigkeit': [
    'independence', 'unabh', 'independent', 'non-independent', 'abhangig',
    'dependent', 'abhangigkeit', 'abhaengig', 'nicht unabhaengig',
  ],
  'standardfehler': [
    'standard error', 'se', 'standard fehler', 'fehler der schatzung',
    'se unterschatzt', 'verzerrte se', 'standard errors biased',
    'errore standard', 'se zu klein', 'se falsch',
  ],
  'type-i-fehler': [
    'alpha fehler', 'falscher treffer', 'falsch positiv', 'false positive',
    'typ 1 fehler', 'type i error', 'errore di tipo 1', 'alpha-fehler',
    'falsch signifikant', 'faelschlicherweise signifikant',
  ],
  'fixed effect': ['fixer effekt', 'fester effekt', 'fixierter effekt', 'gamma', 'fixed', 'fixe effekte', 'feste effekte'],
  'random effect': ['zufalliger effekt', 'zufaellige abweichung', 'u0j', 'u1j', 'random', 'zufaellige effekte'],
  'cross-level': ['kreuzebenen', 'ebenubergreifend', 'interaktion zwischen ebenen', 'l1 l2', 'cross level', 'interaktion l1 l2', 'level 1 level 2 interaktion'],
  'grand-mean-zentriert': ['grand mean zentriert', 'am gesamtmittelwert zentriert', 'gesamtmittelwert abgezogen', 'gmc', 'grand mean centering', 'um gesamtmittelwert'],
  'group-mean-zentriert': ['gruppenmittelwert zentriert', 'am klassenmittel zentriert', 'within-person zentriert', 'cwc', 'group mean centering', 'um gruppenmittelwert'],
  'likelihood-ratio-test': ['lr-test', 'lrt', 'chi²-differenztest', 'devianztest', 'anova-vergleich', 'likelihood ratio', 'modellvergleich', 'likelihood test', 'chi squared test', 'chi2 test'],
  'devianz': ['deviance', '-2 log likelihood', '-2ll', 'log-likelihood-differenz', 'devianzwert', '-2loglik', 'log likelihood'],
  'kein kausaler': ['nicht kausal', 'kein kausalschluss', 'keine kausalitat', 'deskriptiv', 'zusammenhang kein effekt', 'non causale', 'non causalita', 'kein ursache', 'no causality', 'not causal', 'nur zusammenhang', 'nur korrelation'],
  'kontrolliert fur': ['unter kontrolle', 'bei kontrolle', 'partialisiert', 'bereinigt um', 'netto-effekt', 'controlling for', 'after controlling', 'kontrolliert', 'wenn man kontrolliert'],
  'slope-varianz': [
    'tau11', 'varianz der slopes', 'random slope varianz', 'slope variation',
    'variation der slopes', 'heterogenitat der slopes', 'unterschiede in den slopes',
    'slope variiert', 'slopes unterscheiden sich', 'unterschiedliche slopes',
  ],
  'kompositionseffekt': [
    'komposition', 'kompositions effekt', 'composition effect',
    'l1 pradiktor reduziert l2 varianz', 'level-1 erklart level-2',
    'zusammensetzung der gruppen', 'gruppenkomposition',
    'effetto di composizione', 'effetto composizione',
    'aggregierter l1 pradiktor', 'klassenmittelwert',
  ],
  'within-group': [
    'innerhalb gruppe', 'within group', 'innerhalb der klassen',
    'innerhalb', 'within', 'intragruppen', 'intra-group',
    'individuell', 'individual level', 'level 1', 'l1',
    'within-person', 'within person', 'intra-individual',
  ],
};

// ---------------------------------------------------------------------------
// Normalisierung: Umlaute, Bindestriche, Leerzeichen
// ---------------------------------------------------------------------------
function normalizeGerman(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, 'a').replace(/ae(?=[a-z])/g, 'a')
    .replace(/ö/g, 'o').replace(/oe(?=[a-z])/g, 'o')
    .replace(/ü/g, 'u').replace(/ue(?=[a-z])/g, 'u')
    .replace(/ß/g, 'ss')
    .replace(/[-_]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// ---------------------------------------------------------------------------
// Stamm-Matching: fängt Flexionsendungen ab
// ---------------------------------------------------------------------------
function stemMatch(normalizedAnswer: string, term: string): boolean {
  const normalizedTerm = normalizeGerman(term);
  const stemLength = Math.max(4, Math.floor(normalizedTerm.length * 0.75));
  const stem = normalizedTerm.slice(0, stemLength);
  if (stem.length < 4) return false;
  return normalizedAnswer.includes(stem);
}

// ---------------------------------------------------------------------------
// Levenshtein-Distanz für Tippfehler-Toleranz
// ---------------------------------------------------------------------------
function levenshtein(a: string, b: string): number {
  const m = a.length, n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = a[i-1] === b[j-1]
        ? dp[i-1][j-1]
        : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
  return dp[m][n];
}

function fuzzyWordMatch(normalizedAnswer: string, term: string): boolean {
  const termWords = normalizeGerman(term).split(' ').filter(w => w.length >= 6);
  if (termWords.length === 0) return false;
  const answerWords = normalizedAnswer.split(' ');
  return termWords.every(tw =>
    answerWords.some(aw => {
      if (Math.abs(aw.length - tw.length) > 2) return false;
      return levenshtein(aw, tw) <= 2;
    })
  );
}

// ---------------------------------------------------------------------------
// Numerische Toleranz
// ---------------------------------------------------------------------------
function extractNumbers(text: string): number[] {
  const matches = text.match(/\d+[.,]\d+/g) ?? [];
  return matches.map(m => parseFloat(m.replace(',', '.')));
}

function numberMatches(userAnswer: string, target: number, toleranceDecimals: number = 2): boolean {
  const found = extractNumbers(userAnswer);
  const tolerance = 0.5 * Math.pow(10, -toleranceDecimals);
  return found.some(n => Math.abs(n - target) <= tolerance);
}

function numberMatchesPercent(userAnswer: string, target: number): boolean {
  return numberMatches(userAnswer, target * 100, 1);
}

// ---------------------------------------------------------------------------
// Kern-Matching: 5 Ebenen
// ---------------------------------------------------------------------------
function matchesKeyword(userAnswer: string, keyword: string): boolean {
  const normalized = normalizeGerman(userAnswer);
  const keywordNorm = normalizeGerman(keyword);

  // Ebene 1: Direkter Match nach Normalisierung
  if (normalized.includes(keywordNorm)) return true;

  // Ebene 2: Synonym-Match
  const synonyms =
    SYNONYM_MAP[keyword.toLowerCase()] ??
    SYNONYM_MAP[keywordNorm] ??
    [];
  if (synonyms.some(syn => normalized.includes(normalizeGerman(syn)))) return true;

  // Ebene 3: Stamm-Matching
  if (stemMatch(normalized, keywordNorm)) return true;
  if (synonyms.some(syn => stemMatch(normalized, syn))) return true;

  // Ebene 4: Numerischer Match
  const numericPattern = /(\d+[.,]\d+)/;
  const keywordNumber = numericPattern.exec(keyword);
  if (keywordNumber) {
    const target = parseFloat(keywordNumber[1].replace(',', '.'));
    if (numberMatches(userAnswer, target, 2)) return true;
    if (numberMatchesPercent(userAnswer, target)) return true;
  }

  // Ebene 5: Fuzzy-Match für Tippfehler (Levenshtein ≤ 2)
  if (fuzzyWordMatch(normalized, keywordNorm)) return true;
  if (synonyms.some(syn => fuzzyWordMatch(normalized, normalizeGerman(syn)))) return true;

  return false;
}

// ---------------------------------------------------------------------------
// Deutsches Feedback
// ---------------------------------------------------------------------------
function buildGermanFeedback(
  matched: RubricItem[],
  missed: RubricItem[],
  score: number,
  _question: Question
): string {
  const parts: string[] = [];

  if (score >= 9) {
    parts.push('Ausgezeichnet! Ihre Antwort trifft die wesentlichen Punkte sehr präzise.');
  } else if (score >= 7) {
    parts.push('Gut! Die wichtigsten Aspekte sind korrekt erfasst.');
  } else if (score >= 5) {
    parts.push('Teilweise richtig. Der Grundgedanke stimmt, einige wichtige Details fehlen noch.');
  } else if (score >= 4) {
    parts.push('Ansatz erkennbar, aber zentrale Aspekte fehlen oder sind ungenau.');
  } else {
    parts.push('Die Antwort erfasst die wesentlichen Punkte noch nicht ausreichend.');
  }

  const requiredMatched = matched.filter(r => r.required);
  if (requiredMatched.length > 0) {
    const goodPoints = requiredMatched.map(r => `✓ ${r.description}`).join('\n');
    parts.push('\nKorrekt erfasst:\n' + goodPoints);
  }

  if (missed.length > 0) {
    const missingPoints = missed.map(r => {
      const marker = r.required ? '✗' : '○';
      const importance = r.required ? ' (wichtig)' : ' (Bonuspunkt)';
      return `${marker} ${r.description}${importance}`;
    }).join('\n');
    parts.push('\nNoch zu ergänzen:\n' + missingPoints);
  }

  return parts.join('\n');
}

function buildItalianTip(examTrap: string): string {
  const t = examTrap.toLowerCase();
  if (t.includes('icc') && t.includes('kausal')) {
    return '*Ricorda: l\'ICC non è una misura causale — descrive solo la somiglianza all\'interno dei gruppi.*';
  }
  if (t.includes('γ10') || t.includes('simple slope')) {
    return '*Ricorda: nel SAOM, γ10 è uno "Simple Slope" valido solo per il valore di riferimento del moderatore — non per tutte le classi.*';
  }
  if (t.includes('pseudo-r²') || t.includes('r²') || t.includes('r2')) {
    return '*Attenzione: lo pseudo-R² può essere negativo nel HLM — non indica necessariamente un modello peggiore.*';
  }
  if (t.includes('kontrast')) {
    return '*Ricorda: i contrasti k1, k2, k3 sono differenze rispetto alla categoria di riferimento (t=0), non differenze consecutive tra i punti temporali.*';
  }
  if (t.includes('level-2') || t.includes('l2')) {
    return '*Attenzione: anche i predittori di Level-1 possono ridurre la varianza di Level-2 (effetto di composizione).*';
  }
  return '*Attenzione a questa trappola tipica degli esami — rileggi la soluzione ideale con cura.*';
}

// ---------------------------------------------------------------------------
// Haupt-Funktion
// ---------------------------------------------------------------------------
export function evaluateAnswer(question: Question, userAnswer: string): CorrectionResult {
  // A-Frage
  if (question.format === 'a-frage') {
    const selectedIndex = parseInt(userAnswer);
    const isCorrect = question.correctOptions?.includes(selectedIndex);
    return {
      score: isCorrect ? 10 : 0,
      matchedKeywords: isCorrect ? ['Korrekte Antwort gewählt'] : [],
      missedKeywords: isCorrect ? [] : ['Falsche Antwort'],
      feedback: isCorrect
        ? 'Richtig! Sie haben die korrekte Antwort gewählt.'
        : 'Leider falsch. Lesen Sie die Musterlösung sorgfältig durch.',
      idealAnswer: question.idealAnswer,
      examTrap: question.examTrap,
    };
  }

  // K-Prim
  if (question.format === 'k-prim') {
    const selectedIndex = parseInt(userAnswer);
    const isCorrect = selectedIndex === (question.correctOptions?.[0] ?? -1);
    return {
      score: isCorrect ? 10 : 0,
      matchedKeywords: isCorrect ? ['Alle Aussagen korrekt bewertet'] : [],
      missedKeywords: isCorrect ? [] : ['Falsche Zuordnung von Richtig/Falsch'],
      feedback: isCorrect
        ? 'Richtig! Alle Aussagen korrekt bewertet.'
        : 'Leider falsch. Überprüfen Sie die Begründung in der Musterlösung.',
      idealAnswer: question.idealAnswer,
      examTrap: question.examTrap,
    };
  }

  // Open / Theory / Calculation
  const rubric = question.rubric;
  const wordCount = userAnswer.trim().split(/\s+/).filter(w => w.length > 0).length;

  if (rubric.length === 0 || wordCount <= 1) {
    return {
      score: 0,
      matchedKeywords: [],
      missedKeywords: [],
      feedback: 'Bitte geben Sie eine Antwort ein.',
      idealAnswer: question.idealAnswer,
    };
  }

  const matched: RubricItem[] = [];
  const missed: RubricItem[] = [];

  for (const item of rubric) {
    if (matchesKeyword(userAnswer, item.keyword)) {
      matched.push(item);
    } else {
      missed.push(item);
    }
  }

  const totalWeight = rubric.reduce((sum, r) => sum + r.weight, 0);
  const matchedWeight = matched.reduce((sum, r) => sum + r.weight, 0);

  let rawScore = totalWeight > 0 ? (matchedWeight / totalWeight) * 10 : 0;

  // Minimalscore: mindestens 1 required Keyword getroffen → min 5.0
  const requiredMatched = matched.filter(r => r.required).length;
  if (requiredMatched >= 1) {
    rawScore = Math.max(rawScore, 5.0);
  }

  // Minimalscore: Antwort mit Inhalt aber kein Keyword → min 2.0
  if (wordCount > 5 && rawScore < 2.0) {
    rawScore = 2.0;
  }

  // Ausführlichkeits-Bonus
  if (wordCount >= 40) {
    rawScore = Math.min(10, rawScore + 1.0);
  } else if (wordCount >= 20) {
    rawScore = Math.min(10, rawScore + 0.5);
  }

  // Aufrunden auf 0.5 — zugunsten der Benutzerin
  const score = Math.min(10, Math.ceil(rawScore * 2) / 2);

  const feedback = buildGermanFeedback(matched, missed, score, question);

  const examTrapTriggered = question.examTrap && missed.some(r => r.required);
  const italianTip = examTrapTriggered ? buildItalianTip(question.examTrap!) : undefined;

  return {
    score,
    matchedKeywords: matched.map(r => r.keyword),
    missedKeywords: missed.map(r => r.keyword),
    feedback,
    italianTip,
    idealAnswer: question.idealAnswer,
    examTrap: examTrapTriggered ? question.examTrap : undefined,
  };
}

import type { ModelType } from '../types';

export const sampleOutputs: Record<ModelType, string> = {
  IOM: `Linear mixed model fit by maximum likelihood ['lmerMod']
Formula: leistung ~ 1 + (1 | klasse_id)
   Data: daten

     AIC      BIC   logLik deviance df.resid
  4821.3   4832.6  -2407.6   4815.3      447

Scaled residuals:
    Min      1Q  Median      3Q     Max
-2.8312 -0.6891  0.0134  0.6723  3.1045

Random effects:
 Groups     Name        Variance Std.Dev.
 klasse_id  (Intercept)  412.34   20.306
 Residual                894.21   29.903
Number of obs: 450, groups:  klasse_id, 30

Fixed effects:
            Estimate Std. Error t value
(Intercept)  498.721      3.841  129.85

ICC = 412.34 / (412.34 + 894.21) = 0.316`,

  RIM: `Linear mixed model fit by maximum likelihood ['lmerMod']
Formula: leistung ~ motivation + (1 | klasse_id)
   Data: daten

     AIC      BIC   logLik deviance df.resid
  4745.8   4761.8  -2368.9   4737.8      446

Scaled residuals:
    Min      1Q  Median      3Q     Max
-2.9103 -0.6712  0.0089  0.6534  3.0214

Random effects:
 Groups     Name        Variance Std.Dev.
 klasse_id  (Intercept)  395.12   19.878
 Residual                721.43   26.859
Number of obs: 450, groups:  klasse_id, 30

Fixed effects:
            Estimate Std. Error t value
(Intercept)  499.342      3.773  132.35
motivation     4.187      0.412   10.16

Level-1 Pseudo-R² = 1 - (395.12 + 721.43) / (412.34 + 894.21) = 0.146`,

  RCM: `Linear mixed model fit by maximum likelihood ['lmerMod']
Formula: leistung ~ motivation + (motivation | klasse_id)
   Data: daten

     AIC      BIC   logLik deviance df.resid
  4730.2   4758.1  -2359.1   4718.2      444

Scaled residuals:
    Min      1Q  Median      3Q     Max
-2.8834 -0.6621  0.0145  0.6489  2.9876

Random effects:
 Groups     Name        Variance Std.Dev. Corr
 klasse_id  (Intercept)  378.45   19.454
            motivation     5.421    2.329  0.12
 Residual                698.32   26.427
Number of obs: 450, groups:  klasse_id, 30

Fixed effects:
            Estimate Std. Error t value
(Intercept)  499.128      3.691  135.23
motivation     4.231      0.567    7.46

LR-Test (RIM vs. RCM):
        Df    AIC    BIC  logLik deviance  Chisq Chi Df Pr(>Chisq)
RIM      4 4745.8 4761.8 -2368.9   4737.8
RCM      6 4730.2 4758.1 -2359.1   4718.2 19.576      2  5.62e-05 ***`,

  IAOM_Kontext: `Linear mixed model fit by maximum likelihood ['lmerMod']
Formula: leistung ~ motivation + motivation_gm + (1 | klasse_id)
   Data: daten

     AIC      BIC   logLik deviance df.resid
  4738.4   4758.1  -2364.2   4728.4      445

Scaled residuals:
    Min      1Q  Median      3Q     Max
-2.9034 -0.6798  0.0112  0.6623  3.0456

Random effects:
 Groups     Name        Variance Std.Dev.
 klasse_id  (Intercept)  203.78   14.275
 Residual                721.34   26.857
Number of obs: 450, groups:  klasse_id, 30

Fixed effects:
               Estimate Std. Error t value
(Intercept)     498.912      2.912  171.34
motivation        4.198      0.412   10.19  (Within-Group-Effekt)
motivation_gm    28.341      5.123    5.53  (Between-Group / Kontexteffekt)

Netto-Kontexteffekt = 28.341 - 4.198 = 24.143`,

  IAOM_Allgemein: `Linear mixed model fit by maximum likelihood ['lmerMod']
Formula: leistung ~ motivation + schultyp + (1 | klasse_id)
   Data: daten

     AIC      BIC   logLik deviance df.resid
  4712.5   4732.2  -2351.3   4702.5      445

Scaled residuals:
    Min      1Q  Median      3Q     Max
-2.8923 -0.6734  0.0098  0.6578  3.0123

Random effects:
 Groups     Name        Variance Std.Dev.
 klasse_id  (Intercept)  187.23   13.683
 Residual                721.87   26.868
Number of obs: 450, groups:  klasse_id, 30

Fixed effects:
            Estimate Std. Error t value
(Intercept)  467.832      5.234   89.38
motivation     4.203      0.412   10.20
schultyp      35.124      7.891    4.45

Level-2 Pseudo-R² = 1 - 187.23 / 412.34 = 0.546`,

  SAOM: `Linear mixed model fit by maximum likelihood ['lmerMod']
Formula: leistung ~ motivation * lehrererfahrung + schultyp + (motivation | klasse_id)
   Data: daten

     AIC      BIC   logLik deviance df.resid
  4689.3   4729.4  -2335.7   4671.3      441

Scaled residuals:
    Min      1Q  Median      3Q     Max
-2.8712 -0.6598  0.0134  0.6512  2.9834

Random effects:
 Groups     Name        Variance Std.Dev. Corr
 klasse_id  (Intercept)  162.34   12.741
            motivation     2.891    1.700  0.23
 Residual                698.12   26.423
Number of obs: 450, groups:  klasse_id, 30

Fixed effects:
                           Estimate Std. Error t value
(Intercept)                 472.341      5.891   80.18
motivation                    4.234      0.534    7.93  (γ10: bei mittl. Lehrererfahrung)
lehrererfahrung              12.456      3.234    3.85  (γ01)
schultyp                     34.891      7.123    4.90  (γ01_schultyp)
motivation:lehrererfahrung    2.813      0.678    4.15  (γ11: Cross-Level-Interaktion)`,

  RM_IOM: `Linear mixed model fit by maximum likelihood ['lmerMod']
Formula: leistung ~ 1 + (1 | person_id)
   Data: daten_rm

     AIC      BIC   logLik deviance df.resid
  1823.4   1831.2   -908.7   1817.4      237

Scaled residuals:
    Min      1Q  Median      3Q     Max
-2.7823 -0.6712  0.0234  0.6834  2.9123

Random effects:
 Groups    Name        Variance Std.Dev.
 person_id (Intercept)  312.45   17.678
 Residual               124.32   11.150
Number of obs: 240, groups:  person_id, 60

Fixed effects:
            Estimate Std. Error t value
(Intercept)   78.234      2.341   33.42

ICC = 312.45 / (312.45 + 124.32) = 0.715`,

  RM_Trend_RI: `Linear mixed model fit by maximum likelihood ['lmerMod']
Formula: leistung ~ zeitpunkt + (1 | person_id)
   Data: daten_rm

     AIC      BIC   logLik deviance df.resid
  1698.3   1710.1   -845.2   1690.3      236

Scaled residuals:
    Min      1Q  Median      3Q     Max
-2.8123 -0.6534  0.0123  0.6723  2.8934

Random effects:
 Groups    Name        Variance Std.Dev.
 person_id (Intercept)  311.23   17.644
 Residual                62.34    7.896
Number of obs: 240, groups:  person_id, 60

Fixed effects:
            Estimate Std. Error t value
(Intercept)   53.124      2.338   22.73
zeitpunkt      8.234      0.412   19.98

Level-1 Pseudo-R² = 1 - (311.23 + 62.34) / (312.45 + 124.32) = 0.145`,

  RM_Trend_RC: `Linear mixed model fit by maximum likelihood ['lmerMod']
Formula: leistung ~ zeitpunkt + (zeitpunkt | person_id)
   Data: daten_rm

     AIC      BIC   logLik deviance df.resid
  1672.4   1692.1   -830.2   1660.4      234

Scaled residuals:
    Min      1Q  Median      3Q     Max
-2.7912 -0.6421  0.0156  0.6589  2.8712

Random effects:
 Groups    Name        Variance Std.Dev. Corr
 person_id (Intercept)  289.34   17.010
            zeitpunkt     14.23    3.772  -0.18
 Residual                31.45    5.608
Number of obs: 240, groups:  person_id, 60

Fixed effects:
            Estimate Std. Error t value
(Intercept)   53.219      2.197   24.22
zeitpunkt      8.241      0.523   15.76

LR-Test (RI vs. RC):
        Df    AIC    BIC  logLik deviance  Chisq Chi Df Pr(>Chisq)
RI       4 1698.3 1710.1 -845.2  1690.3
RC       6 1672.4 1692.1 -830.2  1660.4  30.023      2  2.94e-07 ***`,

  RM_Trend_SAOM: `Linear mixed model fit by maximum likelihood ['lmerMod']
Formula: leistung ~ zeitpunkt * gruppe + (zeitpunkt | person_id)
   Data: daten_rm

     AIC      BIC   logLik deviance df.resid
  1658.3   1685.4   -821.2   1642.3      232

Scaled residuals:
    Min      1Q  Median      3Q     Max
-2.7634 -0.6312  0.0198  0.6478  2.8512

Random effects:
 Groups    Name        Variance Std.Dev. Corr
 person_id (Intercept)  201.23   14.185
            zeitpunkt     11.45    3.384  -0.22
 Residual                31.34    5.598
Number of obs: 240, groups:  person_id, 60

Fixed effects:
                  Estimate Std. Error t value
(Intercept)         45.123      2.891   15.61  (γ00: Kontrollgruppe, t=0)
zeitpunkt            5.234      0.634    8.25  (γ10: Trend Kontrollgruppe)
gruppe              18.234      4.089    4.46  (γ01: Gruppenunterschied bei t=0)
zeitpunkt:gruppe     5.891      0.896    6.57  (γ11: Unterschied im Trend)`,

  RM_Kontrast_RI: `Linear mixed model fit by maximum likelihood ['lmerMod']
Formula: leistung ~ k1 + k2 + k3 + (1 | person_id)
   Data: daten_rm

     AIC      BIC   logLik deviance df.resid
  1701.2   1720.9   -844.6   1689.2      234

Scaled residuals:
    Min      1Q  Median      3Q     Max
-2.8234 -0.6589  0.0145  0.6712  2.8923

Random effects:
 Groups    Name        Variance Std.Dev.
 person_id (Intercept)  310.45   17.623
 Residual                63.21    7.951
Number of obs: 240, groups:  person_id, 60

Fixed effects:
            Estimate Std. Error t value
(Intercept)   53.112      2.335   22.75  (γ00: Mittelwert Zeitpunkt 0)
k1             8.123      0.734   11.07  (γ10: t1 vs. t0)
k2            16.456      0.734   22.42  (γ20: t2 vs. t0)
k3            24.789      0.734   33.77  (γ30: t3 vs. t0)`,

  RM_Kontrast_RC: `Linear mixed model fit by maximum likelihood ['lmerMod']
Formula: leistung ~ k1 + k2 + k3 + (k1 + k2 + k3 | person_id)
   Data: daten_rm

     AIC      BIC   logLik deviance df.resid
  1680.4   1724.5   -826.2   1652.4      226

Scaled residuals:
    Min      1Q  Median      3Q     Max
-2.7823 -0.6423  0.0167  0.6534  2.8634

Random effects:
 Groups    Name        Variance Std.Dev. Corr
 person_id (Intercept)  291.34   17.069
            k1            12.45    3.528  -0.15
            k2            18.23    4.270  -0.21  0.34
            k3            21.78    4.667  -0.18  0.29  0.45
 Residual                28.91    5.377
Number of obs: 240, groups:  person_id, 60

Fixed effects:
            Estimate Std. Error t value
(Intercept)   53.145      2.201   24.15
k1             8.134      0.567   14.34
k2            16.478      0.678   24.30
k3            24.812      0.756   32.82`,

  RM_Kontrast_SAOM: `Linear mixed model fit by maximum likelihood ['lmerMod']
Formula: leistung ~ (k1 + k2 + k3) * gruppe + (k1 + k2 + k3 | person_id)
   Data: daten_rm

     AIC      BIC   logLik deviance df.resid
  1659.2   1721.3   -813.6   1627.2      222

Scaled residuals:
    Min      1Q  Median      3Q     Max
-2.7512 -0.6234  0.0189  0.6412  2.8312

Random effects:
 Groups    Name        Variance Std.Dev. Corr
 person_id (Intercept)  178.34   13.354
            k1            10.23    3.198  -0.19
            k2            15.67    3.959  -0.23  0.31
            k3            19.45    4.410  -0.20  0.27  0.42
 Residual                28.78    5.365
Number of obs: 240, groups:  person_id, 60

Fixed effects:
            Estimate Std. Error t value
(Intercept)   44.234      2.456   18.01  (Kontrollgruppe, t=0)
k1             5.234      0.712    7.35  (Kontrollgruppe: t1 vs. t0)
k2            10.567      0.856   12.34  (Kontrollgruppe: t2 vs. t0)
k3            15.891      0.956   16.62  (Kontrollgruppe: t3 vs. t0)
gruppe        18.456      3.474    5.31  (Gruppenunterschied bei t=0)
k1:gruppe      5.234      1.007    5.20  (Treatment-Effekt: t1 vs. t0)
k2:gruppe     10.789      1.210    8.92  (Treatment-Effekt: t2 vs. t0)
k3:gruppe     15.412      1.351   11.41  (Treatment-Effekt: t3 vs. t0)`,
};

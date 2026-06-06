import type { ModelType } from '../types';

export const rCodeMap: Record<ModelType, string> = {
  IOM: `library(lme4)
library(lmerTest)

# Daten laden
daten <- read.csv("schulleistung.csv")

# Modell 0: Intercept-Only-Modell
m0 <- lmer(leistung ~ 1 + (1 | klasse_id), data = daten, REML = FALSE)
summary(m0)

# ICC berechnen
icc <- as.numeric(VarCorr(m0)$klasse_id[1]) /
       (as.numeric(VarCorr(m0)$klasse_id[1]) + sigma(m0)^2)
cat("ICC =", round(icc, 3), "\\n")`,

  RIM: `library(lme4)
library(lmerTest)

daten <- read.csv("schulleistung.csv")

# Modell 0 (Referenz)
m0 <- lmer(leistung ~ 1 + (1 | klasse_id), data = daten, REML = FALSE)

# Modell 1: Random-Intercept-Modell mit Motivation
m1 <- lmer(leistung ~ motivation + (1 | klasse_id), data = daten, REML = FALSE)
summary(m1)

# Level-1 Pseudo-R² (Snijders & Bosker)
var_m0 <- as.numeric(VarCorr(m0)$klasse_id[1]) + sigma(m0)^2
var_m1 <- as.numeric(VarCorr(m1)$klasse_id[1]) + sigma(m1)^2
r2_l1 <- 1 - var_m1 / var_m0
cat("Level-1 Pseudo-R² =", round(r2_l1, 3), "\\n")

# LR-Test: IOM vs. RIM
anova(m0, m1)`,

  RCM: `library(lme4)
library(lmerTest)

daten <- read.csv("schulleistung.csv")

m0 <- lmer(leistung ~ 1 + (1 | klasse_id), data = daten, REML = FALSE)
m1 <- lmer(leistung ~ motivation + (1 | klasse_id), data = daten, REML = FALSE)

# Modell 2: Random-Coefficients-Modell (zufällige Slopes für Motivation)
m2 <- lmer(leistung ~ motivation + (motivation | klasse_id), data = daten, REML = FALSE)
summary(m2)

# LR-Test: RIM vs. RCM
anova(m1, m2)

# Varianzkomponenten
VarCorr(m2)`,

  IAOM_Kontext: `library(lme4)
library(lmerTest)

daten <- read.csv("schulleistung.csv")

# Gruppenmittelwert von Motivation als Level-2-Prädiktor
daten$motivation_gm <- ave(daten$motivation, daten$klasse_id, FUN = mean)

# Modell 3: Kontexteffektmodell (IAOM)
m3 <- lmer(leistung ~ motivation + motivation_gm + (1 | klasse_id),
           data = daten, REML = FALSE)
summary(m3)

# Kontexteffekt = γ01 (Effekt des Klassenmittelwerts)
# Within-group-Effekt = γ10 (individueller Motivationseffekt)
# Kontexteffekt netto = γ01 - γ10`,

  IAOM_Allgemein: `library(lme4)
library(lmerTest)

daten <- read.csv("schulleistung.csv")

m0 <- lmer(leistung ~ 1 + (1 | klasse_id), data = daten, REML = FALSE)

# Modell 4: IAOM allgemein mit Level-2-Prädiktor (Schultyp)
m4 <- lmer(leistung ~ motivation + schultyp + (1 | klasse_id),
           data = daten, REML = FALSE)
summary(m4)

# Level-2 Pseudo-R²
tau00_m0 <- as.numeric(VarCorr(m0)$klasse_id[1])
tau00_m4 <- as.numeric(VarCorr(m4)$klasse_id[1])
r2_l2 <- 1 - tau00_m4 / tau00_m0
cat("Level-2 Pseudo-R² =", round(r2_l2, 3), "\\n")`,

  SAOM: `library(lme4)
library(lmerTest)

daten <- read.csv("schulleistung.csv")

# Modell 5: Slope-as-Outcome-Modell mit Cross-Level-Interaktion
m5 <- lmer(leistung ~ motivation * lehrererfahrung + schultyp +
             (motivation | klasse_id),
           data = daten, REML = FALSE)
summary(m5)

# Interaktionsterm: motivation:lehrererfahrung = γ11
# Interpretation: Lehrererfahrung moderiert den Motivationseffekt

# Simple Slopes für verschiedene Lehrererfahrungswerte:
# β_motivation(lehrererfahrung = x) = γ10 + γ11 * x`,

  RM_IOM: `library(lme4)
library(lmerTest)

daten_rm <- read.csv("lernverlauf.csv")

# RM Modell 0: Intercept-Only
rm0 <- lmer(leistung ~ 1 + (1 | person_id), data = daten_rm, REML = FALSE)
summary(rm0)

# ICC = Anteil der Varianz zwischen Personen
icc_rm <- as.numeric(VarCorr(rm0)$person_id[1]) /
          (as.numeric(VarCorr(rm0)$person_id[1]) + sigma(rm0)^2)
cat("ICC (RM) =", round(icc_rm, 3), "\\n")`,

  RM_Trend_RI: `library(lme4)
library(lmerTest)

daten_rm <- read.csv("lernverlauf.csv")

rm0 <- lmer(leistung ~ 1 + (1 | person_id), data = daten_rm, REML = FALSE)

# RM Trendmodell 1: Linearer Trend, Random Intercept
rm1 <- lmer(leistung ~ zeitpunkt + (1 | person_id), data = daten_rm, REML = FALSE)
summary(rm1)

# Pseudo-R² für Zeitpunkt (L1)
var_rm0 <- as.numeric(VarCorr(rm0)$person_id[1]) + sigma(rm0)^2
var_rm1 <- as.numeric(VarCorr(rm1)$person_id[1]) + sigma(rm1)^2
r2_l1 <- 1 - var_rm1 / var_rm0
cat("Level-1 Pseudo-R² =", round(r2_l1, 3), "\\n")`,

  RM_Trend_RC: `library(lme4)
library(lmerTest)

daten_rm <- read.csv("lernverlauf.csv")

rm1 <- lmer(leistung ~ zeitpunkt + (1 | person_id), data = daten_rm, REML = FALSE)

# RM Trendmodell 2: Random Coefficients (zufällige Slopes für Zeit)
rm2 <- lmer(leistung ~ zeitpunkt + (zeitpunkt | person_id), data = daten_rm, REML = FALSE)
summary(rm2)

# LR-Test: RI vs. RC Trendmodell
anova(rm1, rm2)

# τ11 = Varianz der individuellen Lernkurven
VarCorr(rm2)`,

  RM_Trend_SAOM: `library(lme4)
library(lmerTest)

daten_rm <- read.csv("lernverlauf.csv")

# RM SAOM Trendmodell: Gruppe moderiert den linearen Trend
rm3 <- lmer(leistung ~ zeitpunkt * gruppe + (zeitpunkt | person_id),
            data = daten_rm, REML = FALSE)
summary(rm3)

# γ11 (zeitpunkt:gruppe) = Unterschied im Trend zwischen Gruppen
# Interpretation: Treatment-Gruppe zeigt stärkeren/schwächeren Lernzuwachs`,

  RM_Kontrast_RI: `library(lme4)
library(lmerTest)

daten_rm <- read.csv("lernverlauf.csv")

# Dummy-codierte Kontraste (Referenz: Zeitpunkt 0)
# k1 = Zeitpunkt 1 vs. 0
# k2 = Zeitpunkt 2 vs. 0
# k3 = Zeitpunkt 3 vs. 0

rm4 <- lmer(leistung ~ k1 + k2 + k3 + (1 | person_id),
            data = daten_rm, REML = FALSE)
summary(rm4)

# Kein linearer Verlauf angenommen - jeder Übergang separat geschätzt`,

  RM_Kontrast_RC: `library(lme4)
library(lmerTest)

daten_rm <- read.csv("lernverlauf.csv")

# Kontrastmodell mit zufälligen Slopes für jeden Kontrast
rm5 <- lmer(leistung ~ k1 + k2 + k3 + (k1 + k2 + k3 | person_id),
            data = daten_rm, REML = FALSE)
summary(rm5)

# τ11, τ22, τ33 = Varianz der individuellen Kontrast-Slopes
# Hohe Varianz = Personen unterscheiden sich stark in ihren Zeitpunkt-Reaktionen`,

  RM_Kontrast_SAOM: `library(lme4)
library(lmerTest)

daten_rm <- read.csv("lernverlauf.csv")

# SAOM Kontrastmodell: Gruppe interagiert mit Kontrasten
rm6 <- lmer(leistung ~ (k1 + k2 + k3) * gruppe + (k1 + k2 + k3 | person_id),
            data = daten_rm, REML = FALSE)
summary(rm6)

# Interaktionen (k1:gruppe, k2:gruppe, k3:gruppe):
# Zeigen, ob Treatment-Effekt zu verschiedenen Zeitpunkten unterschiedlich ist`,
};

export const modelDescriptions: Record<ModelType, string> = {
  IOM: 'Intercept-Only-Modell (Nullmodell): Schätzt nur den Gesamtmittelwert γ00 und partitioniert die Gesamtvarianz in Between-Group (τ00) und Within-Group (σ²) Komponenten. Grundlage für ICC-Berechnung.',
  RIM: 'Random-Intercept-Modell: Fügt Level-1-Prädiktoren hinzu, lässt aber nur Intercepts zwischen Gruppen variieren. Slopes werden als fix über alle Gruppen angenommen.',
  RCM: 'Random-Coefficients-Modell: Erlaubt sowohl Intercepts als auch Slopes zwischen Gruppen zu variieren. Testet Heterogenität des Slopes (τ11 > 0).',
  IAOM_Kontext: 'IAOM Kontexteffektmodell: Trennt Within-Group- und Between-Group-Effekte durch Aufnahme des Gruppenm ittelwerts als L2-Prädiktor. Schätzt "echten" Kontexteffekt.',
  IAOM_Allgemein: 'IAOM allgemein: Fügt Level-2-Prädiktoren (z.B. Schultyp) hinzu, um Gruppenunterschiede in den Intercepts zu erklären.',
  SAOM: 'Slope-as-Outcome-Modell: Modelliert Cross-Level-Interaktion zwischen L1-Prädiktor und L2-Moderator. Der L2-Prädiktor erklärt Varianz in den Slopes (τ11).',
  RM_IOM: 'RM Intercept-Only-Modell: Nullmodell für Messwiederholungsdaten. ICC gibt Anteil der stabilen Personvarianz über die Zeit an.',
  RM_Trend_RI: 'RM Trendmodell mit Random Intercept: Zeit als linearer Prädiktor, aber konstante Steigung für alle Personen. γ10 = durchschnittliche Veränderung pro Zeiteinheit.',
  RM_Trend_RC: 'RM Trendmodell mit Random Coefficients: Erlaubt individuelle Unterschiede in der Lernkurve (τ11 = Varianz der Slopes). Komplexestes Trendmodell.',
  RM_Trend_SAOM: 'RM SAOM Trendmodell: L2-Variable (Gruppe) moderiert den linearen Trend. γ11 = Unterschied im Lernzuwachs zwischen Gruppen.',
  RM_Kontrast_RI: 'RM Kontrastmodell mit Random Intercept: Zeit durch Dummy-Variablen codiert (k1, k2, k3). Keine Linearitätsannahme. Jeder Übergang separat geschätzt.',
  RM_Kontrast_RC: 'RM Kontrastmodell mit Random Coefficients: Zufällige Slopes für jeden Kontrast. Erlaubt interindividuell verschiedene Zeitpunkt-spezifische Reaktionen.',
  RM_Kontrast_SAOM: 'RM SAOM Kontrastmodell: Gruppe interagiert mit Kontrasten. Schätzt gruppenspezifische Unterschiede für jeden Messzeitpunkt-Übergang.',
};

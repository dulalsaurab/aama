import weeksEn from '../content/weeks.json';
import weeksNe from '../content/weeks_ne.json';
import insightsEn from '../content/insights.json';
import insightsNe from '../content/insights_ne.json';
import researchEn from '../content/research.json';
import researchNe from '../content/research_ne.json';
import foodEn from '../content/food.json';
import foodNe from '../content/food_ne.json';
import yogaEn from '../content/yoga.json';
import yogaNe from '../content/yoga_ne.json';
import { Language } from './i18n';

export interface WeekData {
  week: number;
  sizeComparison: string;
  weightGrams: string;
  lengthCm: string;
  developmentBullets: string[];
  weeklySummary: string;
  maternalChanges: string;
}

export interface DailyInsight {
  day: number;
  bodySignal: string;
  mindAnchor: string;
  tinyAction: string;
}

export interface FoodItem {
  name: string;
  emoji?: string;
  nutrients?: string[];
  benefit: string;
  recipe: string;
}

export interface YogaPose {
  name: string;
  englishName: string;
  emoji?: string;
  visual?: string;
  duration?: string;
  benefit: string;
  safety: string;
}

export interface ResearchStudy {
  id: number;
  nutrient: string;
  icon: string;
  category: string;
  trimester: number[];
  finding: string;
  foodTip: string;
  citation: string;
  journal: string;
  year: number;
}

function findClosest(data: WeekData[], week: number): WeekData {
  const exact = data.find((w) => w.week === week);
  if (exact) return exact;

  const sorted = data.sort((a, b) => a.week - b.week);
  let closest = sorted[0];
  for (const w of sorted) {
    if (w.week <= week) closest = w;
    else break;
  }
  return closest;
}

export function getWeekData(week: number, lang: Language = 'en'): WeekData {
  const data = lang === 'ne' ? (weeksNe as WeekData[]) : (weeksEn as WeekData[]);
  return findClosest(data, week);
}

export function getDailyInsight(week: number, day: number, lang: Language = 'en'): DailyInsight {
  const data = (lang === 'ne' ? insightsNe : insightsEn) as Record<string, DailyInsight[]>;

  const exactWeek = data[week.toString()];
  if (exactWeek) {
    const insight = exactWeek.find((d) => d.day === day);
    if (insight) return insight;
    return exactWeek[0];
  }

  const availableWeeks = Object.keys(data).map(Number).sort((a, b) => a - b);
  let closestWeek = availableWeeks[0];
  for (const w of availableWeeks) {
    if (w <= week) closestWeek = w;
    else break;
  }

  const weekInsights = data[closestWeek.toString()];
  const insight = weekInsights.find((d) => d.day === day);
  return insight || weekInsights[0];
}

export function getResearchStudies(week: number, lang: Language = 'en'): ResearchStudy[] {
  const studies = researchEn as ResearchStudy[];
  const neTranslations = researchNe as Array<{ id: number; finding: string; foodTip: string }>;
  const trimester = week <= 13 ? 1 : week <= 27 ? 2 : 3;
  const relevant = studies.filter((s) => s.trimester.includes(trimester));
  const pool = relevant.length > 0 ? relevant : studies;

  if (lang === 'ne') {
    return pool.map((study) => {
      const ne = neTranslations.find((t) => t.id === study.id);
      return ne ? { ...study, finding: ne.finding, foodTip: ne.foodTip } : study;
    });
  }
  return pool;
}

export function getDailyResearch(week: number, day: number, lang: Language = 'en'): ResearchStudy {
  const studies = researchEn as ResearchStudy[];
  const neTranslations = researchNe as Array<{ id: number; finding: string; foodTip: string }>;

  const trimester = week <= 13 ? 1 : week <= 27 ? 2 : 3;
  const relevant = studies.filter((s) => s.trimester.includes(trimester));
  const pool = relevant.length > 0 ? relevant : studies;

  const index = ((week - 1) * 7 + (day - 1)) % pool.length;
  const study = pool[index];

  if (lang === 'ne') {
    const ne = neTranslations.find((t) => t.id === study.id);
    if (ne) {
      return { ...study, finding: ne.finding, foodTip: ne.foodTip };
    }
  }

  return study;
}

export function getFoodForTrimester(week: number, lang: Language = 'en'): FoodItem[] {
  const trimester = week <= 13 ? 1 : week <= 27 ? 2 : 3;
  const key = trimester.toString();
  const en = (foodEn as Record<string, FoodItem[]>)[key] || [];
  if (lang === 'ne') {
    const ne = (foodNe as Record<string, Array<{ name: string; benefit: string; recipe: string }>>)[key] || [];
    return en.map((item, i) => {
      const neItem = ne[i];
      return neItem ? { ...item, name: neItem.name, benefit: neItem.benefit, recipe: neItem.recipe } : item;
    });
  }
  return en;
}

export function getYogaForTrimester(week: number, lang: Language = 'en'): YogaPose[] {
  const trimester = week <= 13 ? 1 : week <= 27 ? 2 : 3;
  const key = trimester.toString();
  const en = (yogaEn as Record<string, Omit<YogaPose, 'englishName'>[]>)[key] || [];
  if (lang === 'ne') {
    const ne = (yogaNe as Record<string, Array<{ name: string; benefit: string; safety: string }>>)[key] || [];
    return en.map((item, i) => {
      const neItem = ne[i];
      return neItem
        ? { ...item, englishName: item.name, name: neItem.name, benefit: neItem.benefit, safety: neItem.safety }
        : { ...item, englishName: item.name };
    });
  }
  return en.map((item) => ({ ...item, englishName: item.name }));
}

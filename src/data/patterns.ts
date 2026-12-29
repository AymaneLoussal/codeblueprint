import type { Category, Pattern } from "@/types/pattern";

export const categories: Record<
  Category,
  { title: string; description: string }
> = {
  creational: {
    title: "Creational",
    description:
      "Ces patterns organisent la création des objets, pour que le code ne dépende pas de la façon exacte dont ils sont construits.",
  },
  structural: {
    title: "Structural",
    description:
      "Ces patterns assemblent des objets et des classes en structures plus grandes, qui restent faciles à modifier.",
  },
  behavioral: {
    title: "Behavioral",
    description:
      "Ces patterns répartissent les responsabilités entre les objets et décrivent leur façon de communiquer.",
  },
};

export const categorySlugs = Object.keys(categories) as Category[];

export const patterns: Pattern[] = [
  {
    slug: "singleton",
    title: "Singleton",
    category: "creational",
    summary: "Une seule instance partagée dans toute l'application.",
    problem:
      "Plusieurs parties du code ont besoin de la même configuration. Si chacune crée son propre objet, les valeurs peuvent devenir différentes d'un endroit à l'autre.",
    principle:
      "La classe rend son constructeur privé. Une méthode statique crée l'instance au premier appel, puis renvoie toujours la même.",
    codeExample: `class AppConfig {
  private static instance: AppConfig | null = null;

  private constructor(public readonly language: string) {}

  static getInstance(): AppConfig {
    if (!AppConfig.instance) {
      AppConfig.instance = new AppConfig("fr");
    }
    return AppConfig.instance;
  }
}

const first = AppConfig.getInstance();
const second = AppConfig.getInstance();

console.log(first === second); // true`,
    advantages: [
      "Un seul point d'accès à l'instance",
      "L'objet est créé seulement quand on en a besoin",
    ],
    limits: [
      "L'état global rend les tests plus difficiles",
      "Les dépendances sont cachées dans le code",
    ],
    useCases: ["Configuration de l'application", "Système de logs"],
  },
];

export function isCategory(value: string): value is Category {
  return Object.hasOwn(categories, value);
}

export function getPatternsByCategory(category: Category) {
  return patterns.filter((pattern) => pattern.category === category);
}

export function getPattern(category: string, slug: string) {
  return patterns.find(
    (pattern) => pattern.category === category && pattern.slug === slug,
  );
}

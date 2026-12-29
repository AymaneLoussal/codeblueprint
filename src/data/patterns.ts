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
  {
    slug: "factory-method",
    title: "Factory Method",
    category: "creational",
    summary: "Laisser les sous-classes choisir l'objet à créer.",
    problem:
      "Une application exporte des notes en CSV, puis on lui demande aussi du JSON. Si le code d'export crée lui-même chaque format, il faut le modifier à chaque nouveau besoin.",
    principle:
      "Une classe de base contient les étapes communes et appelle une méthode de création. Chaque sous-classe redéfinit cette méthode pour fournir le bon objet.",
    codeExample: `interface Formatter {
  format(names: string[]): string;
}

class CsvFormatter implements Formatter {
  format(names: string[]) {
    return names.join(";");
  }
}

class JsonFormatter implements Formatter {
  format(names: string[]) {
    return JSON.stringify(names);
  }
}

abstract class StudentExport {
  protected abstract createFormatter(): Formatter;

  run(names: string[]): string {
    const sorted = [...names].sort();
    return this.createFormatter().format(sorted);
  }
}

class CsvExport extends StudentExport {
  protected createFormatter() {
    return new CsvFormatter();
  }
}

class JsonExport extends StudentExport {
  protected createFormatter() {
    return new JsonFormatter();
  }
}

console.log(new CsvExport().run(["Sara", "Ali"])); // Ali;Sara
console.log(new JsonExport().run(["Sara", "Ali"])); // ["Ali","Sara"]`,
    advantages: [
      "On ajoute un format sans modifier l'export existant",
      "Les étapes communes restent au même endroit",
    ],
    limits: [
      "Chaque variante demande une nouvelle sous-classe",
      "Trop lourd quand il n'existe qu'un seul type d'objet",
    ],
    useCases: [
      "Export de fichiers",
      "Création de composants selon la plateforme",
    ],
  },
  {
    slug: "adapter",
    title: "Adapter",
    category: "structural",
    summary: "Faire collaborer deux interfaces incompatibles.",
    problem:
      "L'application affiche les températures en Celsius, mais le capteur installé fournit seulement des Fahrenheit. On ne peut pas modifier le code du capteur.",
    principle:
      "Un objet intermédiaire respecte l'interface attendue par l'application. Il appelle l'ancien objet et convertit le résultat.",
    codeExample: `interface Thermometer {
  getCelsius(): number;
}

// Classe externe que l'on ne peut pas modifier
class OldSensor {
  readFahrenheit(): number {
    return 77;
  }
}

class SensorAdapter implements Thermometer {
  constructor(private readonly sensor: OldSensor) {}

  getCelsius(): number {
    return ((this.sensor.readFahrenheit() - 32) * 5) / 9;
  }
}

function showTemperature(thermometer: Thermometer) {
  console.log(thermometer.getCelsius() + " °C");
}

showTemperature(new SensorAdapter(new OldSensor())); // 25 °C`,
    advantages: [
      "On réutilise du code existant sans le changer",
      "La conversion est isolée dans une seule classe",
    ],
    limits: [
      "Une classe de plus à maintenir",
      "Si l'on contrôle les deux côtés, changer l'interface est souvent plus simple",
    ],
    useCases: ["Bibliothèque externe", "Ancienne API à conserver"],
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

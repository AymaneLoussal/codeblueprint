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
  {
    slug: "decorator",
    title: "Decorator",
    category: "structural",
    summary: "Ajouter un comportement à un objet sans modifier sa classe.",
    problem:
      "Un service charge des cours. On veut parfois garder les résultats en mémoire, parfois écrire un log, parfois faire les deux. Une sous-classe par combinaison devient vite ingérable.",
    principle:
      "Le décorateur a la même interface que l'objet qu'il enveloppe. Il lui transmet l'appel et ajoute son propre travail avant ou après.",
    codeExample: `interface CourseService {
  getTitle(id: number): string;
}

class BasicCourseService implements CourseService {
  getTitle(id: number) {
    return "Cours " + id;
  }
}

class LogDecorator implements CourseService {
  constructor(private readonly service: CourseService) {}

  getTitle(id: number) {
    console.log("Lecture du cours", id);
    return this.service.getTitle(id);
  }
}

class CacheDecorator implements CourseService {
  private readonly cache = new Map<number, string>();

  constructor(private readonly service: CourseService) {}

  getTitle(id: number) {
    const saved = this.cache.get(id);
    if (saved !== undefined) return saved;

    const title = this.service.getTitle(id);
    this.cache.set(id, title);
    return title;
  }
}

const service = new CacheDecorator(
  new LogDecorator(new BasicCourseService()),
);

service.getTitle(1); // affiche le log
service.getTitle(1); // vient du cache, sans log`,
    advantages: [
      "Les comportements se combinent librement",
      "Chaque classe garde une seule responsabilité",
    ],
    limits: [
      "L'ordre des décorateurs peut changer le résultat",
      "Une longue chaîne est difficile à déboguer",
    ],
    useCases: ["Cache", "Logs", "Contrôle d'accès"],
  },
  {
    slug: "observer",
    title: "Observer",
    category: "behavioral",
    summary: "Prévenir automatiquement plusieurs objets d'un changement.",
    problem:
      "Quand une équipe marque, le tableau d'affichage et l'application mobile doivent se mettre à jour. Le match ne devrait pas connaître tous les écrans qui suivent le score.",
    principle:
      "Les objets intéressés s'abonnent au sujet. À chaque changement, le sujet appelle tous ses abonnés, sans savoir ce qu'ils font de l'information.",
    codeExample: `type ScoreListener = (home: number, away: number) => void;

class FootballMatch {
  private home = 0;
  private away = 0;
  private readonly listeners = new Set<ScoreListener>();

  subscribe(listener: ScoreListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  homeGoal() {
    this.home += 1;
    this.listeners.forEach((listener) => listener(this.home, this.away));
  }
}

const match = new FootballMatch();

match.subscribe((home, away) => console.log("Tableau", home, "-", away));
const stopMobile = match.subscribe(() => console.log("But !"));

match.homeGoal(); // Tableau 1 - 0, puis But !
stopMobile();
match.homeGoal(); // Tableau 2 - 0`,
    advantages: [
      "Le sujet ne dépend pas de ses abonnés",
      "On peut s'abonner ou se désabonner pendant l'exécution",
    ],
    limits: [
      "Un abonnement oublié peut créer une fuite de mémoire",
      "L'enchaînement des mises à jour est parfois difficile à suivre",
    ],
    useCases: ["Événements d'interface", "Notifications en temps réel"],
  },
  {
    slug: "strategy",
    title: "Strategy",
    category: "behavioral",
    summary: "Changer d'algorithme sans changer le code qui l'utilise.",
    problem:
      "Une boutique calcule les frais de livraison selon le mode choisi. Une longue suite de conditions grandit à chaque nouveau mode et devient difficile à tester.",
    principle:
      "Chaque calcul est placé dans une stratégie séparée, avec la même signature. La commande reçoit une stratégie et l'utilise sans connaître ses détails.",
    codeExample: `type ShippingStrategy = (weightKg: number) => number;

const standard: ShippingStrategy = (weightKg) => 20 + weightKg * 2;
const express: ShippingStrategy = (weightKg) => 45 + weightKg * 4;
const pickup: ShippingStrategy = () => 0;

class Order {
  constructor(
    private readonly weightKg: number,
    private shipping: ShippingStrategy,
  ) {}

  setShipping(shipping: ShippingStrategy) {
    this.shipping = shipping;
  }

  getShippingPrice(): number {
    return this.shipping(this.weightKg);
  }
}

const order = new Order(5, standard);
console.log(order.getShippingPrice()); // 30

order.setShipping(express);
console.log(order.getShippingPrice()); // 65

order.setShipping(pickup);
console.log(order.getShippingPrice()); // 0`,
    advantages: [
      "Chaque algorithme se teste séparément",
      "On peut changer de comportement pendant l'exécution",
    ],
    limits: [
      "Le code appelant doit choisir la bonne stratégie",
      "Inutile pour une seule condition simple",
    ],
    useCases: ["Calcul de prix", "Tri", "Validation"],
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

export function getPatternPath({ category, slug }: Pattern) {
  return `/patterns/${category}/${slug}`;
}

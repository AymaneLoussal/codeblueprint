export type Category = "creational" | "structural" | "behavioral";

export interface Pattern {
    slug: string;
    title: string;
    category: Category;
    summary: string;
    problem: string;
    principle: string;
    codeExample: string;
    advantages: string[];
    limits: string[];
    useCases: string[];
}
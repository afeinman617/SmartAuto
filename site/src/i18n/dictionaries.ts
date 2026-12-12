import type { Locale } from "./config";
import { en, type Dictionary } from "./en";
import { es } from "./es";

// Server-side lookup; client components receive the strings they need as props.
const dictionaries: Record<Locale, Dictionary> = { en, es };

export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];
export type { Dictionary };

import type { ArticleKey } from "./types";
import { articlesDe } from "./articles.de";
import { articlesEn } from "./articles.en";

export const articles = { de: articlesDe, en: articlesEn };
export const articleKeys = Object.keys(articlesDe) as ArticleKey[];
/** Redaktioneller Stand, bei inhaltlichen Änderungen anpassen. */
export const ARTICLE_DATE = "2027-01-01";

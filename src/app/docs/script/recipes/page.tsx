import type { Metadata } from "next";
import Link from "next/link";
import { recipeHref } from "@/components/docs/docs-nav";
import { Topics } from "@/components/docs/page-bits";
import { recipes } from "@/content/script/recipes";

export const metadata: Metadata = {
  title: "Recipes",
  description: "Complete audit tests written in VeraScript: duplicate payments, missing cheques, Benford, aging, sampling and more.",
};

export default function RecipesIndexPage() {
  return (
    <>
      <h1>Recipes</h1>
      <p className="lede">
        Complete audit tests, built one step at a time, with what each step found in the{" "}
        <Link href="/docs/script#sample-project">sample project</Link>. Copy one into your own analysis and change the
        table and column names to your data&apos;s.
      </p>
      <Topics prose items={recipes.map((recipe) => ({ href: recipeHref(recipe.slug), name: recipe.title, summary: recipe.summary }))} />
    </>
  );
}

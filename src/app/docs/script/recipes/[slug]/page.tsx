import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Example } from "@/components/docs/example";
import { Rich, RichParagraphs } from "@/components/docs/rich";
import { SeeAlso } from "@/components/docs/see-also";
import { VeraCode } from "@/components/docs/vera-code";
import { recipeExample, recipeExampleId, recipes } from "@/content/script/recipes";

export const dynamicParams = false;

export function generateStaticParams() {
  return recipes.map((recipe) => ({ slug: recipe.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const recipe = recipes.find((entry) => entry.slug === slug);
  return recipe ? { title: recipe.title, description: recipe.summary } : {};
}

export default async function RecipePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const recipe = recipes.find((entry) => entry.slug === slug);
  if (!recipe) notFound();
  const whole = recipe.steps.flatMap((step) => (step.code ? [step.code] : [])).join("\n\n");

  return (
    <>
      <h1>{recipe.title}</h1>
      <p className="lede">{recipe.summary}</p>
      <p>
        <strong>The question:</strong> {recipe.question}
      </p>
      <p className="text-[14px]">
        Runs on the <Link href="/docs/script#sample-project">sample project</Link>; its tables are loaded before the
        first step.
      </p>

      {recipe.steps.map((step, at) => {
        const def = recipeExample(recipe, at);
        return (
          <section key={at}>
            <h2 id={`step-${at + 1}`}>Step {at + 1}</h2>
            <RichParagraphs paragraphs={step.text} />
            {def && step.code ? <Example id={recipeExampleId(recipe.slug, at)} def={def} shown={step.code} /> : null}
          </section>
        );
      })}

      <h2 id="whole-script">The whole script</h2>
      <p>Every step together, ready to copy after your own load lines.</p>
      <VeraCode code={whole} />

      <h2 id="next">What to do with the results</h2>
      <ul>
        {recipe.next.map((line, at) => (
          <li key={at}>
            <Rich text={line} />
          </li>
        ))}
      </ul>

      <SeeAlso targets={recipe.uses} />
    </>
  );
}

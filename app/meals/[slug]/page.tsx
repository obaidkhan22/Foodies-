import { getMeal } from "@/lib/meals";
import Image from "next/image";
import classes from "./page.module.css";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meal = await getMeal(slug);

  return {
    title: meal?.title,
    description: meal?.summary,
  };
}
interface Props {
  params: Promise<{ slug: string }>;
}
const MealDetails = async ({ params }: Props) => {
  const { slug } = await params;
  const meal = await getMeal(slug);
  if (!meal) notFound();
  if (meal)
    return (
      <>
        <header className={classes.header}>
          <div className={classes.image}>
            <Image fill src={meal?.image || ""} alt={meal?.title || ""} />
          </div>
          <div className={classes.headerText}>
            <h1 className={classes.headerText}>{meal?.title}</h1>
            <p className={classes.creator}>
              By <a href={`mailto:${meal?.creator_email}`}>{meal?.creator}</a>
            </p>
            <p className={classes.summary}>{meal?.summary}</p>
          </div>
        </header>
        <main>
          <p className={classes.instructions}>
            {" "}
            1. Prepare the dough: Knead pizza dough and let it rise until
            doubled in size. <br /> 2. Shape and add toppings: Roll out the
            dough, spread tomato sauce, and add your favorite toppings and
            cheese. <br />
            3. Bake the pizza: Bake in a preheated oven at 220°C for about 15-20
            minutes. <br /> 4. Serve: Slice hot and enjoy with a sprinkle of
            basil leaves.
          </p>
        </main>
      </>
    );
};

export default MealDetails;

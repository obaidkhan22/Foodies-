import Image from "next/image";
import classes from "./page.module.css";
import { getMeal } from "@/lib/meals";
interface Props {
  params: Promise<{ slug: string }>;
}
const MealDetailsPage = async ({ params }: Props) => {
  const { slug } = await params;
  const Meal = await getMeal(slug);
  return (
    <>
      <header className={classes.header}>
        <div className={classes.image}>
          <Image fill />
        </div>
        <div className={classes.headerText}>
          <h1>{Meal?.title}</h1>
          <p className={classes.creator}>
            By <a href={`mailto:${"email"}`}>{Meal?.creator}</a>
          </p>
          <p className={classes.summay}>{Meal?.summary}</p>
        </div>
      </header>
      <main>
        <p
          className={classes.instruction}
          dangerouslySetInnerHTML={{
            __html: "...",
          }}
        ></p>
      </main>
    </>
  );
};

export default MealDetailsPage;

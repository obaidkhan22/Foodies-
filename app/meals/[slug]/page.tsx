import { getMeal } from "@/lib/meals";
import Image from "next/image";
import classes from "./page.module.css";
interface Props {
  params: Promise<{ slug: string }>;
}
const MealDetails = async ({ params }: Props) => {
  const { slug } = await params;
  const meal = getMeal(slug);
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
        <p
          className={classes.instruction}
          dangerouslySetInnerHTML={{ __html: "..." }}
        ></p>
      </main>
    </>
  );
};

export default MealDetails;

import MealItem from "./MealItem";
import classes from "./mealsGrid.module.css";
interface Props {
  meals: {
    id: number;
    title: string;
    slug: string;
    image: string;
    summary: string;
    creator: string;
  }[];
}
const MealsGrid = ({ meals }: Props) => {
  return (
    <ul className={classes.meals}>
      {meals.map((meal) => (
        <li key={meal.id}>
          <MealItem {...meal} />
        </li>
      ))}
    </ul>
  );
};

export default MealsGrid;

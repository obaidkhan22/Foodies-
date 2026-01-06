import { Meal } from "@/types";
import sql from "better-sqlite3";
const db = sql("meals.db");

export const getMeals = async () => {
  await new Promise((resolve) => setTimeout(resolve, 5000));
  return db.prepare<[], Meal>("SELECT * FROM meals").all();
};

export const getMeal = async (slug: string) => {
  await new Promise((resolve) => setTimeout(resolve, 5000));
  return db
    .prepare<[string], Meal>(`SELECT * FROM meals WHERE slug=?`)
    .get(slug);
};

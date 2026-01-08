import { Meal, MealData } from "@/types";
import sql from "better-sqlite3";
import slugify from "slugify";
import fs from "node:fs";
import xss from "xss";
const db = sql("meals.db");

export const getMeals = async () => {
  await new Promise((resolve) => setTimeout(resolve, 5000));
  return db.prepare<[], Meal>("SELECT * FROM meals").all();
};

export const getMeal = async (slug: string) => {
  return db
    .prepare<[string], Meal>("SELECT * FROM meals WHERE slug=?")
    .get(slug);
};

export const saveMeal = async (mealData: MealData) => {
  mealData.slug = slugify(mealData.title.toString(), { lower: true });
  const extension = mealData.image.name.split(".").pop();
  const filename = `${mealData.slug}.${extension}`;
  const stream = fs.createWriteStream(`public/images/${filename}`);
  const imageBuffer = await mealData.image.arrayBuffer();
  stream.write(Buffer.from(imageBuffer), (err) => {
    if (err) {
      throw new Error("Saving image failed.");
    }
  });
  const imageURL = `/images/${filename}`;
  const dbData = {
    title: mealData.title,
    summary: mealData.summary,
    instructions: xss(mealData.instructions.toString()),
    creator: mealData.name,

    creator_email: mealData.email,
    image: imageURL,
    slug: mealData.slug,
  };

  db.prepare(
    `
    INSERT INTO meals
    (title, summary, instructions,creator, creator_email,image,slug)
    VALUES(
    @title,
    @summary,
    @instructions,
    @creator,
    @creator_email,
    @image,
    @slug)
    `
  ).run(dbData);
};

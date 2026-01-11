import { redirect } from "next/navigation";
import { saveMeal } from "./meals";
import { revalidatePath } from "next/cache";

export const shareMeal = async (formData: FormData) => {
  "use server";

  const mealData = {
    name: formData.get("name")!,
    email: formData.get("email")!,
    title: formData.get("title")!,
    summary: formData.get("summary")!,
    instructions: formData.get("instructions")!,
    image: formData.get("image")! as File,
  };

  await saveMeal(mealData);
  revalidatePath("/meals");
  redirect("/meals");
};

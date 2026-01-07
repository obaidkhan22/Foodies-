export const shareMeal = async (formData: FormData) => {
  "use server";
  const mealData = {
    title: formData.get("title"),
  };
  console.log(mealData);
};

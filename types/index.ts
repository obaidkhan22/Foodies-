export interface Meal {
  id: number;
  slug: string;
  title: string;
  image: string;
  summary: string;
  instruction: string;
  creator: string;
  creator_email: string;
}

export interface MealData {
  name: FormDataEntryValue;
  email: FormDataEntryValue;
  title: FormDataEntryValue;
  summary: FormDataEntryValue;
  instructions: FormDataEntryValue;
  image: File;
  slug?: string;
}

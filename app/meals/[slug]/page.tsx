interface Props {
  params: Promise<{ slug: string }>;
}
const MealDetails = async ({ params }: Props) => {
  const { slug } = await params;
  return <div>MealDetails {slug} </div>;
};

export default MealDetails;

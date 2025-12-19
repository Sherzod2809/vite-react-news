import NewCard from "../../../components/NewCard";
import { useGetnews } from "./hooks/useGetnews";
import { Spinner } from "../../../components/ui/spinner";
import { useGetCategories } from "./hooks/useGetCategories";
import { Button } from "../../../components/ui/button";

const MainPage = () => {
  const { data: news, isLoading } = useGetnews();
  const { data: categories, isLoading: categoriesLoading } = useGetCategories();

  if (isLoading || categoriesLoading)
    return (
      <div className="flex justify-center items-center h-screen">
        <Spinner />
      </div>
    );

  return (
    <>
      <header>
        {categories.map((category) => {
          return <Button key={category.id} variant="outline"></Button>;
        })}
      </header>

      <main className="grid grid-cols-3 gap-4">
        {news?.map((newsItem) => (
          <NewCard key={newsItem.id} data={newsItem} />
        ))}
      </main>
    </>
  );
};

export default MainPage;

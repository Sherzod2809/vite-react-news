import NewCard from "../../../components/NewCard";
import { useGetnews } from "./hooks/useGetnews";
import { Spinner } from "../../../components/ui/spinner";
import { useGetCategories } from "./hooks/useGetCategories";
import { Button } from "../../../components/ui/button";
import Carousel from "../../../components/Caruosel/Carousel";
import { use, useState } from "react";
import { cn } from "../../../lib/utils";
import Pagination from "../../../components/Pagination";

const OPTIONS = { loop: true };
const SLIDE_COUNT = 5;
const SLIDES = Array.from(Array(SLIDE_COUNT).keys());

const MainPage = () => {
  const [celectedCategory, setSelectedCategory] = useState(null);
  const [cuurrentPage, setCurrentPage] = useState(1);
  const { data: news, isLoading } = useGetnews({
    page: cuurrentPage,
    limit: 12,
  });
  const { data: categories, isLoading: categoriesLoading } = useGetCategories();

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
  };

  const filteredNews = celectedCategory
    ? news.filter((item) => item.category === celectedCategory.name)
    : news;

  if (isLoading || categoriesLoading)
    return (
      <div className="flex justify-center items-center h-screen">
        <Spinner />
      </div>
    );

  return (
    <>
      <header className="flex justify-between items-center p-4 bordber-b border-gray-300">
        <h1 className="text-2xl font-bold">News</h1>
        <div className="flex gap items-center">
          {categories.map((category) => {
            return (
              <Button
                key={category.id}
                variant="outline"
                className={cn(
                  "cursor-pointer",
                  setSelectedCategory?.id === category.id
                    ? "bg-black text-white"
                    : "bg-white text-black"
                )}
                onClick={() => handleCategoryClick(category)}
                // disabled={setSelectedCategory?.id === category.id}
              >
                {category.name}
              </Button>
            );
          })}
        </div>
      </header>
      <Carousel slides={news?.data?.slice(0, 3)} options={OPTIONS} />
      <main className="grid grid-cols-3 gap-4">
        {news?.data?.map((newsItem) => {
          return <NewCard key={newsItem.id} data={newsItem} />;
        })}
      </main>
      {news?.pagination && news?.pagination.totalPages > 1 && (
        <Pagination
          currentPage={news?.pagination?.page}
          totalPages={news?.pagination?.totalPages}
          hasNextPage={news?.pagination?.hasNextPage}
          hasPreviousPage={news?.pagination?.hasPreviousPage}
          onPageChange={handlePageChange}
        />
      )}
    </>
  );
};

export default MainPage;

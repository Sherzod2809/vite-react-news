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
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [cuurrentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");

  console.log("searchQuery", searchQuery);
  const { data: news, isLoading } = useGetnews({
    page: cuurrentPage,
    limit: 12,
    searchQuery,
    selectedCategory,
  });
  const { data: categories, isLoading: categoriesLoading } = useGetCategories();

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput);
    setCurrentPage(1);
  };

  // const filteredNews = celectedCategory
  //   ? news.filter((item) => item.category === celectedCategory.name)
  //   : news;

  if (isLoading || categoriesLoading)
    return (
      <div className="flex justify-center items-center h-screen">
        <Spinner />
      </div>
    );

  return (
    <>
      <header className="flex justify-between items-center p-4 bordber-b border-gray-300">
        <div className="flex gap items-center">
          <form
            onSubmit={handleSearch}
            className="flex w-full justify-center mb-4"
          >
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search news..."
              className="border borger-gray-300 rounded-md focus:outline-none px-4 py-2"
            />
            <button variant="primary" className="ml-2" type="submit">
              Search
            </button>
          </form>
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
      {news?.pagination?.totalPages > 1 && (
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

import { useQuery } from "@tanstack/react-query";

export const useGetnews = ({ page, limit, searchQuery, selectedCategory }) => {
  const fetchNews = async () => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });
    if (selectedCategory) {
      params.append("category", selectedCategory?.name);
    }
    const endpoint = searchQuery
      ? `https://news-nextjs-fullstack.vercel.app/api/news/search?q=${encodeURIComponent(
          searchQuery
        )}&${params}`
      : `https://news-nextjs-fullstack.vercel.app/api/news?${params}`;

    const response = await fetch(endpoint);
    return await response.json();
  };

  return useQuery({
    queryKey: ["news", page, limit, searchQuery, selectedCategory],
    queryFn: fetchNews,
  });
};

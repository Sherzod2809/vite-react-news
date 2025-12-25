import { useQuery } from "@tanstack/react-query";

export const useGetnews = ({ page, limit }) => {
  const fetchNews = async () => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });
    const response = await fetch(
      `https://news-nextjs-fullstack.vercel.app/api/news?${params}`
    );
    const data = await response.json();
    return data;
  };

  return useQuery({
    queryKey: ["news", page, limit],
    queryFn: fetchNews,
  });
};

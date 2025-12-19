import { useQuery } from "@tanstack/react-query";

export const useGetnews = () => {
  const fetchNews = async () => {
    const response = await fetch("/src/mock/news.json");
    const data = await response.json();
    return data;
  };

  return useQuery({
    queryKey: ["news"],
    queryFn: fetchNews,
  });
};

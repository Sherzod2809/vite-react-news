import { useQuery } from "@tanstack/react-query";

export const useGetNewsById = (id) => {
  const fetchNewsById = async (id) => {
    const response = await fetch(`/src/mock/news.json `);
    const data = await response.json();

    const singleNews =
      data?.length > 0
        ? data.find((newsItem) => newsItem.id === Number(id))
        : null;
    return singleNews;
  };

  const { data, ...rest } = useQuery({
    queryKey: ["single-news", id],
    queryFn: () => fetchNewsById(),
    enabled: !!id,
  });
  return { singleNews: data, ...rest };
};

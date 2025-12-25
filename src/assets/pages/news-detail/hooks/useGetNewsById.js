import { useQuery } from "@tanstack/react-query";

export const useGetNewsById = (id) => {
  const fetchNewsById = async () => {
    const response = await fetch(
      `https://news-nextjs-fullstack.vercel.app/api/news/${id}`
    );
    const data = await response.json();

    return data.data;
  };

  const { data, ...rest } = useQuery({
    queryKey: ["single-news", id],
    queryFn: () => fetchNewsById(),
    enabled: !!id,
  });
  return { singleNews: data, ...rest };
};

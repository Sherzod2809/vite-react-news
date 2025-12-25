import { useQuery } from "@tanstack/react-query";

export const useGetCategories = () => {
  const fetchCategories = async () => {
    const response = await fetch(
      "https://news-nextjs-fullstack.vercel.app/api/categories"
    );
    const data = await response.json();
    return data.data;
  };

  return useQuery({
    queryKey: ["categoies"],
    queryFn: fetchCategories,
  });
};

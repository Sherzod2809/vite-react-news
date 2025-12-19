import { useQuery } from "@tanstack/react-query";

export const useGetCategories = () => {
  const fetchCategories = async () => {
    const response = await fetch("/src/mock/categoris.json");
    const data = await response.json();
    return data;
  };

  return useQuery({
    queryKey: ["categoies"],
    queryFn: fetchCategories,
  });
};

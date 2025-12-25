import React from "react";
import { useGetNewsById } from "./hooks/useGetNewsById";
import { Spinner } from "../../../components/ui/spinner";
import { useParams } from "react-router";

const NewDetailPage = () => {
  const { id } = useParams();
  const { singleNews, isLoading } = useGetNewsById(id);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spinner />
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center justify-center">
      <img src={singleNews.image_url} alt={singleNews.title} />
      <h1>{singleNews.title}</h1>
      <p>{singleNews.description}</p>
      <p>{singleNews.content}</p>
    </div>
  );
};

export default NewDetailPage;

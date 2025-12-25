import React from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { useNavigate } from "react-router";
import { Carousel, CarouselContent } from "./ui/carousel";

const NewCard = ({ data }) => {
  const { image_url, title, description, id } = data;
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/news/${id}`);
  };

  return (
    <Card
      className="w-full rounded-2xl border-gray-300 shadow-md"
      onClick={handleClick}
    >
      <CardHeader className="w-full">
        <img
          src={image_url}
          alt={title}
          className="w-full h-full object-cover aspet-[16/9]"
        />
      </CardHeader>
      <CardContent>
        <h2 className="text-2xl font-bold">{title}</h2>
        <p>{description}</p>
      </CardContent>
      <CardFooter>
        <Button variant="outline" onClick={handleClick}>
          Read more
        </Button>
      </CardFooter>
    </Card>
  );
};

export default NewCard;

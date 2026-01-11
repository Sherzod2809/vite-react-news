import { useForm } from "react-hook-form";

const Dashboard = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleCreateNews = async (data) => {
    const response = await fetch(
      "https://news-nextjs-fullstack.vercel.app/api/admin/news",
      {
        method: "POST",
        body: JSON.stringify(data),
      }
    );
  };

  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4  max-w-2xl mx-auto"
      >
        <div className="flex flex-col gap-2">
          <input
            type="text"
            placeholder="Title"
            {...register("title", { required: true })}
            className="border-b-2 border-black outline-none text-lg"
          />
          {errors.title && (
            <span className="text-red-600">Title is required</span>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <input
            type="text"
            placeholder="Content"
            {...register("content", { required: true })}
            className="border-b-2 border-black outline-none text-lg"
          />
          {errors.content && (
            <span className="text-red-600">Content is required</span>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <input
            type="text"
            placeholder="Description"
            {...register("description", { required: true })}
            className="border-b-2 border-black outline-none text-lg"
          />
          {errors.description && (
            <span className="text-red-600">Description is required</span>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <input
            type="text"
            placeholder="Image URL"
            {...register("image_url", { required: true })}
            className="border-b-2 border-black outline-none text-lg"
          />
          {errors.image && (
            <span className="text-red-600">Image is required</span>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <input
            type="text"
            placeholder="Category"
            {...register("category", { required: true })}
            className="border-b-2 border-black outline-none text-lg"
          />
          {errors.category && (
            <span className="text-red-600">Category is required</span>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <input
            type="text"
            placeholder="Author"
            {...register("author", { required: true })}
            className="border-b-2 border-black outline-none text-lg"
          />
          {errors.author && (
            <span className="text-red-600">Author is required</span>
          )}
        </div>
        <button type="submit" className="bg-black text-black h-10 rounded">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Dashboard;

import { useLoaderData } from "react-router";
import Thrillercard from "./Thrillercard";

const Categoriesbooks = () => {
  const data = useLoaderData();

  const thriller = data.filter((item) => item.category == "Thriller");
  console.log(thriller);
  console.log(data);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-4 mb-4">
      {thriller.map((singlebook) => (
        <Thrillercard
          key={singlebook._id}
          singlebook={singlebook}
        ></Thrillercard>
      ))}
    </div>
  );
};

export default Categoriesbooks;

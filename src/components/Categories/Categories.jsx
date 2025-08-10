
import { Link } from "react-router";
import drama from "../../assets/drama.jpg";
import history from "../../assets/history.png";
import novel from "../../assets/novel.jpeg";
import scifi from "../../assets/sci-fi.jpeg";
import thriller from "../../assets/thriller.png";

const categories = [
  {
    title: "Thriller",
    img: thriller,
    description:
      "Dark secrets and suspenseful twists that keep you on edge.",
    link: "/categoriesbooks",
  },
  {
    title: "History",
    img: history,
    description:
      "Powerful stories from the past that shaped our world.",
    link: "/history",
  },
  {
    title: "Novel",
    img: novel,
    description:
      "Rich storytelling capturing timeless human experiences.",
    link: "/novel",
  },
  {
    title: "Sci-fi",
    img: scifi,
    description:
      "Futuristic adventures exploring technology and space.",
    link: "/scifi",
  },
  {
    title: "Drama",
    img: drama,
    description:
      "Emotional, character-driven tales of love and conflict.",
    link: "/drama",
  },
];

const Categories = () => {
  return (
    <section className="w-11/12 max-w-7xl mx-auto my-12">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-500">
        Explore Categories
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {categories.map(({ title, img, description, link }) => (
          <article
            key={title}
            className="card bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer overflow-hidden flex flex-col"
            tabIndex={0}
            aria-label={`${title} category`}
          >
            <div className="overflow-hidden rounded-t-xl">
              <img
                src={img}
                alt={`${title} books category`}
                className="w-full h-48 object-cover transform hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>

            <div className="card-body flex flex-col flex-grow px-6 py-5">
              <h3 className="card-title text-xl font-semibold text-gray-900 mb-3">
                {title}
              </h3>
              <p className="text-gray-700 flex-grow leading-relaxed text-sm sm:text-base">
                {description}
              </p>
              <div className="mt-5">
                <Link to={link}>
                  <button className="btn btn-primary w-full sm:w-auto px-6 py-2 rounded-md text-white hover:bg-primary-focus transition">
                    See All
                  </button>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Categories;

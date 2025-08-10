import { useEffect, useState } from "react";
import CountUp from "react-countup";

const Count = () => {
  const [booksData, setBooksData] = useState([]);
  const [stats, setStats] = useState({
    totalBooks: 0,
    totalAuthors: 0,
    totalCategories: 0,
  });

  useEffect(() => {
    // Replace with your actual API endpoint
    fetch("https://library-management-system-server-blush.vercel.app/allbooks")
      .then((res) => res.json())
      .then((data) => {
        setBooksData(data);
        calculateStats(data);
      })
      .catch((err) => {
        console.error("Error fetching books data:", err);
      });
  }, []);

  const calculateStats = (books) => {
    if (!books || books.length === 0) return;

    const totalBooks = books.reduce((acc, book) => {
      const qty = Number(book.quantity);
      return acc + (isNaN(qty) ? 1 : qty);
    }, 0);

    const authorsSet = new Set(books.map((b) => b.author));
    const totalAuthors = authorsSet.size;

    const categoriesSet = new Set(books.map((b) => b.category));
    const totalCategories = categoriesSet.size;

    setStats({ totalBooks, totalAuthors, totalCategories });
  };

  return (
    <section className="bg-blue-50 mb-3 py-10 px-4 max-w-7xl mx-auto rounded-lg shadow-md">
      <h2 className="text-4xl font-bold text-center text-blue-900 mb-10">
        Library Statistics
      </h2>
      <div className="flex flex-col lg:flex-row justify-around items-center gap-10">
        <div className="text-center">
          <h3 className="text-xl font-semibold text-blue-900 mb-2">
            Total Books
          </h3>
          <p className="text-4xl font-extrabold text-blue-600">
            <CountUp end={stats.totalBooks} duration={10} separator="," />
          </p>
        </div>

        <div className="text-center">
          <h3 className="text-xl font-semibold text-blue-900 mb-2">
            Total Authors
          </h3>
          <p className="text-4xl font-extrabold text-blue-600">
            <CountUp end={stats.totalAuthors} duration={10} separator="," />
          </p>
        </div>

        <div className="text-center">
          <h3 className="text-xl font-semibold text-blue-900 mb-2">
            Categories
          </h3>
          <p className="text-4xl font-extrabold text-blue-600">
            <CountUp end={stats.totalCategories} duration={10} separator="," />
          </p>
        </div>
      </div>
    </section>
  );
};

export default Count;

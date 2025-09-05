import { useEffect, useState } from "react";
import CountUp from "react-countup";

const LibraryDashboardStats = () => {
  const [booksData, setBooksData] = useState([]);
  const [stats, setStats] = useState({
    totalBooks: 0,
    totalAuthors: 0,
    totalCategories: 0,
  });

  useEffect(() => {
    fetch("http://localhost:3000/allbooks")
      .then((res) => res.json())
      .then((data) => {
        setBooksData(data);
        calculateStats(data);
      })
      .catch((err) => console.error("Error fetching books data:", err));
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

  // Inline style for the card container
  const cardStyle = {
    position: "relative",
    background: "#fff",
    borderRadius: "1rem",
    overflow: "hidden",
    boxShadow: "0 10px 15px rgba(0,0,0,0.1)",
    padding: "2rem",
    textAlign: "center",
    cursor: "pointer",
    transition: "transform 0.3s",
    minWidth: "250px",  // default width
    minHeight: "180px", // default height
    flex: 1,
  };

  // Inline style for animated border (only border)
  const borderStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: "1rem",
    padding: "2px", // thickness of border
    background: "linear-gradient(90deg, #4f46e5, #10b981, #ec4899, #f59e0b)",
    backgroundSize: "300% 300%",
    WebkitMask:
      "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
    WebkitMaskComposite: "xor",
    maskComposite: "exclude",
    animation: "borderMove 3s linear infinite",
    pointerEvents: "none",
  };

  return (
    <section className="py-10 px-4 max-w-7xl mx-auto">
      {/* Keyframes for border animation */}
      <style>
        {`
          @keyframes borderMove {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>

      <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
        Library Dashboard
      </h2>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-6 flex-wrap">
        {[
          { title: "Total Books", value: stats.totalBooks, color: "text-indigo-600" },
          { title: "Total Authors", value: stats.totalAuthors, color: "text-green-600" },
          { title: "Categories", value: stats.totalCategories, color: "text-pink-600" },
        ].map((card) => (
          <div
            key={card.title}
            style={cardStyle}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <div style={borderStyle}></div>
            <h3 className="text-xl font-semibold text-gray-700 mb-3">
              {card.title}
            </h3>
            <p className={`text-4xl font-extrabold ${card.color}`}>
              <CountUp end={card.value} duration={2} separator="," />
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LibraryDashboardStats;

import { useEffect, useMemo, useState } from "react";

const PopularAuthors = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Replace this URL with your actual API endpoint
    fetch("https://library-management-system-server-blush.vercel.app/allbooks")
      .then((res) => res.json())
      .then((data) => {
        setBooks(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading books:", err);
        setLoading(false);
      });
  }, []);

  // Process authors data from books
  const authorsData = useMemo(() => {
    if (!books || books.length === 0) return [];

    const authorMap = new Map();

    books.forEach((book) => {
      const authorName = book.author || "Unknown Author";
      if (!authorMap.has(authorName)) {
        authorMap.set(authorName, {
          name: authorName,
          photo: book.photo, // Use first book's photo
          booksCount: 0,
          books: [],
        });
      }
      const author = authorMap.get(authorName);
      author.booksCount += 1;
      author.books.push(book.name);
    });

    return Array.from(authorMap.values());
  }, [books]);

  if (loading) {
    return (
      <div className="text-center py-10 text-gray-400 text-xl">
        Loading popular authors...
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-4xl font-bold text-center text-gray-500 mb-12">
        Popular Authors
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {authorsData.map(({ name, photo, booksCount, books }, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300"
          >
            {photo ? (
              <img
                src={photo}
                alt={name}
                className="w-32 h-32 rounded-full object-cover mb-4"
                loading="lazy"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-gray-300 mb-4 flex items-center justify-center text-xl font-bold text-gray-600">
                {name.charAt(0)}
              </div>
            )}
            <h3 className="text-xl text-gray-600 font-semibold mb-2">{name}</h3>
            <p className="text-blue-600 font-semibold mb-3">
              {booksCount} books
            </p>
            <ul className="text-gray-700 text-sm list-disc list-inside max-h-32 overflow-auto w-full text-left">
              {books.map((bookName, i) => (
                <li key={i} title={bookName}>
                  {bookName.length > 30
                    ? bookName.slice(0, 27) + "..."
                    : bookName}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularAuthors;

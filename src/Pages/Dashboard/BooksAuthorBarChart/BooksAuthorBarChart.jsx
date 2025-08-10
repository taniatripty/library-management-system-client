import { useEffect, useState } from "react";
import { Chart } from "react-google-charts";

const BooksAuthorBarChart = () => {
  const [data, setData] = useState([["Author", "Books"]]);

  useEffect(() => {
    fetch("https://library-management-system-server-blush.vercel.app/allbook") // Your backend API endpoint
      .then((res) => res.json())
      .then((res) => {
        // Extract books array from response
        const books = Array.isArray(res) ? res : res.books || res.data || [];

        if (!Array.isArray(books)) {
          console.error("Books data is not an array", books);
          return;
        }

        // Count books by author
        const authorCounts = {};
        books.forEach((book) => {
          const author = book.author || "Unknown";
          authorCounts[author] = (authorCounts[author] || 0) + 1;
        });

        // Convert counts to chart data format
        const chartData = [["Author", "Books"]];
        Object.entries(authorCounts).forEach(([author, count]) => {
          chartData.push([author, count]);
        });

        setData(chartData);
      })
      .catch((err) => console.error("Error fetching books:", err));
  }, []);

  return (
    <div className="max-w-4xl mb-6 mx-auto bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">
        Books Distribution by Author
      </h2>
      <Chart
        chartType="BarChart"
        data={data}
        options={{
          chartArea: { width: "70%" },
          hAxis: {
            title: "Number of Books",
            minValue: 0,
          },
          vAxis: {
            title: "Author",
          },
          colors: ["#3366CC"],
          legend: { position: "none" },
        }}
        width={"100%"}
        height={"400px"}
      />
    </div>
  );
};

export default BooksAuthorBarChart;

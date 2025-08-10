import { useEffect, useState } from "react";
import { Chart } from "react-google-charts";

const BooksCategoryPieChart = () => {
  const [data, setData] = useState([["Category", "Books"]]);

  useEffect(() => {
    fetch("https://library-management-system-server-blush.vercel.app/allbook") // Replace with your backend API endpoint
      .then((res) => res.json())
      .then((res) => {
        // Try to extract the books array from the response
        // Adjust 'books' or 'data' property depending on your backend response structure
        const books = Array.isArray(res) ? res : res.books || res.data || [];

        if (!Array.isArray(books)) {
          console.error("Books data is not an array", books);
          return;
        }

        // Count books by category
        const categoryCounts = {};
        books.forEach((book) => {
          const category = book.category || "Unknown";
          categoryCounts[category] = (categoryCounts[category] || 0) + 1;
        });

        // Convert to chart data format
        const chartData = [["Category", "Books"]];
        Object.entries(categoryCounts).forEach(([category, count]) => {
          chartData.push([category, count]);
        });

        setData(chartData);
      })
      .catch((err) => console.error("Error fetching books:", err));
  }, []);

  return (
    <div className="max-w-4xl mb-6 mx-auto bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">
        Books Distribution by Category
      </h2>
      <Chart
        chartType="PieChart"
        data={data}
        options={{
          pieHole: 0.4,
          is3D: false,
          slices: [
            { color: "#3366CC" },
            { color: "#DC3912" },
            { color: "#FF9900" },
            { color: "#109618" },
            { color: "#990099" },
          ],
        }}
        width={"100%"}
        height={"400px"}
      />
    </div>
  );
};

export default BooksCategoryPieChart;

import axios from "axios";
import Swal from "sweetalert2";

const BorrowBookCard = ({ book, onReturn }) => {
  const handleReturnClick = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to return this book?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, return it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(
          `https://library-management-system-server-blush.vercel.app/return-book/${book._id}`
        );

        if (onReturn) onReturn(book._id);

        Swal.fire("Returned!", "The book has been returned.", "success");
      } catch (error) {
        console.error("Return error:", error);
        Swal.fire("Error", "Failed to return the book.", "error");
      }
    }
  };

  return (
    <div className="pt-5">
      <div className="card  text-gray-700 mb-3 bg-base-100 lg:h-[400px] lg:w-96 shadow-sm">
        <figure>
          <img src={book.photo} alt={book.bookName} />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{book.bookName}</h2>
          <p>
            <strong>Category:</strong> {book.category}
          </p>
          <p>
            <strong>Description:</strong> {book.description}
          </p>
          <p>
            <strong>Borrowed Date:</strong> {book.borrowDate}
          </p>
          <p>
            <strong>Return Date:</strong> {book.returnDate}
          </p>
          <div className="card-actions justify-end">
            <button onClick={handleReturnClick} className="btn btn-primary">
              Return
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BorrowBookCard;

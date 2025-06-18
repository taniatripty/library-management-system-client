import { CiEdit } from "react-icons/ci";
import { Link } from "react-router";

const Table = ({ book, index }) => {
  return (
    <tr>
      <td>{index + 1}</td>
      <td>
        <img className="w-20 rounded-md" src={book.photo} alt="" />
      </td>
      <td>{book.name}</td>
      <td>{book.author}</td>
      <td>{book.category}</td>
      <td> <Link to={`/updatedata/${book._id}`}>
     
        <button> <CiEdit /></button>  </Link>  </td>
    </tr>
  );
};

export default Table;

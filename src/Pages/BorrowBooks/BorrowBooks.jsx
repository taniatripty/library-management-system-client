import { Suspense, use } from "react";
import { Borrowbookpromise } from "../../Api/BorrowApi";
import { Authcontex } from "../Contex/Authcontex";
import BorrowBookList from "./BorrowBookList";

const BorrowBooks = () => {
  const { user } = use(Authcontex);
  console.log('token in the contex',user.accessToken);
  return (
    <div className=" pt-16">
      <Suspense>
        <BorrowBookList
          Borrowbookpromise={Borrowbookpromise(user.email,user.accessToken)}
        ></BorrowBookList>
      </Suspense>
    </div>
  );
};

export default BorrowBooks;

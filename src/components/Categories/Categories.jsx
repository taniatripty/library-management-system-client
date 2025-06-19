import {  Link,  } from "react-router";
import drama from "../../assets/drama.jpg";
import history from "../../assets/history.png";
import novel from "../../assets/novel.jpeg";
import scifi from "../../assets/sci-fi.jpeg";
import thriller from "../../assets/thriller.png";
import './Categories.css'

const Categories = () => {
  
 
    
  return (
    <div className=" w-11/12 mx-auto mt-5 mb-5 ">
      <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <div className="card bg-base-100 lg:w-96 ">
          <div className="animated-border-card text-gray-700">
            <figure className="px-6 pt-6">
            <img src={thriller} alt="Shoes" className="rounded-xl shadow-sm" />
          </figure>
          <div className="card-body items-center text-center">
            <h2 className="card-title">Thriller</h2>
          
            <p>
              Uncover dark secrets and face relentless suspense in our thrilling
              book collection. From deadly conspiracies to gripping chases, each
              story is packed with tension and unexpected twists.
            </p>
            <div className="card-actions">
              <Link to={`/categoriesbooks`}>
                <button className="btn btn-primary">See All</button>
              </Link>
            </div>
          </div>
          </div>
        </div>
        <div className="card bg-base-100 lg:w-96 shadow-sm">
          <div className="animated-border-card text-gray-700 ">
            <figure className="px-10 pt-10">
            <img src={history} alt="Shoes" className="rounded-xl shadow-sm" />
          </figure>
          <div className="card-body items-center text-center">
            <h2 className="card-title">History</h2>
            <p>
              Step back in time with powerful narratives that illuminate the
              events, people, and cultures that shaped our world. Discover the
              triumphs, tragedies, and transformations of past civilizations.
            </p>
            <div className="card-actions">
              <Link to='/history' >
                <button className="btn btn-primary">See All</button>
              </Link>
            </div>
          </div>
          </div>
        </div>
        <div className="card bg-base-100 lg:w-96 shadow-sm">
         <div className="animated-border-card text-gray-700">
           <figure className="px-10 pt-10">
            <img src={novel} alt="Shoes" className="rounded-xl lg:size-36 shadow-sm" />
          </figure>
          <div className="card-body  items-center text-center">
            <h2 className="card-title">Novel</h2>
            <p>
              Immerse yourself in rich storytelling that spans genres, emotions,
              and eras. From timeless classics to modern masterpieces, our
              novels capture the depth of human experience and imagination.
            </p>
            <div className="card-actions">
              <Link to='/novel' >
                <button className="btn btn-primary">See All</button>
              </Link>
            </div>
          </div>
         </div>
        </div>
        <div className="card bg-base-100 lg:w-96 shadow-sm">
          <div className="animated-border-card text-gray-600">
            <figure className="px-10 pt-10">
            <img src={scifi} alt="Shoes" className="rounded-xl shadow-sm" />
          </figure>
          <div className="card-body items-center text-center">
            <h2 className="card-title">Sci-fi</h2>
            <p>
              Explore futuristic worlds, advanced technology, and cosmic
              adventures through gripping science fiction stories. From space
              travel to artificial intelligence, these books spark imagination
              and challenge reality.
            </p>
            <div className="card-actions">
              <Link to='/scifi' >
                <button className="btn btn-primary">See All</button>
              </Link>
            </div>
          </div>
          </div>
        </div>
        <div className="card bg-base-100 lg:w-96 shadow-sm">
    <div className="animated-border-card text-gray-700" >
      <figure className="px-10 pt-10">
            <img
              src={drama}
              alt="Shoes"
              className="rounded-xl lg:size-36 shadow-sm"
            />
          </figure>
          <div className="card-body items-center text-center">
            <h2 className="card-title">Drama</h2>
            <p>
              Experience the depth of human emotion through powerful,
              character-driven stories. Drama books explore love, loss,
              conflict, and redemption in ways that resonate and inspire.
            </p>
            <div className="card-actions">
              <Link to='/drama' >
                <button className="btn btn-primary">See All</button>
              </Link>
            </div>
          </div>
    </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;

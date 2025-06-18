import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import image2 from "../../assets/library1.png";
import image1 from "../../assets/library2.png";
import image3 from "../../assets/library3.jpg";

const Bannar = () => {
  return (
    <div className="w-11/12 mx-auto lg:h-96">
      <Carousel autoPlay infiniteLoop showThumbs={false} showStatus={false}>
        <div>
          <img className="lg:h-96" src={image1} alt="Slide 2" />
          <p className="legend text-xs lg:text-sm">
            A smart and efficient system to organize, manage, and track books
            and library users. Streamline borrowing, returns, and inventory with
            ease.
          </p>
        </div>
        <div>
          <img className="lg:h-96  " src={image2} alt="Slide 2" />
          <p className="legend text-xs lg:text-sm">
            Dive into captivating worlds with our collection of History,
            Thriller, Sci-Fi, and Drama books. From the echoes of the past to
            pulse-pounding mysteries, futuristic adventures, and emotionally
            rich narratives — there's a story for every curious mind. Explore
            genres that challenge, inspire, and entertain.
          </p>
        </div>
        <div>
          <img className="lg:h-96  " src={image3} alt="Slide 2" />
          <p className="legend text-xs lg:text-sm">
            Our book library system offers a seamless way to explore, borrow,
            and manage books with ease. With real-time availability and a
            user-friendly interface, it enhances the reading experience for
            students and readers alike. Whether you're researching or reading
            for leisure, everything you need is just a click away.
          </p>
        </div>
      </Carousel>
    </div>
  );
};

export default Bannar;

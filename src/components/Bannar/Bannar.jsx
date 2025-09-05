import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import image2 from "../../assets/library1.png";
import image1 from "../../assets/library2.png";
import image3 from "../../assets/library3.jpg";

const Bannar = () => {
  const slides = [
    {
      img: image1,
      text: "A smart and efficient system to organize, manage, and track books and library users. Streamline borrowing, returns, and inventory with ease."
    },
    {
      img: image2,
      text: "Dive into captivating worlds with History, Thriller, Sci-Fi, and Drama. From echoes of the past to futuristic adventures — there's a story for every curious mind."
    },
    {
      img: image3,
      text: "Explore, borrow, and manage books effortlessly with our real-time library system. Research or read for leisure — everything is just a click away."
    }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto pt-16 rounded-xl overflow-hidden shadow-lg">
      <Carousel
        autoPlay
        infiniteLoop
        showThumbs={false}
        showStatus={false}
        interval={4000}
        transitionTime={800}
      >
        {slides.map((slide, index) => (
          <div key={index} className="relative h-64 sm:h-80 md:h-96 lg:h-[28rem]">
            {/* Image */}
            <img
              src={slide.img}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
            {/* Text */}
            <div className="absolute bottom-8 left-6 right-6 sm:left-10 sm:right-10 lg:left-16 lg:right-16 text-white text-base sm:text-lg leading-relaxed font-semibold">
              {slide.text}
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default Bannar;

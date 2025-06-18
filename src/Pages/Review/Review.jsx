import { motion, } from "motion/react";
import client1 from "../../assets/blog-1.png";
import client2 from "../../assets/jhon.jpg";
import client3 from "../../assets/client.jpg";
import clients4 from '../../assets/clients4.jpeg'
import clients5 from '../../assets/clients5.jpeg'
import clients6 from '../../assets/clients6.jpeg'
import clients7 from '../../assets/clients7.jpeg'

const reviews = [
  {
    img: client1,
    text: `“Efficient and User-Friendly”_
The system makes it so easy to borrow and return books. I love the real-time availability updates. A must-have for any modern library!`,
  },
  {
    img: client2,
    text: `“Perfect for Managing Inventory”_
We’ve reduced manual work by over 70%. The automated notifications and reports are incredibly helpful for our staff.`,
  },
  {
    img: client3,
    text: `“Great Experience for Students”_
Students can now browse, reserve, and renew books from home. It’s made library access faster and more convenient.`,
  },
  {
    img: clients7,
    text: `“Time-Saving Tool”_
We no longer need to manually track borrowed books. The system does it all—flawlessly!`,
  },
  {
    img: clients4,
    text: `"We’ve been using this system for 6 months — it's smooth, reliable, and has reduced human error dramatically."`,
  },
  {
    img: clients5,
    text: `“Reliable and Secure”_
The system is fast, reliable, and keeps all our data safe. We trust it for daily operations."`,
  },
  {
    img: clients6,
    text: `“Smart Notifications”_
Automatic due-date reminders have reduced late returns significantly. Both users and staff are happy."`,
  },
];

const Review = () => {
  const duplicatedReviews = Array(2).fill(reviews).flat(); 

  return (
    <div className="w-11/12 mx-auto overflow-hidden bg-gray-100 py-10">
      <style>
        {`
          @keyframes tickerEase {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }

          .ticker-ease {
            animation: tickerEase 10s linear infinite;
            display: flex;
            width: max-content;
            white-space: wrap;
          }
        `}
      </style>

      <h3 className="text-center text-gray-700 text-3xl font-bold mb-6"> What our <motion.span animate={{color:['#ffb703','#c1121f','#003049','#582f0e','#ffb703'],transition:{duration:6,repeat:Infinity}}}>clients</motion.span>  say</h3>

      <div className="relative w-full">
        <div className="ticker-ease space-x-6">
          {duplicatedReviews.map((review, idx) => (
            <div
              key={idx}
              className="min-w-[300px] max-w-[300px] bg-white shadow-md rounded-md border px-4 py-3 flex flex-col items-center"
            >
              <img
                src={review.img}
                alt="client"
                className="w-20 h-20 rounded-full object-cover mb-2"
              />
              <div className="text-yellow-400 text-lg">⭐⭐⭐⭐⭐</div>
              <p className="text-sm text-center text-gray-700 mt-2">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Review;

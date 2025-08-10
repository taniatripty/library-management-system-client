import Lottie from "lottie-react";
import { use, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import Swal from "sweetalert2";
import register from "../../assets/lotties/register.json";
import { Authcontex } from "../../Pages/Contex/Authcontex";

const Register = () => {
  const [errormeassage, seterrormeassage] = useState("");
  const { createuser, Googlelogin, user, setUser, upadeteuser } =
    use(Authcontex);
  const navigate = useNavigate();
  const location = useLocation();

  const saveUserToDB = async (userData) => {
    try {
      const res = await fetch(
        "https://library-management-system-server-blush.vercel.app/users",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userData),
        }
      );
      const data = await res.json();
      console.log("User saved to DB:", data);
    } catch (err) {
      console.error("Error saving user:", err);
    }
  };

  const handleregister = (e) => {
    e.preventDefault();
    const form = e.target;
    const formdata = new FormData(form);
    const { email, password, photo, name } = Object.fromEntries(
      formdata.entries()
    );

    // Password validation
    if (password.length < 6) {
      seterrormeassage("Password must be at least 6 characters");
      return;
    } else if (!/[A-Z]/.test(password)) {
      seterrormeassage("Password must contain at least one uppercase");
      return;
    } else if (!/[a-z]/.test(password)) {
      seterrormeassage("Password must contain at least one lowercase");
      return;
    } else if (!/\d/.test(password)) {
      seterrormeassage("Password must contain at least one digit");
      return;
    }

    createuser(email, password)
      .then((result) => {
        console.log(result.user);

        const userData = {
          name,
          email,
          photo,
          password,
        };

        upadeteuser({
          displayName: name,
          photoURL: photo,
        })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL: photo });
          })
          .catch((error) => {
            console.log(error);
            setUser(user);
          });

        saveUserToDB(userData);

        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Register successful",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const googlelogin = () => {
    Googlelogin()
      .then((result) => {
        const loggedUser = result.user;
        console.log(result.user);

        const userData = {
          name: loggedUser.displayName,
          email: loggedUser.email,
          photo: loggedUser.photoURL,
        };

        saveUserToDB(userData);

        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Register successful",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="">
      <div className="hero text-gray-700 bg-base-200 min-h-screen">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <div className="shadow-2xl">
            <Lottie
              style={{ width: 400 }}
              animationData={register}
              loop={true}
            />
          </div>
          <div className="card bg-base-100 text-gray-700 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
              <form onSubmit={handleregister}>
                <h2 className="text-2xl font-bold text-center mt-5 mb-3">
                  Register now
                </h2>
                <label className="label">Name</label>
                <input
                  type="text"
                  name="name"
                  className="input"
                  placeholder="Name"
                />
                <label className="label">Photo URL</label>
                <input
                  type="text"
                  name="photo"
                  className="input"
                  placeholder="Photo URL"
                />
                <label className="label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="input"
                  placeholder="Email"
                />
                <label className="label">Password</label>
                <input
                  type="password"
                  name="password"
                  className="input"
                  placeholder="Password"
                />
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button className="btn w-full btn-neutral mt-4">
                  Register
                </button>
              </form>

              <button
                onClick={googlelogin}
                className="btn bg-white text-black border-[#e5e5e5]"
              >
                {/* Google Icon */}
                <svg
                  aria-label="Google logo"
                  width="16"
                  height="16"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                >
                  <path
                    fill="#34a853"
                    d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                  />
                  <path
                    fill="#4285f4"
                    d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                  />
                  <path
                    fill="#fbbc02"
                    d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                  />
                  <path
                    fill="#ea4335"
                    d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                  />
                </svg>
                Login with Google
              </button>

              {errormeassage && <p className="text-red-500">{errormeassage}</p>}
              <p className="">
                Already have an account{" "}
                <Link
                  className="text-indigo-500 cursor-pointer underline"
                  to="/login"
                >
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

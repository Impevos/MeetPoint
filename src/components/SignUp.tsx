import { useState } from "react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";


export default function SignUp() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  async function signUp() {

    setError("");
    setMessage("");


    if (!email || !password) {
      setError("Please fill in both email and password.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }



    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);


    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role: "user",
        },
      },
    });

    setLoading(false);



    if (error) {

      setError(error.message);

    } else {

      navigate("/login");

    }
  }

  return (

    <div className="relative min-h-screen bg-background flex">



      {/* LEFT PANEL */}

      <div
        className="
hidden
lg:flex
lg:w-1/2
relative
overflow-hidden
items-center
justify-center
bg-surface-container-low
"
      >


        <div
          className="
absolute
-top-32
-left-32
w-96
h-96
rounded-full
bg-primary/10
blur-3xl
"
        />



        <div
          className="
absolute
bottom-0
right-0
w-[420px]
h-[420px]
rounded-full
bg-primary/10
blur-3xl
"
        />



        <div
          className="
absolute
inset-0
flex
items-center
justify-center
opacity-40
"
        >


          <div className="relative w-[420px] h-[420px]">


            <div className="
absolute
inset-0
rounded-full
border
border-primary/20
"
            />


            <div className="
absolute
top-10
left-10
w-24
h-24
rounded-full
border
border-primary/30
"
            />


            <div className="
absolute
bottom-10
right-10
w-20
h-20
rounded-full
border
border-primary/30
"
            />


            <div className="
absolute
top-24
right-16
w-4
h-4
rounded-full
bg-primary
"
            />


            <div className="
absolute
bottom-20
left-20
w-3
h-3
rounded-full
bg-primary
"
            />


            <div className="
absolute
left-1/2
top-1/2
-translate-x-1/2
-translate-y-1/2
w-44
h-44
rounded-full
bg-primary/10
"
            />


          </div>

        </div>





        <div className="relative z-10">

          <h1
            className="
text-7xl
font-bold
tracking-tight
text-primary
"
          >
            MeetPoint
          </h1>



        </div>



      </div>







      {/* RIGHT PANEL */}


      <div
        className="
flex-1
flex
items-center
justify-center
px-6
py-10
"
      >



        <div
          className="
w-full
max-w-md
rounded-2xl
bg-surface-container-lowest
border
border-outline-variant
shadow-xl
p-10
"
        >



          <h2
            className="
text-3xl
font-semibold
text-on-surface
mb-2
"
          >

            Create your account

          </h2>



          <p
            className="
text-on-surface-variant
mb-8
"
          >

            Create your MeetPoint account.

          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              signUp();
            }}
          >



            <div className="mb-5">

              <label
                htmlFor="email"
                className="
block
mb-2
text-sm
font-medium
text-on-surface
"
              >
                Email
              </label>


              <input

                id="email"

                type="email"

                placeholder="info@gmail.com"

                value={email}

                onChange={(e) => setEmail(e.target.value)}

                className="
w-full
h-12
rounded-lg
border
border-outline-variant
bg-surface-container-low
px-4
focus:outline-none
focus:ring-4
focus:ring-primary/20
focus:border-primary
transition
"

              />

            </div>








            <div className="mb-6">


              <label
                htmlFor="password"
                className="
block
mb-2
text-sm
font-medium
text-on-surface
"
              >

                Password

              </label>



              <div className="relative">


                <input

                  id="password"
                  type={showPassword ? "text" : "password"}

                  placeholder="••••••••"

                  value={password}

                  onChange={(e) => setPassword(e.target.value)}

                  className="
w-full
h-12
rounded-lg
border
border-outline-variant
bg-surface-container-low
px-4
pr-12
focus:outline-none
focus:ring-4
focus:ring-primary/20
focus:border-primary
transition
"

                />



                <button

                  type="button"

                  onClick={() => setShowPassword(!showPassword)}

                  className="
absolute
right-4
top-1/2
-translate-y-1/2
"

                >

                  👁

                </button>


              </div>


            </div>







            {
              error &&

              <div
                className="
mb-4
rounded-lg
bg-error-container
px-4
py-3
"
              >

                <p className="text-sm text-on-error-container">

                  {error}

                </p>

              </div>

            }





            {
              message &&

              <div
                className="
mb-4
rounded-lg
bg-secondary-container
px-4
py-3
"
              >

                <p className="text-sm text-on-secondary-container">

                  {message}

                </p>

              </div>

            }






            <button


              type="submit"

              disabled={loading}

              className="
w-full
h-12
rounded-lg
bg-primary
text-on-primary
font-semibold
hover:opacity-90
transition
"

            >

              {
                loading
                  ?
                  "Please wait..."
                  :
                  "Create Account"
              }


            </button>


</form>




            <div className="flex items-center my-8">

              <div className="
flex-1
h-px
bg-outline-variant
"></div>


              <span className="
mx-4
text-xs
uppercase
tracking-wider
text-outline
">

                or

              </span>


              <div className="
flex-1
h-px
bg-outline-variant
"></div>


            </div>







            <div className="mt-6 text-center">

              <p className="mb-3 text-sm text-on-surface-variant">
                Want to organize events?
              </p>

              <button
                type="button"
                onClick={() => navigate("/organizer-onboarding")}
                className="
      w-full
      h-12
      rounded-lg
      border
      border-primary
      text-primary
      font-semibold
      hover:bg-primary/10
      transition
    "
              >
                Register as Organizer
              </button>

              <p className="mt-6 text-sm text-on-surface-variant">
                Already have an account?

                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="ml-2 font-semibold text-primary hover:underline"
                >
                  Login
                </button>
              </p>


        </div>





</div>


</div>



</div>

);
}
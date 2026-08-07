import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { getWorkerByEmail } from "../data/workers";
import { LogoMark } from "./Logo";

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin";
const ADMIN_AUTH_KEY = "meetpoint_admin_auth";
const WORKER_AUTH_KEY = "meetpoint_worker_auth";

export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  async function login(e: React.FormEvent) {

    e.preventDefault(); // Sayfanın yenilenmesini engeller


    setError("");

    if (!email || !password) {
      setError("Please fill in both email and password.");
      return;
    }

    setLoading(true);

    // Static admin credentials (no Supabase account behind these).
    if (email === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      sessionStorage.setItem(ADMIN_AUTH_KEY, "true");
      setLoading(false);
      navigate("/");
      return;
    }

    // Worker accounts are also static, keyed by email + access code.
    const worker = getWorkerByEmail(email);
    if (worker && worker.accessCode === password) {
      if (worker.status === "Passive") {
        setError("This worker account is no longer active. Contact an admin.");
        setLoading(false);
        return;
      }
      sessionStorage.setItem(WORKER_AUTH_KEY, worker.id);
      setLoading(false);
      navigate("/");
      return;
    }

    // Everyone else (regular users and organizers) is a real Supabase account.
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });


    setLoading(false);


    if (error) {
      setError("Invalid email or password. Please try again.");
    }else {
      navigate("/");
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


{/* Background Blur */}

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



{/* Abstract Shapes */}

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


<div className="
relative 
w-[420px] 
h-[420px]
">


<div 
className="
absolute 
inset-0 
rounded-full 
border 
border-primary/20
"
/>



<div 
className="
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



<div 
className="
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




<div 
className="
absolute 
top-24 
right-16 
w-4 
h-4 
rounded-full 
bg-primary
"
/>




<div 
className="
absolute 
bottom-20 
left-20 
w-3 
h-3 
rounded-full 
bg-primary
"
/>




<div 
className="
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




{/* Logo */}

<div className="relative z-10 flex items-center gap-4 text-primary">

<LogoMark className="w-16 h-16" />

<h1
className="
text-7xl
font-bold
tracking-tight
"
>

MeetPoint

</h1>





</div>


</div>



{/* RIGHT PANEL */}


<div className="
flex-1 
flex 
items-center 
justify-center 
px-6 
py-10
">



<div className="
w-full
max-w-md
rounded-2xl
bg-surface-container-lowest
border
border-outline-variant
shadow-xl
p-10
">



<h2 className="
text-3xl
font-semibold
text-on-surface
mb-2
">

Welcome Back

</h2>



<p className="
text-on-surface-variant
mb-8
">

Sign in to continue.

</p>



<form onSubmit={login}>

{/* EMAIL */}

<div className="mb-5">

<label
htmlFor="email"
className="
block
mb-2
text-sm
font-medium
text-on-surface
">

Email or Username

</label>


<input

id="email"

type="text"

autoComplete="username"

placeholder="info@gmail.com or admin"

value={email}

onChange={(e)=>setEmail(e.target.value)}

className="
w-full
h-12
rounded-lg
border
border-outline-variant
bg-surface-container-low
px-4
text-on-surface
focus:outline-none
focus:ring-4
focus:ring-primary/20
focus:border-primary
transition
"

/>


</div>







{/* PASSWORD */}


<div className="mb-6">


<label 

htmlFor="password"
className="
block
mb-2
text-sm
font-medium
text-on-surface
">

Password

</label>



<div className="relative">


<input

id="password"

type={showPassword ? "text":"password"}

placeholder="••••••••"

value={password}

onChange={(e)=>setPassword(e.target.value)}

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

onClick={()=>setShowPassword(!showPassword)}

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

<div className="
mb-4
rounded-lg
bg-error-container
px-4
py-3
">

<p className="
text-sm
text-on-error-container
">

{error}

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
"Login"
}


</button>






<button

type="button"
onClick={() => navigate("/forgot-password")}

className="
mt-4
w-full
text-center
text-sm
text-primary
hover:underline
"

>

Forgot password?

</button>





<div className="flex items-center my-8">


<div className="
flex-1
h-px
bg-outline-variant
">
</div>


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
">

</div>


</div>






<p className="
text-center
text-sm
text-on-surface-variant
">


Don't have an account?


<button

onClick={() => navigate("/signup")}

className="
ml-2
font-semibold
text-primary
hover:underline
"

>

Sign Up

</button>


</p>



</form>

</div>


</div>


</div>

  )

}
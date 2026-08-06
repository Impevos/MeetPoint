import { useState } from "react";
import { supabase } from "../lib/supabase";



export default function ForgotPassword() {


  const [email, setEmail] = useState("");

  const [error, setError] = useState("");

  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);


  async function resetPassword() {


    setError("");
    setMessage("");



    if (!email) {

      setError("Please enter your email address.");

      return;

    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);



    const { error } = await supabase.auth.resetPasswordForEmail(
      email,
      {
        redirectTo: `${window.location.origin}/reset-password`,
      }
    );



    setLoading(false);



    if (error) {

  console.log(error);

  if (error.message.toLowerCase().includes("rate limit")) {
    setError("Too many reset requests. Please wait a few minutes and try again.");
  } else {
    setError(error.message);
  }

} else {

  setMessage(
    "If an account exists for this email, a password reset link has been sent."
  );

}


  }




return (

<div className="min-h-screen bg-background flex">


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

Forgot Password?

</h2>




<p
className="
text-on-surface-variant
mb-8
"
>

Enter your email and we will send you a reset link.

</p>






<div className="mb-6">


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

onChange={(e)=>setEmail(e.target.value)}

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

type="button"

onClick={resetPassword}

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
"Sending..."
:
"Send Reset Link"
}


</button>



</div>



</div>




</div>

)

}
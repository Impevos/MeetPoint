import { useState } from "react";
import { supabase } from "../lib/supabase";

interface ResetPasswordProps {
  onBackToLogin: () => void;
}

export default function ResetPassword({
  onBackToLogin,
}: ResetPasswordProps) {


  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);



  async function updatePassword() {

    setError("");
    setMessage("");


    if (!password || !confirmPassword) {

      setError("Please fill in all fields.");
      return;

    }


    if (password.length < 6) {

      setError("Password must be at least 6 characters.");
      return;

    }


    if (password !== confirmPassword) {

      setError("Passwords do not match.");
      return;

    }



    setLoading(true);



    const { error } = await supabase.auth.updateUser({

      password: password

    });



    setLoading(false);



    if(error){

      setError(
        "Something went wrong. Please try again."
      );

    }
    else{

      setMessage(
        "Password updated successfully!"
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

Create New Password

</h2>




<p
className="
text-on-surface-variant
mb-8
"
>

Enter your new password below.

</p>






<div className="mb-5">

<label
className="
block
mb-2
text-sm
font-medium
text-on-surface
"
>

New Password

</label>


<input

type="password"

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
focus:outline-none
focus:ring-4
focus:ring-primary/20
focus:border-primary
"
/>


</div>







<div className="mb-6">

<label
className="
block
mb-2
text-sm
font-medium
text-on-surface
"
>

Confirm Password

</label>



<input

type="password"

placeholder="••••••••"

value={confirmPassword}

onChange={(e)=>setConfirmPassword(e.target.value)}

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
"
/>


</div>







{
error && (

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

)

}





{
message && (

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

)

}







<button

onClick={updatePassword}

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
"Updating..."
:
"Update Password"
}

</button>






<button

onClick={onBackToLogin}

className="
mt-5
w-full
text-center
text-sm
text-primary
hover:underline
"

>

Back to Login

</button>





</div>


</div>


</div>

)

}
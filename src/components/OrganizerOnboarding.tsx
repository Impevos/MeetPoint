import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import Logo from "./Logo";

export default function OrganizerOnboarding() {
    const navigate = useNavigate();

    const [organizationName, setOrganizationName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [logo, setLogo] = useState<File | null>(null);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error , setError] = useState("");
    const [companyName, setCompanyName] = useState("");
    const [taxNumber, setTaxNumber] = useState("");
    const [taxOffice, setTaxOffice] = useState("");
    const [billingAddress, setBillingAddress] = useState("");
    const [invoiceEmail, setInvoiceEmail] = useState("");


    async function handleSubmit() {

    setError("");

  if(
    !email ||
    !password ||
    !confirmPassword ||
    !organizationName ||
    !phone
  ){
    setError("Please fill in the required fields.");
    return;
  }

  const phoneRegex = /^[0-9+\s()-]{7,}$/;

  if (!phoneRegex.test(phone)) {
  setError("Phone number must contain only digits and be at least 7 digits long.");
  return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }


  if(password.length < 6){
    setError("Password must be at least 6 characters.");
    return;
  }


  if(password !== confirmPassword){
    setError("Passwords do not match.");
    return;
  }

  setLoading(true);

  const { error } = await supabase.auth.signUp({

  email,
  password,

  options:{
    data:{
      role:"organizer",
      organizationName,
      phone,
      address,

      billing:{
        companyName,
        taxNumber,
        taxOffice,
        billingAddress,
        invoiceEmail
      }
    }
  }

});

  setLoading(false);

  if(error){

    setError(error.message);
    return;

  }


  navigate("/dashboard");

}

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6 py-10">

        

      

      {/* RIGHT PANEL */}


        <div
          className="
            w-full
            max-w-4xl
            rounded-2xl
            bg-surface-container-lowest
            border
            border-outline-variant
            shadow-xl
            p-10
          "
        >

          <Link className="inline-flex text-primary mb-stack-lg" to="/" aria-label="MeetPoint home">
            <Logo />
          </Link>

          <h2 className="text-3xl font-semibold text-on-surface mb-2">
            Complete Organizer Profile
          </h2>

          <p className="text-on-surface-variant mb-8">
            Please complete your organization information before creating your first event.
          </p>

        {/* Email */}
      


{/* ACCOUNT INFORMATION */}

<div className="grid grid-cols-1 md:grid-cols-3 gap-6">


{/* Email */}
<div>
<label className="block mb-2 text-sm font-medium">
Email *
</label>

<input
type="email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
placeholder="info@gmail.com"
className="
w-full
h-12
rounded-lg
border
border-outline-variant
bg-surface-container-low
px-4
"
/>

</div>



{/* Password */}
<div>

<label className="block mb-2 text-sm font-medium">
Password *
</label>

<div className="relative">

<input
type={showPassword ? "text":"password"}
value={password}
onChange={(e)=>setPassword(e.target.value)}
placeholder="••••••••"
className="
w-full
h-12
rounded-lg
border
border-outline-variant
bg-surface-container-low
px-4
pr-12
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




{/* Confirm Password */}
<div>

<label className="block mb-2 text-sm font-medium">
Confirm Password *
</label>

<div className="relative">

<input
type={showConfirmPassword ? "text":"password"}
value={confirmPassword}
onChange={(e)=>setConfirmPassword(e.target.value)}
placeholder="••••••••"
className="
w-full
h-12
rounded-lg
border
border-outline-variant
bg-surface-container-low
px-4
pr-12
"
/>

<button
type="button"
onClick={()=>setShowConfirmPassword(!showConfirmPassword)}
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


{/* Organization Name */}

<div>

<label className="block mb-2 text-sm font-medium">
Organization Name *
</label>

<input
type="text"
value={organizationName}
onChange={(e)=>setOrganizationName(e.target.value)}
placeholder="MeetPoint Events"
className="
w-full
h-12
rounded-lg
border
border-outline-variant
bg-surface-container-low
px-4
"
/>

</div>



{/* Phone */}

<div>

<label className="block mb-2 text-sm font-medium">
Phone *
</label>

<input
type="tel"
value={phone}
onChange={(e)=>setPhone(e.target.value)}
placeholder="+90 5XX XXX XX XX"
className="
w-full
h-12
rounded-lg
border
border-outline-variant
bg-surface-container-low
px-4
"
/>

</div>



{/* Logo */}

<div>

<label className="block mb-2 text-sm font-medium">
Organization Logo
</label>

<input
type="file"
accept="image/*"
onChange={(e)=>{
 if(e.target.files?.length){
   setLogo(e.target.files[0])
 }
}}
className="
w-full
h-12
rounded-lg
border
border-outline-variant
bg-surface-container-low
px-3
py-2
text-sm
"
/>

{logo && (
  <p className="text-sm text-primary mt-2">
    {logo.name}
  </p>
)}


</div>



{/* Address */}

<div className="md:col-span-3">

<label className="block mb-2 text-sm font-medium">
Address
</label>

<textarea
rows={3}
value={address}
onChange={(e)=>setAddress(e.target.value)}
placeholder="Organization address"
className="
w-full
rounded-lg
border
border-outline-variant
bg-surface-container-low
p-4
"
/>

</div>


</div>

          {/* BILLING INFORMATION */}



<h3 className="
text-lg
font-semibold
text-on-surface
mt-8
mb-4
">
Billing Information
</h3>

<div className="grid grid-cols-1 md:grid-cols-3 gap-6">

<div className="mb-4 md:col-span-2">

<label className="block mb-2 text-sm font-medium text-on-surface">
Company Name
</label>

<input
type="text"
value={companyName}
onChange={(e)=>setCompanyName(e.target.value)}
placeholder="Company name"
className="
w-full
h-12
rounded-lg
border
border-outline-variant
bg-surface-container-low
px-4
"
/>

</div>



<div className="mb-4">

<label className="block mb-2 text-sm font-medium text-on-surface">
Tax Number
</label>

<input
type="text"
value={taxNumber}
onChange={(e)=>setTaxNumber(e.target.value)}
placeholder="Tax number"
className="
w-full
h-12
rounded-lg
border
border-outline-variant
bg-surface-container-low
px-4
"
/>

</div>



<div className="mb-4">

<label className="block mb-2 text-sm font-medium text-on-surface">
Tax Office
</label>

<input
type="text"
value={taxOffice}
onChange={(e)=>setTaxOffice(e.target.value)}
placeholder="Tax office"
className="
w-full
h-12
rounded-lg
border
border-outline-variant
bg-surface-container-low
px-4
"
/>

</div>



<div className="md:col-span-2">

<label className="block mb-2 text-sm font-medium text-on-surface">
Billing Address
</label>

<textarea
rows={3}
value={billingAddress}
onChange={(e)=>setBillingAddress(e.target.value)}
placeholder="Billing address"
className="
w-full
rounded-lg
border
border-outline-variant
bg-surface-container-low
p-4
"
/>

</div>



<div className="-mt-14">

<label className="block mb-2 text-sm font-medium text-on-surface">
Invoice Email
</label>

<input
type="email"
value={invoiceEmail}
onChange={(e)=>setInvoiceEmail(e.target.value)}
placeholder="invoice@example.com"
className="
w-full
h-12
rounded-lg
border
border-outline-variant
bg-surface-container-low
px-4
"
/>

</div>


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

        <button
        onClick={handleSubmit}
        disabled={loading}
        className="
          w-full
          h-12
          rounded-lg
          bg-primary
          text-on-primary
          font-semibold
          hover:opacity-90
          disabled:opacity-50
          disabled:cursor-not-allowed
          transition
        "
      >
        {loading ? "Please wait..." : "Save & Continue"}
      </button>

        </div>

      </div>

    
  );
}
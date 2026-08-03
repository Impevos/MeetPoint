import { useState } from "react";

import Login from "../components/Login";
import SignUp from "../components/SignUp";
import ForgotPassword from "../components/ForgotPassword";
import ResetPassword from "../components/ResetPassword";


export default function Auth() {

  const [page, setPage] = useState<
    "login" | "signup" | "forgot" | "reset"
  >("login");


  return (
    <>

      {page === "login" && (
        <Login
          onSignUp={() => setPage("signup")}
          onForgotPassword={() => setPage("forgot")}
        />
      )}


      {page === "signup" && (
        <SignUp
          onLogin={() => setPage("login")}
        />
      )}


      {page === "forgot" && (
        <ForgotPassword
          onBackToLogin={() => setPage("login")}
        />
      )}


      {page === "reset" && (
        <ResetPassword
          onBackToLogin={() => setPage("login")}
        />
      )}

    </>
  );
}
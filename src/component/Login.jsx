import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [Email, setEmail] = useState("");
  const [password, setpassword] = useState("");
  const [error, seterror] = useState("");

  const navigate = useNavigate();

  const user = useEffect(()=>{
    fetch
  })

  function Validation() {
    if (!Email || !password) {
      seterror("fill all feild");
    }

   else if (
      !Email.includes("@") ||
      !Email.includes(".") ||
      !Email.includes("gmail") ||
      Email.length < 7
    ) {
      seterror("Invalid Email Formate");
    }

  else  if (password.length < 6) {
      seterror("password should be six");
    }

  else  if (Email === demomail && password === demopass) {
      sessionStorage.setItem("session", "active");
      sessionStorage.setItem("user", Email);

      navigate("/home");
    } else {
      seterror("Invalid email password");
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Validation()) {
      alert("Login SuccessFully");
    }
  };
  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          type="text"
          value={Email}
          name="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <label>Password</label>
        <input
          type="password"
          value={password}
          name="password"
          onChange={(e) => setpassword(e.target.value)}
        />
        <button type="submit" id="btn">
          Login
        </button>
        {error && <p style={{color:"red", textAlign:"center"}}><b>{error}</b></p>}
      </form>
    </>
  );
};
export default Login;

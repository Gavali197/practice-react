import { useState } from "react";
import "../assets/style.css";
import { useNavigate } from "react-router-dom";

const Registration = () => {
  const [form, setform] = useState({
    username: "",
    phone: "",
    Email: "",
    password: "",
  });
  const [error, seterror] = useState("");

  const navigate = useNavigate();

  function Validation() {
    if (!form.username || !form.phone || !form.Email || !form.password) {
      seterror("Fill All Field");
    } else if (form.username.length < 2) {
      seterror("Invalid Username");
    } else if (form.phone.length < 10) {
      seterror("phone Number not valid at least 10 ");
    } else if (
      !form.Email.includes("@") ||
      !form.Email.includes(".") ||
      !form.Email.includes("gmail") ||
      form.Email.length < 7
    ) {
      seterror("Invalid Email Formate");
    } else if (form.password.length < 6) {
      seterror("password should be 6");
    } else {
      seterror("");
    }
  }

  const handleOnchange = (e) => {
    const { name, value } = e.target;
    setform({ ...form, [name]: value });
  };

  const HandleSubmit = (e) => {
    e.preventDefault();
    if (Validation) {
      alert("registration Successfully");
      console.log(form);
      navigate("/login");
    }
  };

  return (
    <>
      <form onSubmit={HandleSubmit}>
        <label>Username</label>
        <input
          type="text"
          onChange={handleOnchange}
          value={form.username}
          name="username"
          placeholder="Enter user name"
        />
        <label>Phone</label>
        <input
          type="text"
          value={form.phone}
          onChange={handleOnchange}
          name="phone"
          placeholder="Enter Phone Number"
        />
        <label>email</label>
        <input
          type="text"
          value={form.Email}
          onChange={handleOnchange}
          name="Email"
          placeholder="Enter Email"
        />
        <label>Password</label>
        <input
          type="password"
          value={form.password}
          onChange={handleOnchange}
          name="password"
          placeholder="Enter Password"
        />
        <button type="submit" id="btn">
          Registration
        </button>
        {error && (
          <p style={{ color: "red", textAlign: "center", fontWeight: "bold" }}>
            {error}
          </p>
        )}
      </form>
    </>
  );
};

export default Registration;

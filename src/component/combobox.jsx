import React, { useState } from "react";

const Register = () => {
  const data = {
    Gujarat: ["Surat", "Ahmedabad", "Vadodara", "Rajkot"],
    Maharashtra: ["Mumbai", "Pune", "Nagpur"],
    Rajasthan: ["Jaipur", "Udaipur", "Jodhpur"]
  };

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    state: "",
    city: ""
  });

  const [cityList, setCityList] = useState([]);

  // Handle all inputs
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // State Change → Update City list
  const handleStateChange = (e) => {
    const selectedState = e.target.value;

    setForm({ ...form, state: selectedState, city: "" });

    setCityList(data[selectedState] || []);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", form);
    alert("Registered Successfully!");
  };

  return (
    <div style={{ width: "300px", margin: "auto" }}>
      <h2>Register</h2>

      <form onSubmit={handleSubmit}>

        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
        />

        <br /><br />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />

        <br /><br />

        <label>Phone:</label>
        <input
          type="text"
          name="phone"
          value={form.phone}
          onChange={handleChange}
        />

        <br /><br />

        <label>Password:</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />

        <br /><br />

        {/* STATE DROPDOWN */}
        <label>Select State:</label>
        <select name="state" value={form.state} onChange={handleStateChange}>
          <option value="">-- Choose State --</option>
          {Object.keys(data).map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>

        <br /><br />

        {/* CITY DROPDOWN */}
        <label>Select City:</label>
        <select
          name="city"
          value={form.city}
          onChange={handleChange}
          disabled={!form.state}
        >
          <option value="">-- Choose City --</option>
          {cityList.map((c, i) => (
            <option key={i} value={c}>
              {c}
            </option>
            
          ))}
        </select>

        <br /><br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;

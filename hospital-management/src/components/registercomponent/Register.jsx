import './Register.css';
import { useState } from 'react';
import axios from 'axios';
import { __userapiurl } from '../../API_URL.jsx';

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [gender, setGender] = useState("");
  const [output, setOutput] = useState("");

  const handleSubmit = () => {
    const userDetails = { name, email, mobile, address, city, gender };

    axios.post(__userapiurl + "save", userDetails)
      .then(() => {
        setName(""); setEmail(""); setMobile(""); 
        setAddress(""); setCity(""); setGender("");
        setOutput("User registered successfully!");
      })
      .catch(() => {
        setOutput("User registration failed");
      });
  };

  return (
    <>
      {/* Register Start */}
      <div className="container py-5 bg-black text-light" style={{ minHeight: "100vh" }}>
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6">

            {output && 
              <div className="alert alert-success text-center">
                {output}
              </div>
            }

            <h2 className="text-center mb-4 text-white">Register Here</h2>

            <form>

              <div className="mb-3">
                <input
                  type="text"
                  className="form-control form-control-sm"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <input
                  type="email"
                  className="form-control form-control-sm"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <input
                  type="text"
                  className="form-control form-control-sm"
                  placeholder="Mobile"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <textarea
                  className="form-control form-control-sm"
                  rows="3"
                  placeholder="Address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                ></textarea>
              </div>

              <div className="mb-3">
                <select
                  className="form-select form-select-sm"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                >
                  <option value="">--Select City--</option>
                  <optgroup label="Madhya Pradesh">
                    <option>Indore</option>
                    <option>Bhopal</option>
                    <option>Ujjain</option>
                  </optgroup>
                  <optgroup label="Maharashtra">
                    <option>Mumbai</option>
                    <option>Pune</option>
                    <option>Nasik</option>
                  </optgroup>
                </select>
              </div>

              <div className="mb-3">
                <label className="me-3">
                  <input
                    type="radio"
                    className="me-1"
                    value="male"
                    name="gender"
                    onChange={(e) => setGender(e.target.value)}
                  /> Male
                </label>
                <label>
                  <input
                    type="radio"
                    className="me-1"
                    value="female"
                    name="gender"
                    onChange={(e) => setGender(e.target.value)}
                  /> Female
                </label>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-sm w-100"
                onClick={handleSubmit}
              >
                Submit
              </button>

            </form>
          </div>
        </div>
      </div>
      {/* Register End */}
    </>
  );
}

export default Register;

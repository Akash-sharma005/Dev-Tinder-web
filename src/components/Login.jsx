import axios from "axios";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constant";

const Login = () => {
  const [emailId, setEmailId] = useState("Virat@gmail.com");
  const [password, setPassword] = useState("Virat@123");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLoginButton = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        {
          emailId,
          password,
        },
        { withCredentials: true },
      );
      dispatch(addUser(res.data));
      return navigate("/");
    } catch (err) {
      setError(err?.response?.data || "Something went wrong")
    }
  };

  return (
    <div className="flex justify-center">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 my-20">
        <h1 className="fieldset-legend text-2xl justify-center">Login</h1>
        <div className="my-2">
          <label className="label mb-2 text-sm px-0.5">Email ID</label>
          <input
            type="text"
            value={emailId}
            onChange={(e) => setEmailId(e.target.value)}
            className="input py-4"
          />
        </div>

        <div className="my-4">
          <label className="label mb-1 text-sm px-0.5">Password</label>
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input py-4 "
          />
        </div>
        <p className="text-red-500 text-sm">{error}</p>
        <button
          className="btn btn-primary mt-5 cursor-pointer"
          onClick={handleLoginButton}
        >
          Login
        </button>
      </fieldset>
    </div>
  );
};

export default Login;

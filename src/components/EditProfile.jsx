import React, { useState } from "react";
import UserCard from "./UserCard";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const EditProfile = ({ user }) => {
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [age, setAge] = useState(user.age || "");
  const [about, setAbout] = useState(user.about || "");
  const [gender, setGender] = useState(user.gender || "");
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl);
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const [showToast, setShowToast] = useState(false);

  const saveProfile = async () => {
    //clear errors
    setError("");
    try {
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        {
          firstName,
          lastName,
          age,
          gender,
          about,
          photoUrl,
        },
        { withCredentials: true },
      );
      dispatch(addUser(res?.data?.data));
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
      }, 2000);
    } catch (err) {
      setError(err.response.data);
    }
  };

  return (
    <>
      <div className="flex justify-center my-10 items-stretch gap-10 flex-wrap">
        <div className="flex justify-center">
          <fieldset className="fieldset bg-base-300 rounded-2xl p-6 w-[380px] shadow-xl">
            <h1 className="fieldset-legend text-2xl justify-center">
              Edit Profile
            </h1>
            <div className="my-2">
              <label className="label mb-2 text-sm px-0.5">First Name: </label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="input py-4 focus:outline-none focus:ring-0 focus:border-transparent rounded-lg"
              />
            </div>

            <div className="my-2">
              <label className="label mb-2 text-sm px-0.5">Last Name: </label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="input py-4 focus:outline-none focus:ring-0 focus:border-transparent rounded-lg"
              />
            </div>
            <div className="my-2">
              <label className="label mb-2 text-sm px-0.5">Photo URL: </label>
              <input
                type="text"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                className="input py-4 focus:outline-none focus:ring-0 focus:border-transparent rounded-lg"
              />
            </div>

            <div className="my-2">
              <label className="label mb-2 text-sm px-0.5">Age: </label>
              <input
                type="text"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="input py-4 focus:outline-none focus:ring-0 focus:border-transparent rounded-lg"
              />
            </div>
            <div className="my-2">
              <label className="label mb-2 text-sm px-0.5">Gender: </label>
              <input
                type="text"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="input py-4 focus:outline-none focus:ring-0 focus:border-transparent rounded-lg"
              />
            </div>
            <div className="my-2">
              <label className="label mb-2 text-sm px-0.5">About: </label>
              {/* <input
                type="text"
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                className="input py-4 focus:outline-none focus:ring-0 focus:border-transparent rounded-lg"
              /> */}
              <textarea class="textarea rounded-lg" placeholder="About" value={about} onChange={(e)=>setAbout(e.target.value)}></textarea>
            </div>
            <p className="text-red-500 text-sm">{error}</p>
            <button
              className="btn btn-primary mt-6 cursor-pointer my-2"
              onClick={saveProfile}
            >
              Save Profile
            </button>
          </fieldset>
        </div>
        <div className="w-[380px] flex">
          <UserCard
            user={{ firstName, lastName, age, gender, about, photoUrl }}
          />
        </div>
        {showToast && (
          <div class="toast toast-top toast-center">
            <div class="alert alert-success">
              <span>Profile saved successfully</span>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default EditProfile;

import axios from "axios";
import React from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "../utils/feedSlice";

const UserCard = ({ user }) => {
  if (!user) return null;
  const { _id, firstName, lastName, photoUrl, age, gender, about } = user;
  const dispatch = useDispatch();

  const handleSendRequest = async (status, userId) => {
    dispatch(removeUserFromFeed(userId));

    try {
      const res = await axios.post(
        BASE_URL + "/request/send/" + status + "/" + userId,
        {},
        { withCredentials: true },
      );
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <div className="card bg-base-300 w-[380px] h-full shadow-2xl rounded-2xl">
      <figure>
        <img
          src={photoUrl}
          alt="photo"
          className="w-full h-80  rounded-t-2xl"
        />
      </figure>

      <div className="card-body flex flex-col">
        <h2 className="card-title text-2xl">{firstName + " " + lastName}</h2>

        <p>{age + ", " + gender}</p>

        <p className="mt-4 overflow-hidden line-clamp-5">{about}</p>

        <div className="card-actions justify-center mt-auto pt-6">
          <button
            className="btn btn-primary"
            onClick={() => handleSendRequest("ignored", _id)}
          >
            Ignore
          </button>

          <button
            className="btn btn-secondary"
            onClick={() => handleSendRequest("interested", _id)}
          >
            Interested
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;

import React from "react";

const UserCard = ({ user }) => {

  const {
    firstName,
    lastName,
    photoUrl,
    age,
    gender,
    about
  } = user;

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

        <h2 className="card-title text-2xl">
          {firstName + " " + lastName}
        </h2>

        <p>
          {age + ", " + gender}
        </p>

        <p className="mt-4 overflow-hidden line-clamp-5">
          {about}
        </p>

        <div className="card-actions justify-center mt-auto pt-6">

          <button className="btn btn-primary">
            Ignore
          </button>

          <button className="btn btn-secondary">
            Interested
          </button>

        </div>

      </div>

    </div>
  );
};

export default UserCard;
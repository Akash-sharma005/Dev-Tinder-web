import React from "react";

const UserCard = ({ user }) => {
  const { firstName, lastName, photoUrl, age, gender, about } = user;
  console.log(user)
 
  return (
    <div class="card bg-base-300 w-83 shadow-2xl">
      <figure>
        <img
          src={photoUrl}
          alt="Shoes"
          className="w-xl h-72"
        />
      </figure>
      <div class="card-body mt-3">
        <h2 class="card-title">{firstName + " " + lastName}</h2>
        <p>
         {about}
        </p>
        <div class="card-actions justify-center my-4">
          <button class="btn btn-primary">Ignore</button>
          <button class="btn btn-secondary">Interested</button>

        </div>
      </div>
    </div>
  );
};

export default UserCard;

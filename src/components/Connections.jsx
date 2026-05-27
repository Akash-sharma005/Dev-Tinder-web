import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/userSlice";
import { addConnections } from "../utils/connectionSlice";

const Connections = () => {
  const connections = useSelector((store) => store.connections);
  const dispatch = useDispatch();
  const fetchConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/requests/connections", {
        withCredentials: true,
      });
      dispatch(addConnections(res.data.data));
    } catch (err) {
      if (err.response?.data?.message === "Connection not found..") {
        dispatch(addConnections([]));
      }
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  if (!connections) {
    return;
  }
  if (connections.length === 0) return <h1>No Conections Found</h1>;
  return (
    connections && (
      <div className=" text-center my-10">
        <h1 className="text-bold text-3xl text-white">Connections</h1>
        {connections.map((connection) => {
          const { _id, firstName, lastName, photoUrl, age, gender, about } =
            connection;
          return (
            <div
              key={_id}
              className="m-4 p-4 rounded-xl bg-base-300 flex gap-5 max-w-1/2 mx-auto"
            >
              <div className="mt-3.5">
                <img
                  alt="photo"
                  className="w-20 h-20 rounded-full"
                  src={photoUrl}
                />
              </div>
              <div className="text-left m-4">
                <h2 className="font-bold text-lg">
                  {firstName + " " + lastName}
                </h2>
                {age && gender && <p>{age + ", " + gender}</p>}
                <h2>{about}</h2>
              </div>
            </div>
          );
        })}
      </div>
    )
  );
};

export default Connections;

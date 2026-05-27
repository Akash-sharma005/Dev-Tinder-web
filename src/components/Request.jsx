import axios from "axios";
import React, { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addRequest, removeRequest } from "../utils/requestSlice";

const Request = () => {
  const requests = useSelector((store) => store.requests);
  const dispatch = useDispatch();
  const [showButton,setShowButton]=useState(true)

  const reviewRequest = async (status, _id) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/review/" + status + "/" + _id,{},
        { withCredentials: true },
      );
      dispatch(removeRequest(_id))
    } catch (err) {
      console.error(err.message);
    }
  };

  const fetchRequests = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/requests/received", {
        withCredentials: true,
      });
      dispatch(addRequest(res.data.data));
    } catch (err) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  if (requests.length === 0) return <h1 className="flex justify-center my-10">No Requests Found</h1>;
  return (
    requests && (
      <div className=" text-center my-10">
        <h1 className="text-bold text-3xl text-white">Connections Requests</h1>
        {requests.map((request) => {
          const { _id, firstName, lastName, photoUrl, age, gender, about } =
            request.fromUserId;
          return (
            <div
              key={_id}
              className="m-4 p-4 rounded-xl bg-base-300 flex gap-5 max-w-4xl mx-auto justify-between items-center"
            >
              <div className="mt-2 ">
                <img
                  alt="photo"
                  className="w-20 h-20 rounded-full"
                  src={photoUrl}
                />
              </div>
              <div className="text-left m-3">
                <h2 className="font-bold text-lg">
                  {firstName + " " + lastName}
                </h2>
                {age && gender && <p>{age + ", " + gender}</p>}
                <h2 className="text-left line-clamp-3 max-w-md wrap-break-word">
                  {about}
                </h2>
              </div>
              <div cl>
                <button className="btn btn-secondary m-10 " onClick={()=> reviewRequest("accepted",request._id)}>Accept</button>
                <button className="btn btn-primary " onClick={()=> reviewRequest("rejected",request._id)}>Reject</button>
              </div>
            </div>
          );
        })}
      </div>
    )
  );
};

export default Request;

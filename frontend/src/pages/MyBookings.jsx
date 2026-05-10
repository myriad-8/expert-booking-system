import { useState } from "react";
import API from "../services/api";

function MyBookings() {

  const [email, setEmail] =
    useState("");

  const [bookings, setBookings] =
    useState([]);

  const fetchBookings = async () => {

    try {

      const res = await API.get(
        `/bookings?email=${email}`
      );

      setBookings(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
      }}
    >

      <h1>My Bookings</h1>

      <input
        placeholder="Enter Email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <button
        onClick={fetchBookings}
        style={{
          marginLeft: "10px",
        }}
      >
        Search
      </button>

      <hr />

      {bookings.map((booking) => (

        <div
          key={booking._id}
          style={{
            border:
              "1px solid gray",
            padding: "10px",
            marginTop: "10px",
          }}
        >

          <h3>
            {
              booking.expertId?.name
            }
          </h3>

          <p>
            Date:
            {booking.date}
          </p>

          <p>
            Slot:
            {booking.slot}
          </p>

          <p>
            Status:
            {booking.status}
          </p>

        </div>

      ))}

    </div>
  );
}

export default MyBookings;
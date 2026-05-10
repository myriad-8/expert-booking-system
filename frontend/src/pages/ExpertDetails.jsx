import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function ExpertDetails() {

  const { id } = useParams();

  const [expert, setExpert] = useState(null);

  const [bookedSlots, setBookedSlots] =
    useState([]);

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      phone: "",
      notes: "",
    });

  useEffect(() => {

    fetchExpert();
    fetchBookings();

    socket.on("slotBooked", () => {
      fetchBookings();
    });

    return () => {
      socket.off("slotBooked");
    };

  }, []);

  const fetchExpert = async () => {

    const res = await API.get(
      `/experts/${id}`
    );

    setExpert(res.data);
  };

  const fetchBookings = async () => {

    const res = await API.get(
      "/bookings"
    );

    setBookedSlots(
      res.data.map(
        (booking) =>
          booking.date + booking.slot
      )
    );
  };

  const handleBooking = async (
    date,
    slot
  ) => {

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone
    ) {

      alert("Fill all fields");
      return;
    }

    try {

      await API.post("/bookings", {
        expertId: id,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        notes: formData.notes,
        date,
        slot,
      });

      alert("Booking Successful");

    } catch (error) {

      alert(
        error.response?.data?.message
      );
    }
  };

  if (!expert)
    return <h1>Loading...</h1>;

  return (
    <div
      style={{
        padding: "20px",
      }}
    >

      <h1>{expert.name}</h1>

      <p>
        Category: {expert.category}
      </p>

      <p>
        Experience:
        {expert.experience} years
      </p>

      <p>
        Rating: {expert.rating}
      </p>

      <hr />

      <h2>Booking Form</h2>

      <input
        placeholder="Name"
        value={formData.name}
        onChange={(e) =>
          setFormData({
            ...formData,
            name: e.target.value,
          })
        }
      />

      <br /><br />

      <input
        placeholder="Email"
        value={formData.email}
        onChange={(e) =>
          setFormData({
            ...formData,
            email: e.target.value,
          })
        }
      />

      <br /><br />

      <input
        placeholder="Phone"
        value={formData.phone}
        onChange={(e) =>
          setFormData({
            ...formData,
            phone: e.target.value,
          })
        }
      />

      <br /><br />

      <textarea
        placeholder="Notes"
        value={formData.notes}
        onChange={(e) =>
          setFormData({
            ...formData,
            notes: e.target.value,
          })
        }
      />

      <hr />

      <h2>
        Available Slots
      </h2>

      {expert.availableSlots.map(
        (item, index) => (

          <div key={index}>

            <h3>{item.date}</h3>

            {item.slots.map(
              (slot, idx) => {

                const isBooked =
                  bookedSlots.includes(
                    item.date + slot
                  );

                return (

                  <button
                    key={idx}
                    disabled={isBooked}
                    onClick={() =>
                      handleBooking(
                        item.date,
                        slot
                      )
                    }
                    style={{
                      margin: "5px",
                      padding: "10px",
                      border: "none",
                      color: "white",
                      backgroundColor:
                        isBooked
                          ? "gray"
                          : "green",
                      cursor:
                        isBooked
                          ? "not-allowed"
                          : "pointer",
                    }}
                  >

                    {slot}

                    {isBooked &&
                      " (Booked)"}

                  </button>

                );
              }
            )}

          </div>

        )
      )}

    </div>
  );
}

export default ExpertDetails;
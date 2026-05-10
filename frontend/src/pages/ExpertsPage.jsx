import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function ExpertsPage() {

  const [experts, setExperts] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [page, setPage] =
    useState(1);

  useEffect(() => {

    fetchExperts();

  }, [search, category, page]);

  const fetchExperts = async () => {

    try {

      const res = await API.get(
        `/experts?page=${page}&search=${search}&category=${category}`
      );

      setExperts(res.data);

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

      <h1>
        Expert Booking System
      </h1>

      <Link to="/bookings">
        My Bookings
      </Link>

      <hr />

      <input
        placeholder="Search Expert"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        style={{
          padding: "10px",
          marginRight: "10px",
        }}
      />

      <select
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
        style={{
          padding: "10px",
        }}
      >

        <option value="">
          All Categories
        </option>

        <option value="Fitness">
          Fitness
        </option>

        <option value="Career">
          Career
        </option>

        <option value="Coding">
          Coding
        </option>

        <option value="Yoga">
          Yoga
        </option>

      </select>

      <hr />

      {experts.length === 0 ? (

        <h2>No Experts Found</h2>

      ) : (

        experts.map((expert) => (

          <div
            key={expert._id}
            style={{
              border:
                "1px solid gray",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "10px",
            }}
          >

            <h2>
              {expert.name}
            </h2>

            <p>
              Category:
              {expert.category}
            </p>

            <p>
              Experience:
              {expert.experience}
              years
            </p>

            <p>
              Rating:
              {expert.rating}
            </p>

            <Link
              to={`/expert/${expert._id}`}
            >
              View Details
            </Link>

          </div>

        ))

      )}

      <div>

        <button
          disabled={page === 1}
          onClick={() =>
            setPage(page - 1)
          }
          style={{
            marginRight: "10px",
          }}
        >
          Previous
        </button>

        <button
          onClick={() =>
            setPage(page + 1)
          }
        >
          Next
        </button>

      </div>

    </div>

  );
}

export default ExpertsPage;
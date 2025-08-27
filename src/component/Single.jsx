import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const Single = () => {
  const { id } = useParams();
  const [singleMovie, setSingleMovie] = useState(null);
  const [error, setError] = useState(false);

  const getSingleData = async () => {
    try {
      const { data } = await axios.get(
        `http://www.omdbapi.com/?apikey=a1383fe6&i=${id}`
      );
      if (data?.Response === "True") {
        setSingleMovie(data);
      } else {
        setError(true);
      }
    } catch (err) {
      console.error("Error fetching movie details:", err);
      setError(true);
    }
  };

  useEffect(() => {
    getSingleData();
  }, [id]);

  if (error) {
    return <h2 className="text-center text-danger">Movie not found!</h2>;
  }

  if (!singleMovie) {
    return <h2 className="text-center text-light">Loading...</h2>;
  }

  return (
    <div className="container-fluid">
      <div className="row px-4 py-4">
        <div className="col-md-4">
          <img
            src={singleMovie.Poster}
            alt={singleMovie.Title}
            className="img-fluid single-poster"
          />
        </div>

        <div className="col-md-8 text-light">
          <h2>{singleMovie.Title}</h2>

          <div className="mt-3">
            <p className="text-gray fs-5 m-0">⭐ Rating:</p>
            <p className="m-0 text-warning fs-6">{singleMovie.imdbRating}</p>
          </div>

          <div className="mt-3">
            <p className="text-gray fs-5 m-0">🏆 Awards:</p>
            <p className="m-0 text-light">{singleMovie.Awards}</p>
          </div>

          <div className="mt-3">
            <p className="text-gray fs-5 m-0">🌍 Country:</p>
            <p className="m-0 text-light">{singleMovie.Country}</p>
          </div>

          <div className="mt-3">
            <p className="text-gray fs-5 m-0">🗣 Language:</p>
            <p className="m-0 text-light">{singleMovie.Language}</p>
          </div>

          <div className="mt-3">
            <p className="text-gray fs-5 m-0">👥 Actors:</p>
            <p className="m-0 text-light">{singleMovie.Actors}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Single;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";

const Home = () => {
  const [movieAllData, setMovieAllData] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("avengers");
  const [isDataAvailable, setIsDataAvailable] = useState(true);

  const getMovieData = async () => {
    try {
      const { data } = await axios.get(
        `http://www.omdbapi.com/?apikey=a1383fe6&s=${searchKeyword}`
      );

      console.log("Fetched data:", data);

      if (data?.Response === "True") {
        setMovieAllData(data.Search);
        setIsDataAvailable(true);
      } else {
        setMovieAllData([]);
        setIsDataAvailable(false);
      }
    } catch (error) {
      console.error("Failed to fetch movies:", error);
      setMovieAllData([]);
      setIsDataAvailable(false);
    }
  };

  useEffect(() => {
    getMovieData();
  }, [searchKeyword]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSearch = () => {
    setSearchKeyword(inputValue);
  };

  const staticMovies = [
    {
      title: "Movie Title 1",
      image:
        "https://m.media-amazon.com/images/M/MV5BMTg4MDk1ODExN15BMl5BanBnXkFtZTgwNzIyNjg3MDE@._V1_SX300.jpg",
    },
  ];

  return (
    <div className="container-fluid">
      {/* Hero Section */}
      <div className="row px-6">
        <div className="col-6 d-flex flex-column gap-4">
          <div>
            <h1 className="text-light heading">
              Watch Here Your Favourite Rahul Sahani.
            </h1>
            <p className="text-light">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed
              impedit laudantium vero! Quidem fuga placeat aliquid maiores odio
              beatae quibusdam numquam accusantium iste nam voluptatibus cumque,
              fugit eaque aperiam impedit.
            </p>
          </div>
          <div className="d-flex gap-2 mt-3">
            <input
              type="text"
              className="input-field w-75 border-0 rounded px-3"
              placeholder="Search Your Favourite...."
              value={inputValue}
              onChange={handleInputChange}
            />
            <button
              className="input-field w-25 border-0 search-button"
              onClick={handleSearch}
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* OMDB Movie Cards */}
      <div className="row px-4 mt-5 row-gap-4">
        {isDataAvailable && movieAllData.length > 0 ? (
          movieAllData.map((movie, index) => (
            <div className="col-2" key={index}>
              <NavLink to={`/single/${movie.imdbID}`}>
                <div className="card-bg">
                  <img
                    src={movie.Poster}
                    alt={movie.Title}
                    className="Movie-card"
                  />
                </div>
              </NavLink>
              <div>
                <p className="text-light fs-5 text-center m-0">{movie.Title}</p>
              </div>
            </div>
          ))
        ) : (
          <h1 className="fe-1 text-center text-light">No Result Found</h1>
        )}
      </div>

      {/* Static Movie Cards */}
      <div className="row px-4 mt-5">
        {staticMovies.map((movie, index) => (
          <div className="col-2" key={index}>
            <NavLink
              className="text-decoration-none"
              to={`/single/static-${index}`}
            >
              <div className="card-bg">
                <img
                  src={movie.image}
                  alt="Movie-card"
                  className="Movie-card"
                />
              </div>
            </NavLink>
            <div>
              <p className="text-light fs-5 text-center m-0">{movie.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;

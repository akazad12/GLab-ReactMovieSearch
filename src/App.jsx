import { useState, useEffect } from "react";

import "./App.css";

// Import our components
import MovieDisplay from "./components/MovieDisplay";
import Form from "./components/Form";

export default function App() {
  const apiKey = "502ce5ef";
  const [movie, setMovie] = useState(null);

  //Function to get moviesf
  const getMovie = async (searchTerm) => {
    //Make fetch request and store the response
    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${apiKey}&t=${searchTerm}`,
      );

      //Parse JSON response into a JavaScript object
      const data = await response.json();
      //Set the Movie state to the recieved data
      setMovie(data);
    } catch (e) {
      console.error(e);
    }}
    //This will run on the first render but not on subsequen6t renders
    useEffect(() => {
      getMovie("Clue");
    },[]);
    return (
      <div className="App">
        <Form moviesearch={getMovie} />
        <MovieDisplay movie={movie} />
      </div>
    );
  
}

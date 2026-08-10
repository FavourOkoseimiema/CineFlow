import { useState, useEffect } from "react"

function MovieList(){
const [movies, setMovies]=useState([]);

useEffect(() => {console.log("useEffect is running")}, [])
return(
    <h1>List of Movies</h1>
)
}
export default MovieList
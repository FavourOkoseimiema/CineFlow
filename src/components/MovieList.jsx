import { useState, useEffect } from "react"

function MovieList(){
const [movies, setMovies]=useState([]);

useEffect(() => {
    const token = import.meta.env.VITE_TMDB_ACCESS_TOKEN
    const url= "https://api.themoviedb.org/3/movie/popular" 

async function getMovies() {
   const response= await fetch(url, {
 headers:{
    Authorization:`Bearer ${token}`
 }
})
const data = await response.json()
console.log(data)
getMovies()
}}, []) 
return(
    <h1>List of Movies</h1>
)
}
export default MovieList
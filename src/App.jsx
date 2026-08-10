import Navbar from "./components/Navbar"
import MovieList from "./components/MovieList";
import { useState } from "react"
function App(){
  const [category, setCategory] = useState("popular");
  const [searchQuery, setSearchQuery] = useState("")
  return(<>
    <Navbar 
    category= {category}
    setCategory={setCategory}
    // searchQuery={searchQuery}
    setSearchQuery={setSearchQuery}
    />
    <h1>CineFlow</h1>

    <MovieList/>
  </>)
}

export default App
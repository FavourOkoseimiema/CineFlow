import { useState  } from "react"

function Navbar(props){
    const {category, setCategory, setSearchQuery}=props
    const [search, setSearch] = useState("")
    return (
        <nav>
            <h1>CineFlow</h1>
            <a href="#home">Home</a>
            <a href="#movies" onClick={() => {
                setCategory("movies")
            }}>Movies</a>
            <a href="#shows" onClick={() =>{
                setCategory("tv")
            }}>TV Shows</a>
            <input type="search" placeholder="Search for the lates movies"
            value={search}
            onKeyDown={(e) => {
                if (e.key === "Enter"){
                setSearchQuery(search)
                }
            }}
            onChange={(e) =>{
                setSearch(e.target.value)
            }}/>
            {category}
        </nav>
    )
}
export default Navbar  
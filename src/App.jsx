import React, { useState, useEffect} from 'react'
import "./App.css"
import mockMovies  from './second project api data/mockMovies'
import MovieCard from './components/MovieCard'
import MovieModel from './components/MovieModel'
import Header from './components/Header'

const MOVIES_INITIAL = 20
const MOVIES_PER_LOAD = 10

const App = () => {
  const [movies, setMovies] = useState([]);
  const [ visiblecount, setVisibleCount] = useState(MOVIES_INITIAL)
  const[modelMovie, setModelMovie] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortYear, setSortYear] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
    console.log(darkMode);

  useEffect(() => {
   // eslint-disable-next-line react-hooks/set-state-in-effect
   setMovies(mockMovies);
  }, [])


  const handleMoreMovies = () => {
    setVisibleCount((prev)=> prev + MOVIES_PER_LOAD)
  };

  const filterMovies = movies.filter((movie) => movie.title.toLowerCase().includes(searchTerm.toLowerCase()));
  
  if(sortYear === "asc"){
    filterMovies.sort((a, b) => a.year - b.year);
  }else if(sortYear === "desc"){
    filterMovies.sort((a,b)=> b.year - a.year);
  }

  const displayMovies = filterMovies.slice(0,visiblecount);
  

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Header searchTerm={searchTerm} 
      setSearchTerm={setSearchTerm}
       sortYear={sortYear}
        setSortYear={setSortYear}
        darkMode={darkMode}
        setDarkMode={setDarkMode}/>
      <div className='movie-list'>
     {
      displayMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie}
           openModel={setModelMovie}/>
      ))
     }
        </div>
{
  visiblecount < movies.length && (
     <div className='load-more-container'>
          <button onClick={handleMoreMovies} className='load-more-btn' >Show More</button>
        </div>
  )
}
{
  modelMovie && (
<MovieModel movie={modelMovie} closeModel = {() =>setModelMovie(null)}/>
  )
}
       
    </div>
  )
}

export default App

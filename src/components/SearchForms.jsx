import { useNavigate } from "react-router-dom"; // hook para poder redirecionar o  usuario dentro do cod. do componente
import { useState } from "react";


const SearchForms = () => {

  const navigate = useNavigate()
  const [query, setQuery] = useState()

  const handleSubmit = (e) => {
    e.preventDefault();

    navigate("/search?q=" + query);
  }


  return (
    <form onSubmit={handleSubmit}>
      <input type="text" onChange={(e) =>  setQuery(e.target.value) } />
      <input type="submit" value="Buscar" />
    </form>
  )
}

export default SearchForms
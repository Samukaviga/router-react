import { useSearchParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";

const Search = () => {

    const [searchParams] = useSearchParams()
    const url = "http://localhost:3000/products?" + searchParams;

    const { data: items, loading, error } = useFetch(url);

    console.log(items)

    return (
        <div>
           <h1>Resultados disponiveis</h1>
           {error && <p>Algo deu errado...</p> }
           {loading && <p>Carregando...</p> }
        

            {!loading &&
            <ul>
                {items && items.map((item) => (
                    <li key={item.id} >
                        <h3 className='product-title'>{item.name}</h3>
                        <p className='product-price'>Preço: <span className='product-price-number'>R${item.price}</span> </p>
                        <Link to={`/product/${item.id}`}>Detalhes</Link>
                    </li>))}
            </ul>}
            
        </div>
    )
}

export default Search
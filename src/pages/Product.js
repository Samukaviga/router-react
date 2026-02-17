import { Link, useParams } from "react-router-dom"
import { useFetch } from "../hooks/useFetch";


const Product = () => {

    // useParams, conseguimos captar algum parametro que venha da URL, nesse caso o ID definido em Route
    const { id } = useParams();
    //const [product, setProduct] = useState([]);
    const url = `http://localhost:3000/products/${id}`;

    const { data: product, loading, error } = useFetch(url);



    return (
        <>

            {error && <p>Ocorreu um erro...</p>}

            {loading && <p>Carregando dados...</p>}

            {product && (
                <div>
                    <h2>{product.name}</h2>
                    <p>R${product.price}</p>
                    <Link to={`/product/${product.id}/info`}>Mais informações</Link>
                </div>
            )
            }

        </>
    )
}

export default Product
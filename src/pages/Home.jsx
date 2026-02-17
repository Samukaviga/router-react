import './Home.css'

//import { Link } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import { Link } from 'react-router-dom';


const Home = () => {
  // Carregamento dos dados

  const url = 'http://localhost:3000/products';

  // Renomeando para items
  const { data: items, error, loading } = useFetch(url);

  //console.log(items)


  return (
    <div className='products'>
      <h1>Produtos</h1>

      {error && <p className='error' >Erro ao carregar os dados</p>}

      {loading && <p className='loading' >Carregando os produtos...</p>}

      {/* Enquanto o loading nao for true ele vai exibir a <ul> */}
      {!loading &&
        <ul>
          {items && items.map((item) => (
            <li key={item.id} > 
              <h3 className='product-title'>{item.name}</h3> 
              <p className='product-price'>Preço: <span className='product-price-number'>R${item.price}</span> </p> 
              <Link to={`/product/${item.id}`}>Detalhes</Link>
            </li>))}
        </ul>
      }

    </div>
  )
}

export default Home
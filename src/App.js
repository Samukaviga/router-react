import './App.css';

// 1 - config react router
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import { About } from './pages/About';
import NavBar from './components/NavBar';
import Product from './pages/Product';
import Info from './pages/Info';
import NotFound from './pages/NotFound';
import SearchForms from './components/SearchForms';
import Search from './pages/Search';



function App() {
  return (
    <div className="App">
      <h1>React Router</h1>
      <BrowserRouter> {/* Todos elementos do React Router colocar dentro desse elemento */ }
        <NavBar />
        {/* Search Params */}
        <SearchForms />

        {/* Elementos que estao fora do Routes serão repetidos em todas as paginas */}
        <Routes>  
          {/* Aqui são os elementos que sempre irão mudar */}
          <Route path="/" element={<Home />} /> 
          <Route path='/about' element={<About />} /> 
          <Route path="/product/:id" element={ <Product /> }/>
          <Route path="/product/:id/info" element={<Info />} /> 
          {/*Search Params */}
          <Route path="/search" element={<Search />} />
          {/* Redirect com Navigate */}
          <Route path="/company" element={<Navigate to="/about"/>} />

          {/* No Match Route */}
          <Route path="*" element={ <NotFound /> } />
        </Routes>
      </BrowserRouter>
    </div>    
  );
}

export default App;

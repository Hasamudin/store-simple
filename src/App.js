
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Shop } from './pages/shop/Shop';
import {Nav} from "./components/nav"

import { Card } from 'react-bootstrap';
import { CardPage } from './pages/cart/CardPage';
import { ShopContextProvider } from './context/shopContext';



function App() {
  return (
    <div className="App">
      <ShopContextProvider>
        <Router>
          <Nav/>
          <Routes>
            <Route path='/' element={<Shop/>}/>
            <Route path='/card' element={<CardPage/>}/>
            
          </Routes>
        </Router>
      </ShopContextProvider>
    </div>
  );
}

export default App;

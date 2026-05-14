import { Link, Route, Routes } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import About from './pages/About.jsx';

function App() {
  return (
    <div className="app">
      <header className="header">
        <h2>Mini Products App</h2>
        <nav>
          <Link to="/">Главная</Link>
          <Link to="/products">Товары</Link>
          <Link to="/about">О проекте</Link>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

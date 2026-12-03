import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import AutorList from './components/AutorList';
import AutorForm from './components/AutorForm';
// DEV 2: descomente quando criar os componentes de livros
// import LivroList from './components/LivroList';
// import LivroForm from './components/LivroForm';

function App() {
  return (
    <BrowserRouter>
      <nav className="menu">
        <strong>Biblioteca Web</strong>
        <Link to="/autores">Autores</Link>
        <Link to="/livros">Livros</Link>
      </nav>
      <main className="conteudo">
        <Routes>
          <Route path="/" element={<AutorList />} />
          <Route path="/autores" element={<AutorList />} />
          <Route path="/autores/novo" element={<AutorForm />} />
          <Route path="/autores/editar/:id" element={<AutorForm />} />
          {/* DEV 2: rotas de livros
          <Route path="/livros" element={<LivroList />} />
          <Route path="/livros/novo" element={<LivroForm />} />
          <Route path="/livros/editar/:id" element={<LivroForm />} /> */}
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;

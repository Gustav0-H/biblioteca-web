import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { livroService } from '../services/api';

function LivroList() {
  const [livros, setLivros] = useState([]);
  const [erro, setErro] = useState('');

  const carregar = () => {
    livroService.listar()
      .then((res) => setLivros(res.data))
      .catch(() => setErro('Não foi possível carregar os livros.'));
  };

  useEffect(carregar, []);

  const excluir = (id) => {
    if (!window.confirm('Deseja excluir este livro?')) return;
    livroService.deletar(id)
      .then(carregar)
      .catch(() => setErro('Não foi possível excluir o livro.'));
  };

  return (
    <div>
      <h2>Livros</h2>
      <Link to="/livros/novo" className="btn btn-primary">Novo livro</Link>
      {erro && <p className="erro">{erro}</p>}

      {livros.length === 0 ? (
        <p>Nenhum livro cadastrado. Clique em "Novo livro" para começar.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Título</th>
              <th>Autor</th>
              <th>Ano</th>
              <th>Gênero</th>
              <th>ISBN</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {livros.map((l) => (
              <tr key={l.id}>
                <td>{l.titulo}</td>
                <td>{l.autor ? l.autor.nome : '-'}</td>
                <td>{l.anoPublicacao || '-'}</td>
                <td>{l.genero || '-'}</td>
                <td>{l.isbn || '-'}</td>
                <td>
                  <Link to={`/livros/editar/${l.id}`} className="btn">Editar</Link>{' '}
                  <button className="btn btn-danger" onClick={() => excluir(l.id)}>Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default LivroList;

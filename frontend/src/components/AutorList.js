import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { autorService } from '../services/api';

function AutorList() {
  const [autores, setAutores] = useState([]);
  const [erro, setErro] = useState('');

  const carregar = () => {
    autorService.listar()
      .then((res) => setAutores(res.data))
      .catch(() => setErro('Não foi possível carregar os autores.'));
  };

  useEffect(carregar, []);

  const excluir = (id) => {
    if (!window.confirm('Deseja excluir este autor?')) return;
    autorService.deletar(id)
      .then(carregar)
      .catch(() => setErro('Não foi possível excluir. O autor pode ter livros cadastrados: exclua os livros antes.'));
  };

  const formatarData = (data) => {
    if (!data) return '-';
    const [a, m, d] = data.split('-');
    return `${d}/${m}/${a}`;
  };

  return (
    <div>
      <h2>Autores</h2>
      <Link to="/autores/novo" className="btn btn-primary">Novo autor</Link>
      {erro && <p className="erro">{erro}</p>}

      {autores.length === 0 ? (
        <p>Nenhum autor cadastrado. Clique em "Novo autor" para começar.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Nacionalidade</th>
              <th>Nascimento</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {autores.map((a) => (
              <tr key={a.id}>
                <td>{a.nome}</td>
                <td>{a.nacionalidade || '-'}</td>
                <td>{formatarData(a.dataNascimento)}</td>
                <td>
                  <Link to={`/autores/editar/${a.id}`} className="btn">Editar</Link>{' '}
                  <button className="btn btn-danger" onClick={() => excluir(a.id)}>Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AutorList;

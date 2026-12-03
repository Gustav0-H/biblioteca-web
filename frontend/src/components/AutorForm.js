import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { autorService } from '../services/api';

function AutorForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [autor, setAutor] = useState({ nome: '', nacionalidade: '', dataNascimento: '' });
  const [erro, setErro] = useState('');

  useEffect(() => {
    if (id) {
      autorService.buscar(id)
        .then((res) => setAutor({
          nome: res.data.nome || '',
          nacionalidade: res.data.nacionalidade || '',
          dataNascimento: res.data.dataNascimento || '',
        }))
        .catch(() => setErro('Autor não encontrado.'));
    }
  }, [id]);

  const alterar = (e) => setAutor({ ...autor, [e.target.name]: e.target.value });

  const salvar = (e) => {
    e.preventDefault();
    setErro('');
    const dados = {
      ...autor,
      dataNascimento: autor.dataNascimento || null, // formato AAAA-MM-DD
    };
    const requisicao = id ? autorService.atualizar(id, dados) : autorService.criar(dados);
    requisicao
      .then(() => navigate('/autores'))
      .catch(() => setErro('Erro ao salvar. Verifique se o nome foi preenchido.'));
  };

  return (
    <div>
      <h2>{id ? 'Editar autor' : 'Novo autor'}</h2>
      {erro && <p className="erro">{erro}</p>}
      <form onSubmit={salvar}>
        <label>Nome *
          <input name="nome" value={autor.nome} onChange={alterar} maxLength={100} required />
        </label>
        <label>Nacionalidade
          <input name="nacionalidade" value={autor.nacionalidade} onChange={alterar} maxLength={50} />
        </label>
        <label>Data de nascimento
          <input type="date" name="dataNascimento" value={autor.dataNascimento} onChange={alterar} />
        </label>
        <button type="submit" className="btn btn-primary">Salvar</button>{' '}
        <button type="button" className="btn" onClick={() => navigate('/autores')}>Cancelar</button>
      </form>
    </div>
  );
}

export default AutorForm;

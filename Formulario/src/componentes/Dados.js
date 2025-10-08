import React from 'react';

const Dados = ({ pessoa, onEdit }) => {
  if (!pessoa) return null;

  return (
    <div className="dados-enviados">
      <h3>Dados da Pessoa:</h3>
      <ul>
        <li><strong>Nome:</strong> {pessoa.nome}</li>
        <li><strong>Email:</strong> {pessoa.email}</li>
        <li><strong>Telefone:</strong> {pessoa.telefone}</li>
        <li><strong>Idade:</strong> {pessoa.idade}</li>
        <li><strong>CEP:</strong> {pessoa.cep}</li>
        <li><strong>Gênero:</strong> {pessoa.genero}</li>
        <li><strong>Senha:</strong> {pessoa.senha ? '••••••' : 'Não informada'}</li>
      </ul>
      <button onClick={() => onEdit(pessoa)} className="editar">
        Editar
      </button>
    </div>
  );
};

export default Dados;
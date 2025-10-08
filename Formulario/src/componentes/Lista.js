import React from 'react';
import Dados from './Dados';

const Lista = ({ pessoas, onEdit, onRemove }) => {
  if (!pessoas || pessoas.length === 0) return null;

  return (
    <div className="lista-pessoas">
      <h2>Pessoas Cadastradas</h2>
      {pessoas.map((pessoa, index) => (
        <div key={index} className="pessoa-item">
          <Dados pessoa={pessoa} onEdit={onEdit} />
          <button onClick={() => onRemove(index)} className="remover">
            Remover
          </button>
        </div>
      ))}
    </div>
  );
};

export default Lista;
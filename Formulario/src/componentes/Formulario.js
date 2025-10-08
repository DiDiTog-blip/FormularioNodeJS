import { Component } from 'react';
import Lista from './Lista';

class Formulario extends Component {
  constructor(props) {
    super(props);
    this.state = {
      nome: '',
      email: '',
      telefone: '',
      idade: '',
      cep: '',
      senha: '',
      confirmarSenha: '',
      genero: '', 
      erros: {},
      editandoIndex: null,
      pessoas: []
    };

    this.Trocar = this.Trocar.bind(this);
    this.Enviar = this.Enviar.bind(this);
    this.Editar = this.Editar.bind(this);
    this.Remover = this.Remover.bind(this);
    this.limparFormulario = this.limparFormulario.bind(this);
  }

  Trocar(e) {
    const { name, value } = e.target;
    this.setState({
      [name]: value,
      erros: { ...this.state.erros, [name]: '' }
    });
  }

  validarFormulario() {
    const { nome, email, telefone, idade, cep, senha, confirmarSenha, genero } = this.state;
    const erros = {};
    let valido = true;

    if (!nome.trim()) {
      erros.nome = 'Nome é obrigatório';
      valido = false;
    } else if (nome.length < 3) {
      erros.nome = 'Nome deve ter pelo menos 3 caracteres';
      valido = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      erros.email = 'Email é obrigatório';
      valido = false;
    } else if (!emailRegex.test(email)) {
      erros.email = 'Email inválido';
      valido = false;
    }

    const telefoneRegex = /^\(\d{2}\) \d{4,5}-\d{4}$/;
    if (!telefone) {
      erros.telefone = 'Telefone é obrigatório';
      valido = false;
    } else if (!telefoneRegex.test(telefone)) {
      erros.telefone = 'Formato inválido (use: (99) 99999-9999)';
      valido = false;
    }

    if (!idade) {
      erros.idade = 'Idade é obrigatória';
      valido = false;
    } else if (isNaN(idade) || idade < 1 || idade > 120) {
      erros.idade = 'Idade deve ser entre 1 e 120';
      valido = false;
    }

    const cepRegex = /^\d{5}-?\d{3}$/;
    if (!cep) {
      erros.cep = 'CEP é obrigatório';
      valido = false;
    } else if (!cepRegex.test(cep)) {
      erros.cep = 'CEP inválido (use: 99999-999 ou 99999999)';
      valido = false;
    }
    if (!senha) {
      erros.senha = 'Senha é obrigatória';
      valido = false;
    } else if (senha.length < 6) {
      erros.senha = 'Senha deve ter pelo menos 6 caracteres';
      valido = false;
    }
  
    if (senha !== confirmarSenha) {
      erros.confirmarSenha = 'As senhas não coincidem';
      valido = false;
    }
  
    if (!genero) {
      erros.genero = 'Gênero é obrigatório';
      valido = false;
    }
  
    this.setState({ erros });
    return valido;
  }

  formatarTelefone(telefone) {
    const numeros = telefone.replace(/\D/g, '');
    if (numeros.length === 11) {
      return numeros.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    return telefone;
  }

  formatarCEP(cep) {
    const numeros = cep.replace(/\D/g, '');
    if (numeros.length === 8) {
      return numeros.replace(/(\d{5})(\d{3})/, '$1-$2');
    }
    return cep;
  }

  limparFormulario() {
    this.setState({
      nome: '',
      email: '',
      telefone: '',
      idade: '',
      cep: '',
      senha: '',
      confirmarSenha: '',
      genero: '',
      editandoIndex: null,
      erros: {}
    });
  }

  Enviar(e) {
    e.preventDefault();
    
    if (this.validarFormulario()) {
      const pessoa = {
        nome: this.state.nome,
        email: this.state.email,
        telefone: this.formatarTelefone(this.state.telefone),
        idade: this.state.idade,
        cep: this.formatarCEP(this.state.cep),
        senha: this.state.senha,
        genero: this.state.genero
      };

      if (this.state.editandoIndex !== null) {
        const novasPessoas = [...this.state.pessoas];
        novasPessoas[this.state.editandoIndex] = pessoa;
        this.setState({
          pessoas: novasPessoas,
          editandoIndex: null
        });
      } else {
        this.setState(prevState => ({
          pessoas: [...prevState.pessoas, pessoa]
        }));
      }

      this.limparFormulario();
    }
  }

  Editar(pessoa) {
    const index = this.state.pessoas.findIndex(p => 
      p.email === pessoa.email
    );
    
    this.setState({
      nome: pessoa.nome,
      email: pessoa.email,
      telefone: pessoa.telefone.replace(/\D/g, ''),
      idade: pessoa.idade,
      cep: pessoa.cep.replace('-', ''),
      senha: pessoa.senha,
      confirmarSenha: pessoa.senha, // Auto-preenche confirmação
      genero: pessoa.genero,
      editandoIndex: index
    });
  }

  Remover(index) {
    const novasPessoas = [...this.state.pessoas];
    novasPessoas.splice(index, 1);
    this.setState({ pessoas: novasPessoas });
    
    if (this.state.editandoIndex === index) {
      this.limparFormulario();
    }
  }

  render() {
    const { erros, editandoIndex } = this.state;

    return (
      <div className="form-container">
        <h1>Cadastro de Pessoas</h1>
        
        <form onSubmit={this.Enviar} noValidate>
          <div className="form-group">
            <label htmlFor="nome">Nome:</label>
            <input
              type="text"
              id="nome"
              name="nome"
              value={this.state.nome}
              onChange={this.Trocar}
              className={erros.nome ? 'invalido' : ''}
            />
            {erros.nome && <span className="erro">{erros.nome}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={this.state.email}
              onChange={this.Trocar}
              className={erros.email ? 'invalido' : ''}
              disabled={editandoIndex !== null}
            />
            {erros.email && <span className="erro">{erros.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="telefone">Telefone:</label>
            <input
              type="text"
              id="telefone"
              name="telefone"
              value={this.state.telefone}
              onChange={this.Trocar}
              placeholder="(99) 99999-9999"
              className={erros.telefone ? 'invalido' : ''}
            />
            {erros.telefone && <span className="erro">{erros.telefone}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="idade">Idade:</label>
            <input
              type="number"
              id="idade"
              name="idade"
              value={this.state.idade}
              onChange={this.Trocar}
              min="1"
              max="120"
              className={erros.idade ? 'invalido' : ''}
            />
            {erros.idade && <span className="erro">{erros.idade}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="cep">CEP:</label>
            <input
              type="text"
              id="cep"
              name="cep"
              value={this.state.cep}
              onChange={this.Trocar}
              placeholder="99999-999"
              className={erros.cep ? 'invalido' : ''}
            />
            {erros.cep && <span className="erro">{erros.cep}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="senha">Senha:</label>
            <input
              type="password"
              id="senha"
              name="senha"
              value={this.state.senha}
              onChange={this.Trocar}
              className={erros.senha ? 'invalido' : ''}
            />
            {erros.senha && <span className="erro">{erros.senha}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="confirmarSenha">Confirmar Senha:</label>
            <input
              type="password"
              id="confirmarSenha"
              name="confirmarSenha"
              value={this.state.confirmarSenha}
              onChange={this.Trocar}
              className={erros.confirmarSenha ? 'invalido' : ''}
            />
            {erros.confirmarSenha && <span className="erro">{erros.confirmarSenha}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="genero">Gênero:</label>
            <select
              id="genero"
              name="genero"
              value={this.state.genero}
              onChange={this.Trocar}
              className={erros.genero ? 'invalido' : ''}
            >
              <option value="">Selecione</option>
              <option value="Masculino">Masculino</option>
              <option value="Feminino">Feminino</option>
              <option value="Outro">Outro</option>
            </select>
            {erros.genero && <span className="erro">{erros.genero}</span>}
          </div>

          <div className="botoes-form">
            <button type="submit" className="enviar">
              {editandoIndex !== null ? 'Atualizar' : 'Adicionar'}
            </button>
            {editandoIndex !== null && (
              <button 
                type="button" 
                onClick={this.limparFormulario}
                className="cancelar"
              >
                Cancelar
              </button>
            )}
          </div>
        </form>

        <Lista 
          pessoas={this.state.pessoas} 
          onEdit={this.Editar}
          onRemove={this.Remover}
        />
      </div>
    );
  }
}

export default Formulario;
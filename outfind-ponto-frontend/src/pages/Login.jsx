import { useEffect, useState } from 'react'

function Login() {

  const [funcionarios, setFuncionarios] = useState([])

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [cargo, setCargo] = useState('')

  useEffect(() => {
    listarFuncionarios()
  }, [])

  function listarFuncionarios() {

    fetch('http://localhost:9090/funcionarios')
      .then(response => response.json())
      .then(data => {
        setFuncionarios(data)
      })
  }

  function deletarFuncionario(id) {

  fetch(`http://localhost:9090/funcionarios/${id}`, {

    method: 'DELETE'

  })
    .then(() => {
      listarFuncionarios()
    })
}
  function salvarFuncionario() {

    const funcionario = {
      nome,
      email,
      cargo
    }

    fetch('http://localhost:9090/funcionarios', {

      method: 'POST',

      headers: {
        'Content-Type': 'application/json'
      },

      body: JSON.stringify(funcionario)

    })
      .then(response => response.json())
      .then(() => {

        listarFuncionarios()

        setNome('')
        setEmail('')
        setCargo('')
      })
  }

  
  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <h1>OUTFIND Ponto</h1>

        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          style={styles.input}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Cargo"
          value={cargo}
          onChange={(e) => setCargo(e.target.value)}
          style={styles.input}
        />

        <button
          onClick={salvarFuncionario}
          style={styles.button}
        >
          Salvar Funcionário
        </button>

        <h2>Funcionários</h2>

        {
          funcionarios.map(funcionario => (

            <div
              key={funcionario.id}
              style={styles.funcionario}
            >

              <p>
                <strong>Nome:</strong> {funcionario.nome}
              </p>

              <p>
                <strong>Email:</strong> {funcionario.email}
              </p>

              <p>
                <strong>Cargo:</strong> {funcionario.cargo}
              </p>

              <button
                onClick={() => deletarFuncionario(funcionario.id)}
                style={styles.button}
            >
              Deletar
            </button>

            </div>
          ))
        }

      </div>

    </div>
  )
}

const styles = {

  container: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f4f4f4',
    padding: '20px'
  },

  card: {
    width: '400px',
    padding: '30px',
    borderRadius: '10px',
    backgroundColor: '#ffffff',
    boxShadow: '0px 0px 10px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },

  input: {
    padding: '12px',
    borderRadius: '5px',
    border: '1px solid #ccc'
  },

  button: {
    padding: '12px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },

  funcionario: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px'
  }
}

export default Login
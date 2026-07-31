
import { useState } from "react"

function UseStateHook() {

   const [nome, setNome] = useState('Clique em mudar.');
   const [idade, setIdade] = useState(0);
   const [eFalso, seteFalso] = useState(false);
   const [fruta, setFruta] = useState(false);

   const AtualizarNome = () => {
     setNome('davi')
   }

   const AtualizarIdade = () => {
     setIdade(17)
   }

   const verificarEstado = () => {
      seteFalso(!eFalso)
   }

   const mostrarFruta = () => {
    setFruta('abacate')
   }

   return(
    <div>
      <p>Nome: {nome}</p>
      <button onClick={AtualizarNome}> Mudar</button>

      <p>Idade: {idade}</p>
      <button onClick={AtualizarIdade}> Mudar</button>

      <p>É falso: {eFalso ? 'NÃO' : 'SIM'}</p>
      <button onClick={verificarEstado} >Verificar</button>

      <p>Fruta Secreta: {fruta} </p>
      <button onClick={mostrarFruta}>Mostrar Fruta</button>

    </div>
   )
}

export default UseStateHook;


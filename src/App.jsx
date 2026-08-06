
import Alunos from './components/Alunos/Alunos'
import Button from './components/Button/Button'
import Card from './components/Card/Card'
import MsgUsuario from './components/MensagemUsuario/MsgUsuario'
import UseStateHook from "./components/UseStateHook/UseStateHook.jsx";
import Contador from './components/Contador/Contador.jsx';
import UseEffectHook from './components/UseEffectHook/UseEffectHook.jsx';
import Tema from './components/Tema/Tema.jsx'
import Consulta from './components/ConsultaApi/ConsultaApi.jsx';
function App() {


  return (
    <>

      

      {/* <h1 style={{ backgroundColor: 'red' }} >Deu bom</h1>
      <Alunos nome={'davi'} idade={67} ativo={true} />
      <Alunos nome={'fernando'} idade={67} />
      <Alunos nome={'rafael'} idade={32} />
      <Button texto={'Cadastro'} />
      <Button texto={'testee'} />
      <Card nome={'Vizao'} curso={'DS'} />
      <MsgUsuario nomeUsuario={'davizao'} />
      <MsgUsuario autenticado={true} nomeUsuario={'davizao'} /> */}
      {/* <UseStateHook /> */}
      {/* <Contador /> */}
      {/* <UseEffectHook /> */}
      {/* <Tema /> */}
      <Consulta />
    </>


  )
};

export default App

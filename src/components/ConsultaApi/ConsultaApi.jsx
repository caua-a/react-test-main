import { useState } from "react"
import styles from "./ConsultaApi.module.css"

function Consulta() {
    const [usuarios, setUsuarios] = useState([])

    const [carregando, setCarregando] = useState(false)

    const [erro, setErro] = useState("")

    async function buscar() {

        setCarregando(true);
        setErro("");

        try {
            const resposta = await fetch('https://jsonplaceholder.typicode.com/users');


            if (!resposta.ok) {
                throw new Error(`Erro: ${resposta.status}`);
            }


            const dados = await resposta.json();


            setUsuarios(dados)

            console.log(dados);

        } catch (error) {
            console.log('erro', error);
        }
    }


    return (
        <main className={styles.container}>
            <div className={styles.card}>
            <h1 className={styles.titulo}>Consulta de pessoas</h1>
            <button className={styles.buscarButton} onClick={buscar}>Consultar</button>
            <ul className={styles.lista}>
                {usuarios.map(usuario => (
                    <li key={usuario.id} className={styles.item}>
                        <h3>{usuario.name}</h3>
                        <p><strong>E-mail:</strong> {usuario.email}</p>
                        <p><strong>Cidade:</strong> {usuario.address.city}</p>

                    </li>
                ))}
            </ul>
            </div>
        </main>
    )
}


export default Consulta
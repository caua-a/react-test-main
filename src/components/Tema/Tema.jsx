import { useEffect, useState } from "react"
import styles from "./Tema.module.css"

function Tema() {

const [contador, setContador] = useState(0);

const [nome, setNome] = useState("");

const [temaEscuro, setTemaEscuro] = useState(false);

useEffect(() => {

}, [])

useEffect(() => {

}, [contador])

useEffect(() => {

}, [temaEscuro])

function aumentarContador() {
    setContador(contador + 1)
}

function diminuirContador() {
    setContador(contador - 1)
}

function alternarTema() {

}

return (
    <main className={styles.container}>
        <h1 className={styles.valor}>{contador}</h1>
        <button className={styles.botaoTema} onClick={aumentarContador} >+</button>
        <button className={styles.botaoTema} onClick={diminuirContador} >-</button>
    </main>
)

}

export default Tema
import { useEffect, useState } from "react"
import styles from "./Tema.module.css"

function Tema() {
    
    const [contador, setContador] = useState(0);
    
    const [nome, setNome] = useState("");
    
    const [temaEscuro, setTemaEscuro] = useState(false);
    
    useEffect(() => {
        console.log('Ao carregar o componente')
    }, [])
    
    useEffect(() => {
        console.log('Ao carregar o contador')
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
        setTemaEscuro(!temaEscuro)
    }

    return (
        <main className={`${styles.container} ${temaEscuro ? styles.temaEscuro : styles.temaClaro}`}>
            <h1 className={styles.titulo}>Exemplos de useState e useEffect</h1>
            <section className={styles.card}>
                <h2>1. Contador (useState)</h2>
                <p className={styles.valor}>{contador}</p>
                <div className={styles.botoes}>
                    <button className={styles.botaoTema} onClick={aumentarContador} >+</button>
                    <button className={styles.botaoTema} onClick={diminuirContador} >-</button>
                </div>
                <p>aaaaaa</p>
            </section>
            <section className={styles.card}>
                <h2>2. Campo de texto (useState)</h2>
                <input className={styles.input} type="text" placeholder="Digite seu nome" />
                <p>Olá <strong>Visitante</strong></p>
            </section>
            <section className={styles.card}>
                <h2>3. Alternância de tema (useState)</h2>
                <button className={styles.botaoTema} onClick={alternarTema}>Alternar para tema escuro</button>
                <p>O useEffect observa a variável <strong>temaEscuro</strong> e executa sempre que o tema é alterado.</p>
            </section>
        </main>
    )

}

export default Tema
import { useEffect, useState } from "react"
import styles from "./UseEffectHook.module.css"

function UseEffectHook() {
const [contar, setContar] = useState(0);
const titulo = "Clicou "


useEffect(() => {
    console.log('Ocorre quando renderizar.')
})


useEffect(() => {
    console.log('Occore quando renderizar primeira vez.')
}, [])


useEffect(() => {
    console.log('Ocorre quando renderizar o Contar.')
}, [contar])

useEffect(() => {
    document.title = titulo + contar
}, [contar])

console.log('Sempre ocorre, mas antes do useEffect')

    return <button
                className={styles.btn}
                onClick={() => setContar(contar + 1)}>
                    {contar}

                </button>



}




export default UseEffectHook
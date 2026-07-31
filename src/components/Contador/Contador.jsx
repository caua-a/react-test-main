
import { useEffect, useState } from "react"
import styles from "./Contador.module.css"

function Contador() {
    const [num, setNum] = useState(0)

    const [automatico, setAutomatico] = useState(false)

    useEffect(() => {
        
        let relogio;

        if(automatico) {
            relogio = setInterval(() => {
                setNum((valorAtual) => valorAtual + 1)
            }, 20);
        }

        return () => clearInterval(relogio);
    }, [automatico])

    const alternarAutomatico = () => {
        setAutomatico(!automatico)
    }


    const ResetNum = () => {
        setNum(0)
        setAutomatico(false)
    }

    const AddNum = () => {
        setNum(num + 1)
    }

    const RemoveNum = () => {
        setNum(num - 1)
    }

    const SortearNum = () => {
        const min = 1
        const max = 100

        const novoNumero = Math.floor(Math.random() * (max - min + 1)) +  min;
        setNum(novoNumero)
    }

    

    return (
        <div className={styles.main} >
            <div className={styles.container}>
                <p className={num > 0 ? styles.contadorPositivo : num < 0 ? styles.contadorNegativo : styles.contador}>{num.toString().padStart(2, '0')}</p>
                <div className={styles.buttons}>
                    <button className={styles.btn} onClick={ResetNum} >Reiniciar</button>
                    <button className={styles.btn} onClick={AddNum} >+</button>
                    <button className={styles.btn} onClick={RemoveNum} >-</button>
                    <button className={styles.btn} onClick={SortearNum} >Sortear</button>
                    <button className={styles.btn} onClick={alternarAutomatico} >Automático</button>
                </div>
            </div>
        </div>
    )

}

export default Contador
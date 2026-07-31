import styles from "./card.module.css"

function Card({image='https://placehold.co/400', nome, curso}){
    return (
        <>
            <div className={styles.card} >
                <img src={image} alt="Imagem" />
                <h1 className={styles.nome}>Nome: {nome}</h1>
                <p className={styles.curso}>Curso: {curso}</p>
            </div>
        </>
    )
};

export default Card
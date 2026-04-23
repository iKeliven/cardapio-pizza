import "./PizzaCard.css"

export default function PizzaCard({ pizza }) {
    return (
        <article className="pizza-card">
            <div className="pizza-img">
                🍕
            </div>
            <div className="pizza-info">
                <span className="badge">{pizza.categoria}</span>
                <h2>{pizza.nome}</h2>
                <p>{pizza.descricao}</p>
                <div className="price">
                    R$ {parseFloat(pizza.preco).toFixed(2)}
                </div>
            </div>
        </article>
    )
}
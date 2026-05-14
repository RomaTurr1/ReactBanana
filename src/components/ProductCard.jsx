function ProductCard({ name, price, category }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p><strong>Цена:</strong> {price.toLocaleString()} ₸</p>
      <p><strong>Категория:</strong> {category}</p>
      <button onClick={() => alert(`Подробнее о товаре: ${name}`)}>
        Подробнее
      </button>
    </div>
  );
}

export default ProductCard;

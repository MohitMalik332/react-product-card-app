

function ProductCard (props) {
  return (
    <div className="card">
      <h2>{props.name}</h2>

      <p className="price">₹{props.price}</p>

      <p className="category">{props.category}</p>
    </div>
  )
}

export default ProductCard;
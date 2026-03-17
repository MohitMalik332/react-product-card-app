
import './App.css'
import ProductCard from './components/ProductCard'

function App() {

  const products = [
    { name: "iPhone 15", price: 80000, category: "Mobile" },
    { name: "MacBook Air", price: 120000, category: "Laptop" },
    { name: "AirPods", price: 25000, category: "Accessories" }
  ];

  return (
    <div className='container'>
      <h1>Products List</h1>

      {
        products.map((product, index) => (
          <ProductCard 
            key="index"
            name={product.name}
            price={product.price}
            category={product.category}
          />
        ))
      }

    </div>
  )
}

export default App

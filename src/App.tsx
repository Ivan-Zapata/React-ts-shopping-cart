import './App.css'
import Articulo from './Componentes/Articulo'
import Header from './Componentes/Header'
import { useCart } from './Hook/useCart'

function App() {
  
  const {data, cart, AgregarCarrito, removeFronCart, decreaseQuantity, increaseQuantity, clearCart, isEmpty, cartTotal} = useCart()

  return (
    <>
      <Header
        cart={cart}
        removeFronCart={removeFronCart}
        decreaseQuantity={decreaseQuantity}
        increaseQuantity={increaseQuantity}
        clearCart={clearCart}
        isEmpty={isEmpty}
        cartTotal={cartTotal}
      />

      <h1>Productos destacados</h1>
      <div className='prue'>
        {data.map((arti) => (
          <Articulo
            key={arti.id}
            arti={arti}
            AgregarCarrito={AgregarCarrito}
          />
        ))}
      </div>
      

      <div className='foter'>
        <h2>Derechos reservados</h2>
      </div>
    </>
  )
}

export default App

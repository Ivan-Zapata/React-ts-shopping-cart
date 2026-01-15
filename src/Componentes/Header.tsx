import type { ArticuloType,CartItem } from "../types"

type HeaderProps = {
  cart: CartItem[]
  removeFronCart: (id: ArticuloType['id']) => void
  decreaseQuantity: (id: ArticuloType['id']) => void
  increaseQuantity: (id: ArticuloType['id']) => void
  clearCart: () => void
  isEmpty:boolean
  cartTotal: number

}

const Header = ({cart,removeFronCart, decreaseQuantity, increaseQuantity, clearCart, isEmpty, cartTotal}: HeaderProps) => {
  return (
    <div className='img-header'>
      <img className='img-logo' src="/img/logo.PNG" alt="imagen header fondo" />

      <div className='contenedor-carrito'>
        <img className='img-carrito' src="/img/carrito.png" alt="imagen carrito" />
        <div className='contenedor-tabla'>
          {isEmpty ? (
            <p className='parrafo-carrito'>El Carrito esta vacio</p>
          ): (
            <>
              <table className='tabla'>
                <thead>
                  <tr>
                    <th>Imagen</th>
                    <th>Nombre</th>
                    <th>Precio</th>
                    <th>Cantidad</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map(articulo => (
                    <tr key={articulo.id} className='tr'>
                      <td>
                        <img 
                        className='img-cart'
                        src={`/img/${articulo.image}.PNG`} alt="imagen articulo" />
                      </td>
                      <td>{articulo.name}</td>
                      <td>{articulo.price}</td>
                      <td>
                        <button
                          className='bnt'
                          onClick={() => decreaseQuantity(articulo.id)}
                        >
                          -
                        </button>
                          {articulo.quantity}
                        <button
                          className='bnt'
                          onClick={() => increaseQuantity(articulo.id)}
                        >
                          +
                        </button>
                        
                      </td>
                      <td>
                        <button
                          className='bnt-x'
                          onClick={() => removeFronCart(articulo.id)}
                        >
                          x
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className='total'> Total a pagar: <samp>${cartTotal}</samp> </p>
            </>
          )}
         
          <button
            className='bnt-vaciar'
            onClick={clearCart}
          >Vaciar Carrito
          </button>

        </div>
      </div>
      
    </div>
  )
}

export default Header

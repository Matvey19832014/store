


function Bag({cart, removeFromCart}) {


  return (
    <>
    <h2>Корзина</h2>
    {cart.length === 0 && <p>Корзина пуста</p>}
      {cart.map((canst, index) => (
        
    <div className="gig" key={canst.id + "-" + index}>
        <img src={canst.foto} alt={canst.nazv} />
        <p>{canst.nazv}</p>
        <p>{canst.chec} ₽</p>
        <button onClick={() => removeFromCart(index)}>Удалить</button>

    </div>))}
    </>
  )
}

export default Bag
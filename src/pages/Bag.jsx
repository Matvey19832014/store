


function Bag({cart,delite}) {


  return (
    <>
    <h2>корзина</h2>
      {cart.map((canst, index) => (
        
    <div className="gig" key={canst.id}>
        <img src={canst.foto} />
        <p>{canst.nazv}</p>
        <p>{canst.chec}р</p>
        <button onClick={() => delite(index)}>delite</button>

    </div>))}
    </>
  )
}

export default Bag
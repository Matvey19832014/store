import '../App.css'
import Baner from './Baner2.jsx'
const cant1 = [{id:1,foto:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ45bTgF9N8jJKduGQqrwEpgMSqundKyF2IQphAgZZsbQ&s=10',chec: 100,nazv:"линейка",rey:"5"},
    {id:2,foto:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQbQp8nPuPiHKxcpjbt5ra3rFIt6qWw53fAm7DRDst1Q&s=10',chec: 10,nazv:"карандаш",rey:"5"},
    {id:3,foto:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSa3xCnMeALCw1Hxg5VbPDrD0KZXGZDqoCRbhbwdTMXfA&s=10',chec: 23,nazv:"ручка",rey:"4.5"},
    {id:4,foto:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSjR-WpkznlbOwX_fjkxe7mMrk1ElppoFK5kjXKCtTeA&s=10',chec: 500,nazv:"дневник",rey:"3.4"},
    {id:5,foto:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5_QQy-Tb0vbOwavhab078nG0aF6bwclMkZ-3wCBEYLw&s=10',chec: 1000,nazv:"пенал",rey:"4.67"},
    {id:6,foto:'https://yastatic.net/naydex/yandex-search/pqhC8b370/43a4d2d7qgw4/S_-E10VN0MyMT3BR1yG5x7tsg0LWAefcw1wT4YQ92S1S9xrCioJnpX9teF-LS0wpO-T-TcdaLmp_iMIXqs7ICo6fpXIRGFQZiFqUIddw_XcfrSOD11UmCPL9NmFHXm7qddS9VI1FQFf-6A3PnhqtnUqimO',chec: 2000,nazv:"ыцинжон",rey:"4.999"}
]
function Catolog() {


  return (
    <>
    <div className="catolog">
        <Baner/>
        <h2>католог</h2>
        <div className="producs" id='catalog'>
            {cant1.map((canst) => (
                <div className="card" key={canst.id}>
                    <img src={canst.foto} alt={canst.nazv} />
                    <h3>{canst.nazv}</h3>
                    <div className='otenka'>
                    <p>{canst.chec}   руб</p>
                    <p>оценка: {canst.rey}</p>
                    </div>
                    <button>в корзину</button>
                    </div>
            ))}
        </div> 
    </div>
    
    </>
  )
}
export default Catolog
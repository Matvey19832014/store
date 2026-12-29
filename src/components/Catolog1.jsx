import '../App.css'
import Baner from './Baner2.jsx'
const cant1 = [{id:1,foto:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ45bTgF9N8jJKduGQqrwEpgMSqundKyF2IQphAgZZsbQ&s=10',chec: 100,nazv:"Линейка",rey:"5"},
    {id:2,foto:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQbQp8nPuPiHKxcpjbt5ra3rFIt6qWw53fAm7DRDst1Q&s=10',chec: 10,nazv:"Карандаш",rey:"5"},
    {id:3,foto:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSa3xCnMeALCw1Hxg5VbPDrD0KZXGZDqoCRbhbwdTMXfA&s=10',chec: 23,nazv:"Ручка",rey:"4.5"},
    {id:4,foto:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSjR-WpkznlbOwX_fjkxe7mMrk1ElppoFK5kjXKCtTeA&s=10',chec: 500,nazv:"Дневник",rey:"3.4"},
    {id:5,foto:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5_QQy-Tb0vbOwavhab078nG0aF6bwclMkZ-3wCBEYLw&s=10',chec: 1000,nazv:"Пенал",rey:"4.67"},
    {id:6,foto:'https://yastatic.net/naydex/yandex-search/pqhC8b370/43a4d2d7qgw4/S_-E10VN0MyMT3BR1yG5x7tsg0LWAefcw1wT4YQ92S1S9xrCioJnpX9teF-LS0wpO-T-TcdaLmp_iMIXqs7ICo6fpXIRGFQZiFqUIddw_XcfrSOD11UmCPL9NmFHXm7qddS9VI1FQFf-6A3PnhqtnUqimO',chec: 2000,nazv:"ыцинжон",rey:"4.999"},
    {id:7,foto:'https://avatars.mds.yandex.net/i?id=ab47aa1be446405f10ec721662256f6901cb976f-4414558-images-thumbs&n=13',chec: 1000,nazv:"жон",rey:"10000"},
    {id:8,foto:'https://avatars.mds.yandex.net/i?id=52a1ba4a01dd22230ad5876bb2d0cded10f2efe5-5322694-images-thumbs&n=13',chec: 1500,nazv:"Бумага",rey:"5"},
    {id:9,foto:'https://media1.tenor.com/m/r2l6ol9HRqIAAAAC/question-mark-question.gif',chec: null,nazv:"Скоро"}
]
function Catolog({AddToCart}) {


  return (
    <>
    <div className="catolog">
        <Baner/>
        <h2>Каталог</h2>
        <div className="producs" id='catalog'>
            {cant1.map((canst) => (
                <div className="card" key={canst.id}>
                    <img src={canst.foto} alt={canst.nazv} />
                    <h3>{canst.nazv}</h3>
                    {canst.chec !== null && <>
                    <div className='otenka'>
                    <p>{canst.chec} ₽</p>
                    <p>Оценка: {canst.rey}</p>
                    </div>
                    <button onClick={() => AddToCart(canst)}>В корзину</button>
                    </>}
                    </div>
            ))}
        </div> 
    </div>
    
    </>
  )
}
export default Catolog
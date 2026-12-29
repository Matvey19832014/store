import {Link} from 'react-router-dom'

function Head({count}) {



  return (
    <>
    <div className="head">
        <Link to='/'  >Рады_вам.ru</Link>
        <div className='nav'>
            <Link to = '/'>Каталог</Link>
            <Link to = '/contacts'>Контакты</Link>
            <Link to = '/O_nas'>О нас</Link>
            <Link to = '/Bag'>Корзина ({count})</Link>

        </div>
    </div>
    
    </>
  )
}

export default Head
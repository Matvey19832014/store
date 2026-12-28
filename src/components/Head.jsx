import {Link} from 'react-router-dom'

function Head({count}) {



  return (
    <>
    <div className="head">
        <Link to='/'  >Рады_вам.ru</Link>
        <div className='nav'>
            <Link to = '/'>каталог  </Link>
            <Link to = '/Contacts'>контакты  </Link>
            <Link to = '/O_nas'>о нас</Link>
            <Link to = '/Bag'> кококорзина({count})</Link>

        </div>
    </div>
    
    </>
  )
}

export default Head
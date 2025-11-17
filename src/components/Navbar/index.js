import './index.css'
import ContextApp from '../../ContextApp/context'
import Cookies from 'js-cookie'
import {FaSearch, FaHome, FaFire} from 'react-icons/fa'
import {SiYoutubegaming} from 'react-icons/si'
import {BiListPlus} from 'react-icons/bi'

import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <ContextApp.Consumer>
      {value => {
        const {darkOrLight} = value
        const isDark = darkOrLight ? 'black' : 'white'
        return (
          <div className={`likeTrendGaming ${isDark}`}>
            <Link to="/" className="b">
              <h1>
                <FaHome className="a" />
                Home
              </h1>
            </Link>
            <Link to="/trending" className="b">
              <h1>
                <FaFire className="a" /> Trending
              </h1>
            </Link>
            <Link to="/gaming" className="b">
              <h1>
                <SiYoutubegaming className="a" /> Gaming
              </h1>
            </Link>
            <Link to="/savedvideos" className="b">
              <h1>
                <BiListPlus className="a" /> Saved videos
              </h1>
            </Link>
          </div>
        )
      }}
    </ContextApp.Consumer>
  )
}

export default Navbar

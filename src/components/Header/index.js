import './index.css'

import {Component} from 'react'
import Cookies from 'js-cookie'

import {withRouter} from 'react-router-dom'
import {FaMoon, FaRegSun} from 'react-icons/fa'

import ContextApp from '../../ContextApp/context'

class Header extends Component {
  state = {darkOrLight: false}
  logoutbtn = () => {
    const {history} = this.props
    Cookies.remove('jwt_token')
    console.log(this.props)
    history.replace('/login')
  }

  lightAndDark = () => {
    this.setState(prevs => ({darkOrLight: !prevs.darkOrLight}))
  }

  render() {
    return (
      <ContextApp.Consumer>
        {value => {
          const {darkOrLight, toggleBtn} = value
          const isDark = darkOrLight ? 'black' : 'white'
          const lightAndDark = () => {
            toggleBtn()
          }
          return (
            <div className={`flex1 ${isDark}`}>
              <img
                src={
                  darkOrLight
                    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                }
                className="img"
              />
              <div className="non-logo">
                {darkOrLight ? (
                  <FaRegSun onClick={lightAndDark} className="img1" />
                ) : (
                  <FaMoon onClick={lightAndDark} className="img1" />
                )}
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                  alt="profile"
                  className="img"
                />

                <button
                  type="button"
                  className={`btn1 ${darkOrLight ? 'black' : 'white'}`}
                  onClick={this.logoutbtn}
                >
                  Logout
                </button>
              </div>
            </div>
          )
        }}
      </ContextApp.Consumer>
    )
  }
}

export default withRouter(Header)

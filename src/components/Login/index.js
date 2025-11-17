import './index.css'
import Cookies from 'js-cookie'

import {Component} from 'react'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showPassword: false,
    isSubmit: false,
    errorMess: '',
  }

  onClickSubmit = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const nameAndPassword = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const option = {
      method: 'POST',
      body: JSON.stringify(nameAndPassword),
    }
    const request = await fetch(url, option)
    const data = await request.json()
    if (request.ok) {
      this.successJwtToken(data.jwt_token)
    } else {
      this.failureToken(data.error_msg)
    }
  }

  failureToken = error => {
    this.setState({errorMess: '*Username and Password didnt match'})
  }

  successJwtToken = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  inpName = event => {
    this.setState({username: event.target.value})
  }

  inpPass = event => {
    this.setState({password: event.target.value})
  }

  checkPass = event => {
    this.setState(prevs => ({showPassword: !prevs.showPassword}))
  }

  render() {
    const {name, password, showPassword, isSubmit, errorMess} = this.state
    return (
      <form className="container" onSubmit={this.onClickSubmit}>
        <div className="inr-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            className="img1"
          />
          <br />
          <label htmlFor="USERNAME">USERNAME</label>
          <br />
          <input
            type="textbox"
            id="USERNAME"
            onChange={this.inpName}
            value={name}
            placeholder="Username"
          />
          <br />
          <label htmlFor="PASSWORD">PASSWORD</label>
          <br />
          <input
            type={showPassword ? 'text' : 'password'}
            id="PASSWORD"
            onChange={this.inpPass}
            value={password}
            placeholder="Password"
          />
          <br />
          <label>
            <input
              type="checkbox"
              onChange={this.checkPass}
              value={showPassword}
              checked={showPassword}
            />
            Show Password
          </label>
          <br />
          <button type="submit" className="btn">
            Login
          </button>
          <p className="p">{errorMess}</p>
        </div>
      </form>
    )
  }
}

export default Login

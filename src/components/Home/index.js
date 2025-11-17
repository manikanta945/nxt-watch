import './index.css'
import {formatDistanceToNow} from 'date-fns'
import {Component} from 'react'
import Cookies from 'js-cookie'
import {FaSearch, FaHome, FaFire} from 'react-icons/fa'
import {SiYoutubegaming} from 'react-icons/si'
import {BiListPlus} from 'react-icons/bi'
import ContextApp from '../../ContextApp/context'

import {Link} from 'react-router-dom'
import Header from '../Header'
import Navbar from '../Navbar'

class Home extends Component {
  state = {searchData: '', getNewData: []}

  componentDidMount() {
    this.getMountData()
  }

  getMountData = async () => {
    const {searchData} = this.state
    const url = `https://apis.ccbp.in/videos/all?search=${searchData}`
    const token = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
    const request = await fetch(url, options)
    const data = await request.json()
    const nndata = data.videos
    const newData = nndata.map(each => ({
      id: each.id,
      title: each.title,
      thumbnailUrl: each.thumbnail_url,
      publishedAt: formatDistanceToNow(new Date(each.published_at)),
      channel: {
        name: each.channel.name,
        profileImageUrl: each.channel.profile_image_url,
      },
      viewCount: each.view_count,
    }))
    this.setState({getNewData: newData})
  }

  onKeyDownSearch = event => {
    if (event.key === 'Enter') {
      this.getMountData()
    }
  }

  searchInp = event => {
    this.setState({searchData: event.target.value})
  }

  iconClk = () => {
    this.getMountData()
  }

  searchAndData = () => {
    const {getNewData} = this.state
    return (
      <ContextApp.Consumer>
        {value => {
          const {darkOrLight} = value
          return (
            <div className={`${darkOrLight ? 'black1' : 'white1'}`}>
              <div>
                <input
                  type="search"
                  placeholder="search"
                  onKeyDown={this.onKeyDownSearch}
                  onChange={this.searchInp}
                />
                <button className="btn3">
                  <FaSearch onClick={this.iconClk} />
                </button>
              </div>
              <ul>
                {getNewData.length <= 0 ? (
                  <div className="center">
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
                      alt="no videos"
                      className="img4"
                    />
                    <h1>No Search Results Found</h1>
                    <p>Try different keywords or remove the search filter.</p>
                  </div>
                ) : (
                  getNewData.map(each => (
                    <Link to={`/videos/${each.id}`}>
                      <li className="li" key={each.id}>
                        <img src={each.thumbnailUrl} className="ib-1" />
                        <div className="flex">
                          <img
                            src={each.channel.profileImageUrl}
                            className="ib-cricket"
                          />
                          <div>
                            <p>{each.title}</p>
                            <p>{each.channel.name}</p>
                            <div>
                              <p>{each.viewCount} views</p>
                              <p>{each.publishedAt}</p>
                            </div>
                          </div>
                        </div>
                      </li>
                    </Link>
                  ))
                )}
              </ul>
            </div>
          )
        }}
      </ContextApp.Consumer>
    )
  }

  render() {
    return (
      <ContextApp.Consumer>
        {value => {
          const {darkOrLight} = value
          const bgcolor = darkOrLight ? 'black1' : 'white1'
          return (
            <div>
              <Header />
              <div className="cont">
                <Navbar />
                <div className={`likeTrendGamingData ${bgcolor}`}>
                  <div className="flex">
                    <div>
                      <img
                        src={
                          darkOrLight
                            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                        }
                        className="banner1"
                      />
                      <p className="p1">
                        Buy Nxt Watch Premium prepaid plne with UPI
                      </p>
                      <button type="button" className="btn2">
                        GET IT NOW
                      </button>
                    </div>
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png"
                      className="banner"
                    />
                  </div>
                  <div className={`searchbutton ${bgcolor}`}>
                    {this.searchAndData()}
                  </div>
                </div>
              </div>
            </div>
          )
        }}
      </ContextApp.Consumer>
    )
  }
}

export default Home

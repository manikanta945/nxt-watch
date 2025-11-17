import {Link} from 'react-router-dom'

import './index.css'
import {Component} from 'react'
import {formatDistanceToNow} from 'date-fns'
import {FaFire} from 'react-icons/fa'
import Cookies from 'js-cookie'
import Navbar from '../Navbar'
import Header from '../Header'
import ContextApp from '../../ContextApp/context'

class Trending extends Component {
  state = {getNewData: []}

  componentDidMount() {
    this.getMountData()
  }

  getMountData = async () => {
    const {searchData} = this.state
    const url = 'https://apis.ccbp.in/videos/trending'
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

  render() {
    const {getNewData} = this.state
    return (
      <ContextApp.Consumer>
        {value => {
          const {darkOrLight} = value
          return (
            <div>
              <Header />
              <div className="cont">
                <Navbar />
                <div className={`cont1 ${darkOrLight ? 'dark' : 'lite'}`}>
                  <div className="flex">
                    <FaFire />
                    <h1>Trending</h1>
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
                        <p>
                          Try different keywords or remove the search filter.
                        </p>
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
              </div>
            </div>
          )
        }}
      </ContextApp.Consumer>
    )
  }
}
export default Trending

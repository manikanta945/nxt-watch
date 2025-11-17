import './index.css'

import {formatDistanceToNow} from 'date-fns'

import {Component} from 'react'
import Cookies from 'js-cookie'

import {AiOutlineDislike, AiOutlineLike} from 'react-icons/ai'
import {CgPlayListAdd} from 'react-icons/cg'

import Header from '../Header'
import Navbar from '../Navbar'
import ContextApp from '../../ContextApp/context'

class VideoItemDetails extends Component {
  state = {videosList: [], channelList: []}

  componentDidMount() {
    this.getMountData()
  }

  getMountData = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const token = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
    const request = await fetch(url, options)
    const data = await request.json()
    const data1 = data.video_details

    const newData = {
      id: data1.id,
      description: data1.description,
      publishedAt: formatDistanceToNow(new Date(data1.published_at)),
      thumbnailUrl: data1.thumbnail_url,
      title: data1.title,
      videoUrl: data1.video_url,
      viewCount: data1.view_count,
    }
    const nndata = data.video_details.channel
    const newChannel = {
      name: nndata.name,
      subscriberCount: nndata.subscriber_count,
      profileImageUrl: nndata.profile_image_url,
    }
    this.setState({videosList: newData, channelList: newChannel})
  }
  render() {
    const {videosList, channelList} = this.state
    const {name, subscriberCount, profileImageUrl} = channelList

    const {
      id,
      description,
      publishedAt,
      thumbnailUrl,
      title,
      videoUrl,
      viewCount,
    } = videosList

    return (
      <ContextApp.Consumer>
        {value => {
          const {darkOrLight} = value
          return (
            <div>
              <Header />
              <div className='cont'>
                <Navbar className='size1' />
                <div className={`cont1 ${darkOrLight ? 'dark' : 'light'}`}>
                  <img src={thumbnailUrl} className='video' />
                  <p>{title}</p>
                  <div className='flex spacebetween'>
                    <div className='flex spacebetween1'>
                      <p>{viewCount} views</p>
                      <p>{publishedAt} </p>
                    </div>
                    <div className='spacebetween1 flex'>
                      <p>
                        <AiOutlineLike /> like
                      </p>
                      <p>
                        <AiOutlineDislike /> dislike
                      </p>
                      <p>
                        <CgPlayListAdd /> save
                      </p>
                    </div>
                  </div>
                  <hr />
                  <div className='flex'>
                    <img src={profileImageUrl} className='img' />
                    <div>
                      <p>{name}</p>
                      <p>{subscriberCount} subscribers</p>
                      <br />
                      <br />
                      <p>{description}</p>
                    </div>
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
export default VideoItemDetails

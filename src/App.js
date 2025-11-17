import {Switch, Route} from 'react-router-dom'
import {Component} from 'react'
import './App.css'
import Login from './components/Login'
import Home from './components/Home'
import Trending from './components/Trending'
import Gaming from './components/Gaming'
import NotFound from './components/NotFound'
import SavedVideos from './components/SavedVideos'
import VideoItemDetails from './components/VideoItemDetails'

import ContextApp from './ContextApp/context'

// Replace your code here
class App extends Component {
  state = {darkOrLight: false}
  toggleBtn = () => {
    this.setState(prevs => ({darkOrLight: !prevs.darkOrLight}))
  }
  render() {
    const {darkOrLight} = this.state
    return (
      <>
        <ContextApp.Provider
          value={{
            darkOrLight,
            toggleBtn: this.toggleBtn,
          }}
        >
          <Switch>
            <Route exact path="/Login" component={Login} />
            <Route exact path="/" component={Home} />
            <Route path="/trending" component={Trending} />
            <Route path="/gaming" component={Gaming} />
            <Route path="/SavedVideos" component={SavedVideos} />
            <Route path="/videos/:id" component={VideoItemDetails} />
          </Switch>
        </ContextApp.Provider>
      </>
    )
  }
}
export default App

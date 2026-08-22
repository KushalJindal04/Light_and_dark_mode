import {Component} from 'react'
import './index.css'

class LightDarkMode extends Component {
  state = {isLight: false}

  onDark = () => {
    this.setState(prevState => ({
      isLight: !prevState.isLight,
    }))
  }

  onLight = () => {
    this.setState(prevState => ({
      isLight: !prevState.isLight,
    }))
  }

  render() {
    const {isLight} = this.state
    return (
      <div className="bg-container">
        {isLight ? (
          <div className="content-container-2">
            <h1 className="heading-2"> Click To Change Mode</h1>
            <button
              type="button"
              className="dark-button"
              onClick={this.onLight}
            >
              Dark Mode
            </button>
          </div>
        ) : (
          <div className="content-container-1">
            <h1 className="heading-1"> Click To Change Mode</h1>
            <button
              type="button"
              className="light-button"
              onClick={this.onDark}
            >
              Light Mode
            </button>
          </div>
        )}
      </div>
    )
  }
}

export default LightDarkMode

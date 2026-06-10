// Write your code here

import {Component} from 'react'
import './index.css'

class RandomNumberGenerator extends Component {
  state = {count: 0}

  randomNumberClick = () => {
    this.setState({
      count: Math.ceil(Math.random() * 100),
    })
  }

  render() {
    const {count} = this.state
    return (
      <div className="random-number-container">
        <div className="random-number-card">
          <h1 className="random-number-heading">Random Number</h1>
          <p className="random-number-description">
            Generate a random number in the <br />
            range of 0 to 100
          </p>
          <button
            className="button"
            type="button"
            onClick={this.randomNumberClick}
          >
            Generate
          </button>
          <p className="count">{count}</p>
        </div>
      </div>
    )
  }
}

export default RandomNumberGenerator

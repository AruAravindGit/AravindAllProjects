import {Component} from 'react'
import Loader from 'react-loader-spinner'
import './index.css'

const categoriesList = [
  {id: 'ALL', displayText: 'All'},
  {id: 'STATIC', displayText: 'Static'},
  {id: 'RESPONSIVE', displayText: 'Responsive'},
  {id: 'DYNAMIC', displayText: 'Dynamic'},
  {id: 'REACT', displayText: 'React'},
]

const constApiStatus = {
  loader: 'loader',
  failure: 'failure',
  success: 'success',
  initial: 'initial',
}

class Home extends Component {
  state = {
    apiStatus: constApiStatus.initial,
    projectsList: {},
    category: categoriesList[0].id,
  }

  componentDidMount() {
    this.getProjects()
  }

  getProjects = async () => {
    this.setState({apiStatus: constApiStatus.loader})
    const {category} = this.state
    const url = `https://apis.ccbp.in/ps/projects?category=${category}`
    const response = await fetch(url)
    const data = await response.json()
    if (response.ok === true) {
      this.setState({apiStatus: constApiStatus.success, projectsList: data})
    } else {
      this.setState({apiStatus: constApiStatus.failure})
    }
  }

  optionChange = event => {
    this.setState({category: event.target.value}, this.getProjects)
  }

  renderLoader = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#000000" height={50} width={50} />
    </div>
  )

  retryButton = () => {
    this.getProjects()
  }

  renderFailure = () => (
    <div className="failureContainer">
      <div className="content">
        <img
          src="https://assets.ccbp.in/frontend/react-js/projects-showcase/failure-img.png "
          alt="failure view"
          className="failureImg"
        />
        <h1>Oops! Something Went Wrong</h1>
        <p>We cannot seem to find the page you are looking for.</p>
        <button type="button" className="button" onClick={this.retryButton}>
          Retry
        </button>
      </div>
    </div>
  )

  renderSuccess = () => {
    const {projectsList} = this.state
    return (
      <ul className="unorderProjectList">
        {projectsList.projects.map(eachProject => (
          <li className="listItem" key={eachProject.id}>
            <img
              src={eachProject.image_url}
              alt={eachProject.name}
              className="imgClass"
            />
            <p className="heading">{eachProject.name}</p>
          </li>
        ))}
      </ul>
    )
  }

  renderAllViews = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case constApiStatus.loader:
        return this.renderLoader()
      case constApiStatus.failure:
        return this.renderFailure()
      case constApiStatus.success:
        return this.renderSuccess()
      default:
        return null
    }
  }

  render() {
    const {category} = this.state
    console.log(category)
    return (
      <div className="bgContainer">
        <nav className="navBar">
          <img
            src="https://assets.ccbp.in/frontend/react-js/projects-showcase/website-logo-img.png "
            alt="website logo"
            className="imgLogo"
          />
        </nav>
        <select
          className="selectClass"
          value={category}
          onChange={this.optionChange}
        >
          {categoriesList.map(eachOption => (
            <option
              key={eachOption.id}
              value={eachOption.id}
              id={eachOption.id}
            >
              {eachOption.displayText}
            </option>
          ))}
        </select>
        <>{this.renderAllViews()}</>
      </div>
    )
  }
}
export default Home

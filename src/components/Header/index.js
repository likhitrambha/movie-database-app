import {useState} from 'react'
import {Link, withRouter} from 'react-router-dom'
import './index.css'

const Header = props => {
  const [searchInput, setSearchInput] = useState('')

  const onChangeSearch = event => {
    setSearchInput(event.target.value)
  }

  const onClickSearch = () => {
    const {history} = props

    if (searchInput.trim() !== '') {
      history.push(`/search/${searchInput}`)
    }
  }

  return (
    <nav className="nav-header">
      <div className="nav-content">
        <Link to="/" className="logo-link">
          <h1 className="logo">movieDB</h1>
        </Link>

        <ul className="nav-menu">
          <li>
            <Link to="/" className="nav-link">
              Popular
            </Link>
          </li>

          <li>
            <Link to="/top-rated" className="nav-link">
              Top Rated
            </Link>
          </li>

          <li>
            <Link to="/upcoming" className="nav-link">
              Upcoming
            </Link>
          </li>
        </ul>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search movies"
            value={searchInput}
            onChange={onChangeSearch}
          />

          <button type="button" onClick={onClickSearch}>
            Search
          </button>
        </div>
      </div>
    </nav>
  )
}

export default withRouter(Header)

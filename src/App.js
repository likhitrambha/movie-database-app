import {BrowserRouter, Route, Switch} from 'react-router-dom'
import Header from './components/Header'
import Home from './components/Home'
import TopRated from './components/TopRated'
import Upcoming from './components/Upcoming'
import MovieDetails from './components/MovieDetails'
import SearchMovies from './components/SearchMovies'

const App = () => (
  <BrowserRouter>
    <Header />

    <Switch>
      <Route exact path="/" component={Home} />
      <Route exact path="/top-rated" component={TopRated} />
      <Route exact path="/upcoming" component={Upcoming} />
      <Route path="/search/:query" component={SearchMovies} />
      <Route path="/movie/:id" component={MovieDetails} />
    </Switch>
  </BrowserRouter>
)

export default App

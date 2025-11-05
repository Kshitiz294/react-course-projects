import { Component } from 'react';
import { Switch, Route, Redirect, Router } from 'react-router-dom';
import { createBrowserHistory } from 'history';
import Signup from './components/Signup/Signup';
import Login from './components/Login/Login';
import Profile from './components/Profile/Profile';

const history = createBrowserHistory();
class App extends Component {
	render() {
		return (
			<Router history={history}>
				<Switch>
					<Route exact path="/">
						<Redirect to="/login" />
					</Route>
					<Route path="/login">
						<Login />
					</Route>
					<Route path="/signup">
						<Signup />
					</Route>
					<Route path="/profile">
						<Profile />
					</Route>
				</Switch>
			</Router>
		);
	}
}

export default App;

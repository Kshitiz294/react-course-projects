import { Component } from 'react';
import classes from './App.module.css';
import Person from './Person/Person';

class App extends Component {
  state = {
    persons: [
      {id: '1', name: 'Max', age: 28},
      {id: '2', name: 'Manu', age: 29},
      {id: '3', name: 'Stephanie', age: 26}
    ]
  }

  deletePersonHandler = (personIndex) => {
    // const persons = this.state.persons.slice();
    const persons = [...this.state.persons];
    persons.splice(personIndex, 1);
    this.setState({persons: persons})
  }

  nameChangeHandler = (event, id) => {
    const persons = [...this.state.persons];
    const index = persons.findIndex(p => p.id === id);
    persons[index] = {...persons[index], name: event.target.value};
    this.setState({persons: persons});
  }

  togglePersonsHandler = () => {
    this.setState({showPersons: !this.state.showPersons});
  }

  render() {
    let persons = null;
    let btnClasses = '';

    if (this.state.showPersons) {
      persons = (
        <div>
          {
            this.state.persons.map((person, index) => {
              return <Person
              name={person.name} age={person.age} key={person.id}
              click={this.deletePersonHandler.bind(this, index)}
              changed={(event) => this.nameChangeHandler(event, person.id)}/>
            })
          }
        </div>
      )

      btnClasses = classes.Red;
    }

    const pClasses = [];
    if (this.state.persons.length <= 2) {
      pClasses.push(classes.red);
    }

    if (this.state.persons.length <= 1) {
      pClasses.push(classes.bold);
    }

    return (
      <div className={classes.App}>
        <h1>Hi, I am starting with React</h1>
        <p className={pClasses.join(' ')}>This is really working!!!</p>
        <button className={btnClasses} onClick={() => this.togglePersonsHandler()}>Toggle Persons</button> 
        {persons}
      </div>
    );
  }
}

export default App;

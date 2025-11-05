import { useState } from 'react';
import './App.css';
import Person from './Person/Person';

const App = () => {
    let [state, updateState] = useState({
        person: [
            { name: 'Max', age: 28 },
            { name: 'Manu', age: 29 },
            { name: 'Stephanie', age: 26 }
        ]
    });

    let [someOtherState, updateOtherState] = useState({otherState: 'Some other value'});

    console.log(state, someOtherState);

    const switchNameHandler = () => {
        console.log('Functional Component');
        updateState({
            person: [
                { name: 'Kshitiz', age: 25 },
                { name: 'Ravi', age: 32 },
                { name: 'Rahul', age: 90 }
            ]
        });
    }

    return (
        <div className="App">
            <h1>Hi, I am starting with React</h1>
            <p>This is really working!!!</p>
            <button onClick={switchNameHandler}>Switch Name</button>
            <Person name={state.person[0].name} age={state.person[0].age} />
            <Person name={state.person[1].name} age={state.person[1].age}>My Hobby is Racing</Person>
            <Person name={state.person[2].name} age={state.person[2].age} />
        </div>
    );
    // return React.createElement('div', {className: 'App'}, React.createElement('h1', null, 'does this work?'));
}

export default App;

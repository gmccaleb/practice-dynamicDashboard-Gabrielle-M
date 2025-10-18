import React from 'react';
import Greeting from './components/Greeting';
import ListTasks from './components/ListTasks';
import NotPremiumUserMsg from './components/NotPremiumUserMsg';
import IsPremiumUserMsg from './components/IsPremiumUserMsg';


const App = () => {

  const user1 = 'Gabbi';
  const tasks = [{taskName: 'Read Lessons', completed: true}, {taskName: 'Practice Assignment', completed: false}]
  let isPremium = true;


  return (
      <div>
        <header> 
          <Greeting name={user1} />
        </header>
        <main>{isPremium ?  <IsPremiumUserMsg /> : <NotPremiumUserMsg />}
        
        
        <h2>Tasks:</h2>
            {/* Use the spread operator to pass individual properties*/}
          {tasks.map((tasks) => <ListTasks key={tasks} {...tasks} />)} 
        </main>
        
      </div>
   );

  
};
export default App;
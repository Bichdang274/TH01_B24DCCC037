import React from 'react';
import './App.css';

import TextCounter from './components/TextCounter';
import TrafficLight from './components/TrafficLight';
import TodoList from './components/TodoList';
import ShoppingCart from './components/ShoppingCart';
import RegisterForm from './components/RegisterForm';

function App() {
  return (
    <div className="App" style={{ padding: '20px' }}>
      <TextCounter />
      <hr />

      <TrafficLight />
      <hr />

      <TodoList />
      <hr />

      <ShoppingCart />
      <hr />


      <RegisterForm />
    </div>
  );
}

export default App;

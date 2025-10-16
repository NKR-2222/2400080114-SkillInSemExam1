// Welcome.js - React Greeting Component Using Props
// This component demonstrates the use of props in functional React components

import React from 'react';

/**
 * Welcome Component
 * A functional React component that greets students by name using props
 * @param {Object} props - Component props
 * @param {string} props.name - The name of the student to greet
 * @returns {JSX.Element} - A greeting message for the student
 */
function Welcome(props) {
  return (
    <div className="welcome-container">
      <h1>Welcome, {props.name}!</h1>
    </div>
  );
}

// Alternative implementation using destructuring
export function WelcomeDestructured({ name }) {
  return (
    <div className="welcome-container">
      <h1>Welcome, {name}!</h1>
    </div>
  );
}

// Export the main component
export default Welcome;

/* 
 * USAGE EXAMPLES:
 * Below are examples demonstrating how to use the Welcome component
 * with different student names dynamically.
 */

// Example 1: Usage in App.js or parent component
/*
import Welcome from './Welcome';

function App() {
  return (
    <div className="App">
      {/* Greeting for different students */}
      <Welcome name="Rajesh" />
      <Welcome name="Priya" />
      <Welcome name="Amit" />
      <Welcome name="Sneha" />
    </div>
  );
}
*/

// Example 2: Dynamic rendering with array of names
/*
import Welcome from './Welcome';

function StudentGreetings() {
  const students = ['Rajesh', 'Priya', 'Amit', 'Sneha', 'Vikram'];
  
  return (
    <div className="student-greetings">
      <h2>Student Welcome Messages</h2>
      {students.map((studentName, index) => (
        <Welcome key={index} name={studentName} />
      ))}
    </div>
  );
}
*/

// Example 3: Conditional rendering with user input
/*
import React, { useState } from 'react';
import Welcome from './Welcome';

function InteractiveGreeting() {
  const [studentName, setStudentName] = useState('');
  const [showGreeting, setShowGreeting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowGreeting(true);
  };

  return (
    <div className="interactive-greeting">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
        />
        <button type="submit">Greet Me!</button>
      </form>
      {showGreeting && studentName && <Welcome name={studentName} />}
    </div>
  );
}
*/

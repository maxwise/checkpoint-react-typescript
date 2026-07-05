import React from 'react';

// Step 1: Create an interface to define the type of props.
// The Greeting component receives one prop called "name".
// Since name is text, its type is string.
interface GreetingProps {
  name: string;
}

// Step 2: Use React.FC and pass the GreetingProps interface.
// This tells TypeScript that this component expects a name prop.
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
import { Component } from 'react';

// Step 1: Define the type of the component state.
// The count value is a number because it starts from 0 and increases by 1.
interface CounterState {
  count: number;
}

// Step 2: The Counter component does not receive props,
// so we use an empty object {} for props.
// CounterState is used to type the state.
class Counter extends Component<{}, CounterState> {
  // Step 3: Define the initial state with a typed count value.
  state: CounterState = {
    count: 0
  };

  // Step 4: Create a method to increase the count value.
  // The method returns void because it does not return any value.
  increment = (): void => {
    this.setState({
      count: this.state.count + 1
    });
  };

  // Step 5: Render the JSX content.
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>

        {/* When this button is clicked, the increment method runs */}
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
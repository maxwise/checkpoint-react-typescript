import Greeting from './components/Greeting';
import Counter from './components/Counter';

function App() {
  return (
    <div>
      <h1>Checkpoint: React Apps with TypeScript</h1>

      <h2>Greeting Component</h2>
      <Greeting name="Tony" />

      <h2>Counter Component</h2>
      <Counter />
    </div>
  );
}

export default App;
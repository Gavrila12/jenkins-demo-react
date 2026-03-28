import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>CI/CD Demo</h1>
        <p>Deployed by: <strong>GAVRILA</strong></p>
        <p>Build: #{process.env.REACT_APP_BUILD_NUMBER || 'dev'}</p>
      </header>
    </div>
  );
}

export default App;
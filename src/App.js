import './App.css';
import Header from './components/shared/header/header';
import Footer from './components/shared/footer/footer';
import Home from './pages/Home';

function App() {
  return (
    <div className="App">
      <Header />
      <Home />
      <Footer />
    </div>
  );
}

export default App;

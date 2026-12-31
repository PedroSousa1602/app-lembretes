import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarPlus } from '@fortawesome/free-regular-svg-icons';
import './App.css';

function App() {
  return (
    <div className="App">
      <main>
        <h1>Lembretes</h1>
      </main>

      <footer className="rodape">
        <nav>
          <a className= "create-reminder" href="#lembrete">
            <div className="icon-reminder">
              <FontAwesomeIcon icon={faCalendarPlus} aria-hidden="true" />
            </div>
            <span>Criar</span>
          </a>
        </nav>
      </footer>
    </div>
  );
}

export default App;
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarPlus } from '@fortawesome/free-regular-svg-icons';
import './App.css';

function App() {

  const[createReminder, setCreateReminder] = useState(false);
  
  const toggleCreateReminder = () => {
    setCreateReminder(true);
  };

  return (
    <div className="App">
      <header className="cabecalho">
        <h1>Lembretes</h1>
      </header>
      <main>
      </main>

      {createReminder && (
        <div className="create-reminder-modal">
          <h2>Criar Lembrete</h2>
          <form className="create-reminder-form">
            <label htmlFor="title">Tarefa</label>
            <input type="text" id="title" name="title" required />
            <label htmlFor="date">Data</label>
            <input type="date" id="date" name="date" required />
            <div className="center">
              <input type="submit" value="Salvar" onClick={() => setCreateReminder(false)} /> 
            </div>
          </form>
        </div>
      )}

      <footer className="rodape">
        <nav>
          <a className= "create-reminder" href="#lembrete" onClick={toggleCreateReminder}>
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
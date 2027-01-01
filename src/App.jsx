import { useState, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarPlus } from '@fortawesome/free-regular-svg-icons';
import './App.css';

function App() {

  const[createReminder, setCreateReminder] = useState(false);
  
  const toggleCreateReminder = () => {
    event.preventDefault();
    setCreateReminder(true);
  };

  const autoIncrementId = useRef(1);
  const [erros, setErros] = useState("");
  const [reminders, setReminders] = useState([]);
  const today = new Date().toLocaleDateString('en-CA');

  function handleSubmit(event) {
    event.preventDefault();

    const title = event.target.title.value.trim();
    const descricao = event.target.descricao.value.trim();
    const date = event.target.date.value;
    const time = event.target.time.value;
    const reminder = event.target.reminder.value;

    if (!title) {
      setErros("Insira um título para a tarefa.");
      return;
    } else if (!descricao) {
      setErros("Insira uma descrição para a tarefa.");
      return;
    } else if (!date || date < Date.now()) {
      setErros("Insira uma data valida para a tarefa.");
      return;
    } else if(!time) {
      setErros("Insira uma hora para a tarefa.");
      return;
    } else if(!reminder) {
      setErros("Selecione uma opção de lembrete.");
      return;
    }

    const newReminder = {
      id: autoIncrementId.current++,
      title,
      descricao,
      date,
      time,
      reminder
    };
    setReminders([...reminders, newReminder]);
    setErros("");
    setCreateReminder(false);
    event.target.reset();
  }
  

  return (
    <div className="App">
      <header className="cabecalho">
        <h1>Lembretes</h1>
      </header>

      {createReminder && (
        <div className="background">
          <div className="create-reminder-modal">
            <button className="close-button" onClick={() => setCreateReminder(false)}>
              X
              </button>
            <h2>Criar Lembrete</h2>
            <form className="create-reminder-form" onSubmit={handleSubmit} noValidate>
                <div className="campo-wrapper">
                <label htmlFor="title">Tarefa</label>
                <input type="text" id="title" name="title" className={erros ? "input-erro" : ""} placeholder='Insira um titulo' />
                <label htmlFor="descricao">Descrição</label>
                <textarea id="descricao" name="descricao" className={erros ? "input-erro" : ""} placeholder='Insira uma descrição'></textarea>
                <label htmlFor="date">Data</label>
                <input type="date" id="date" name="date" min={today} className={erros ? "input-erro" : ""}/>
                <label htmlFor="time">Hora</label>
                <input type="time" id="time" name="time" className={erros ? "input-erro" : ""}/>
                <label htmlFor="reminder">Lembrete</label>
                <select id="reminder" name="reminder" className={erros ? "input-erro" : ""}>
                  <option value="">Selecione</option>
                  <option value="1 hora antes">1 hora antes</option>
                  <option value="2 horas antes">2 horas antes</option>
                  <option value="1 dia antes">1 dia antes</option>
                  <option value="2 dias antes">2 dias antes</option>
                </select>
                {erros && <span className="balao-erro">{erros}</span>}
              </div>
              <div className="center">
                <button type="submit" value="Salvar">Criar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {reminders.map((item) => (
        <div className="reminder-done">
        
        <h3>{item.title}</h3>
        <p>{item.descricao}</p>
        <div className="data-hora">
          <span className="data">Data: {item.date}</span>
            <br />
          <span className="hora">Hora de conclusão: {item.time}</span>
        </div>
        <span className="lembrete">Aviso: {item.reminder}</span>
      </div>
      ))}
      

      <footer className="rodape">
        <nav>
          <a className= "create-reminder" onClick={toggleCreateReminder}>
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
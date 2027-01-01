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
  const [data, setData] = useState({
    id: null,
    title: "",
    descricao: "",
    date: "",
    time: "",
    reminder: ""
  });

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
    } else if (!date) {
      setErros("Insira uma data para a tarefa.");
      return;
    } else if(!time) {
      setErros("Insira uma hora para a tarefa.");
      return;
    } else if(!reminder) {
      setErros("Selecione uma opção de lembrete.");
      return;
    }

    const data = {
      id: autoIncrementId.current++,
      title: event.target.title.value,
      descricao: event.target.descricao.value,
      date: event.target.date.value,
      time: event.target.time.value,
      reminder: event.target.reminder.value
    }
    setData(data);

    console.log('Lembrete criado com sucesso!');
    console.log('ID:', data.id);
    console.log('Tarefa:', data.title);
    console.log('Data:', data.date);
    console.log('Hora:', data.time);
    console.log('Lembrete:', data.reminder);

    setCreateReminder(false);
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
                <input type="date" id="date" name="date" className={erros ? "input-erro" : ""}/>
                <label htmlFor="time">Hora</label>
                <input type="time" id="time" name="time" className={erros ? "input-erro" : ""}/>
                <label htmlFor="reminder">Lembrete</label>
                <select id="reminder" name="reminder" className={erros ? "input-erro" : ""}>
                  <option value="">Selecione</option>
                  <option value="1hora antes">1 hora antes</option>
                  <option value="2horas antes">2 horas antes</option>
                  <option value="1dia antes">1 dia antes</option>
                  <option value="2dias antes">2 dias antes</option>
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


      <div className="reminder-done">
        <h3>{data.title}</h3>
        <p>{data.descricao}</p>
        <div className="data-hora">
          <span className="data">Data: {data.date}</span>
            <br />
          <span className="hora">Hora de conclusao: {data.time}</span>
        </div>
        <span className="lembrete">Aviso: {data.reminder}</span>
      </div>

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
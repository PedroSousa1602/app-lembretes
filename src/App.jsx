import { useState, useRef, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarPlus } from "@fortawesome/free-regular-svg-icons";
import { LocalNotifications } from "@capacitor/local-notifications";
import "./App.css";

function App() {
  const [createReminder, setCreateReminder] = useState(false);
  const [reminderDone, setReminderDone] = useState(false);
  const toggleCreateReminder = () => {
    setCreateReminder(true);
  };

  const toggledoneReminder = () => {
    setReminderDone(true);
  };

  const autoIncrementId = useRef(1);
  const [erros, setErros] = useState("");
  const [reminders, setReminders] = useState(() => {
    const storedReminders = localStorage.getItem("reminders");
    return storedReminders ? JSON.parse(storedReminders) : [];
  });

  useEffect(() => {
    localStorage.setItem("reminders", JSON.stringify(reminders));
  }, [reminders]);
  
  const today = new Date().toLocaleDateString("en-CA");

  async function handleSubmit(event) {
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
      setErros("Insira uma data valida para a tarefa.");
      return;
    } else if (!time) {
      setErros("Insira uma hora para a tarefa.");
      return;
    } else if (!reminder) {
      setErros("Selecione uma opção de lembrete.");
      return;
    }

    const newReminder = {
      id: autoIncrementId.current++,
      title,
      descricao,
      date,
      time,
      reminder,
    };
    setReminders([...reminders, newReminder]);
    setErros("");
    setCreateReminder(false);
    event.target.reset();
    await agendarNotificacao(newReminder);
  }

  useEffect(() => {
    const pedirPermissao = async () => {
      try {
        await LocalNotifications.requestPermissions();
      } catch (e) {
        console.log("Notificações não suportadas neste ambiente:", e);
      }
    };
    pedirPermissao();
  }, []);

    const agendarNotificacao = async (lembrete) => {
  if (!lembrete || typeof lembrete !== 'object') {
    console.log('ERRO: agendarNotificacao recebeu algo que não é um objeto:', lembrete);
    return;
  }

  console.log('1. Lembrete recebido:', JSON.stringify(lembrete));

  const dataTarefa = new Date(`${lembrete.date}T${lembrete.time}:00`);
  const aviso = String(lembrete.reminder || '');

  let minutosAntes = 0;
  if (aviso.includes('1 hora')) minutosAntes = 60;
  else if (aviso.includes('2 horas')) minutosAntes = 120;
  else if (aviso.includes('30 min')) minutosAntes = 30;

  const dataNotificacao = new Date(dataTarefa.getTime() - minutosAntes * 60 * 1000);
  console.log('2. Data tarefa:', dataTarefa.toString());
  console.log('3. Data notificação:', dataNotificacao.toString());
  console.log('4. Agora:', new Date().toString());

  if (isNaN(dataNotificacao.getTime())) {
    console.log('ERRO: data inválida! Verifica date e time:', lembrete.date, lembrete.time);
    return;
  }

  if (dataNotificacao <= new Date()) {
    console.log('PAROU: a hora da notificação já passou!');
    return;
  }

  try {
    await LocalNotifications.schedule({
      notifications: [
        {
          id: lembrete.id,
          title: lembrete.title || 'Lembrete',
          body: `${lembrete.descricao || ''} (${aviso})`.trim(),
          schedule: { at: dataNotificacao },
        },
      ],
    });
    console.log('5. Agendado com sucesso! ID:', lembrete.id);
  } catch (e) {
    console.error('ERRO ao agendar:', e);
  }
};

const cancelarNotificacao = async (id) => {
  try {
    await LocalNotifications.cancel({
      notifications: [{ id }],
    });
  } catch (e) {
    console.log('Erro ao cancelar notificação:', e);
  }
};

  return (
    <div className="App">
      <header className="cabecalho">
        <h1>Lembretes</h1>
      </header>

      {createReminder && (
        <div className="background">
          <div className="create-reminder-modal">
            <button
              className="close-button"
              onClick={() => setCreateReminder(false)}
            >
              X
            </button>
            <h2>Criar Lembrete</h2>
            <form
              className="create-reminder-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="campo-wrapper">
                <label htmlFor="title">Tarefa</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  className={erros ? "input-erro" : ""}
                  placeholder="Insira um titulo"
                />
                <label htmlFor="descricao">Descrição</label>
                <textarea
                  id="descricao"
                  name="descricao"
                  className={erros ? "input-erro" : ""}
                  placeholder="Insira uma descrição"
                ></textarea>
                <label htmlFor="date">Data</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  min={today}
                  className={erros ? "input-erro" : ""}
                />
                <label htmlFor="time">Hora</label>
                <input
                  type="time"
                  id="time"
                  name="time"
                  className={erros ? "input-erro" : ""}
                />
                <label htmlFor="reminder">Lembrete</label>
                <select
                  id="reminder"
                  name="reminder"
                  className={erros ? "input-erro" : ""}
                >
                  <option value="">Selecione</option>
                  <option value="20 min antes">20 min antes</option>
                  <option value="30 min antes">30 min antes</option>
                  <option value="1 hora antes">1 hora antes</option>
                  <option value="2 horas antes">2 horas antes</option>
                  <option value="1 dia antes">1 dia antes</option>
                  <option value="2 dias antes">2 dias antes</option>
                </select>
                {erros && <span className="balao-erro">{erros}</span>}
              </div>
              <div className="center">
                <button type="submit" value="Salvar">
                  Criar
                </button>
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
          <div className="alignment">
            <span className="lembrete">Aviso: {item.reminder}</span>
            <button className="done-button" onClick={toggledoneReminder}>
              Feito
            </button>
            {reminderDone && (
              <div className="confirmation-modal">
                <h3>Tens acerteza que ta feito?</h3>
                <div className=".modal-actions">
                  <button
                    className="confirmButton"
                    onClick={() => {
                      cancelarNotificacao(item.id);
                      setReminders(
                        reminders.filter((reminder) => reminder.id !== item.id),
                      );
                    }}
                  >
                    SIM
                  </button>
                  <button
                    className="cancelButton"
                    onClick={() => setReminderDone(false)}
                  >
                    NÃO
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}

      <footer className="rodape">
        <nav>
          <a className="create-reminder" onClick={toggleCreateReminder}>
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

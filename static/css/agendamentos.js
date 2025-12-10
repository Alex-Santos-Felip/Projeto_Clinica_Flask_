const calendarGrid = document.getElementById('calendarGrid');
const monthYear = document.getElementById('monthYear');
const prevMonth = document.getElementById('prevMonth');
const nextMonth = document.getElementById('nextMonth');

const modal = document.getElementById('modalAgendamento');
const closeModal = document.getElementById('closeModal');
const form = document.getElementById('formAgendamento');
const listaAgendamentos = document.getElementById('listaAgendamentos');

let today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();
let selectedDate = null;

let agendamentos = [];

const months = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];

function renderCalendar(month, year){
    calendarGrid.innerHTML = '';
    monthYear.textContent = `${months[month]} ${year}`;
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month+1, 0).getDate();

    for(let i=0;i<firstDay;i++){
        const empty = document.createElement('div');
        calendarGrid.appendChild(empty);
    }

    for(let day=1;day<=daysInMonth;day++){
        const dayElem = document.createElement('div');
        dayElem.classList.add('day');
        if(day===today.getDate() && month===today.getMonth() && year===today.getFullYear()){
            dayElem.classList.add('today');
        }
        dayElem.textContent = day;

        // badges
        const dayAgendamentos = agendamentos.filter(a => 
            a.date.getDate() === day &&
            a.date.getMonth() === month &&
            a.date.getFullYear() === year
        );
        dayAgendamentos.forEach(a => {
            const badge = document.createElement('span');
            badge.classList.add('badge', a.status.toLowerCase());
            badge.textContent = `${a.name} (${a.tipo})`;
            dayElem.appendChild(badge);
        });

        dayElem.addEventListener('click', () => {
            selectedDate = new Date(year, month, day);
            modal.style.display = 'flex';
        });

        calendarGrid.appendChild(dayElem);
    }
}

prevMonth.addEventListener('click', () => {
    currentMonth--; if(currentMonth<0){currentMonth=11; currentYear--;}
    renderCalendar(currentMonth,currentYear);
});
nextMonth.addEventListener('click', () => {
    currentMonth++; if(currentMonth>11){currentMonth=0; currentYear++;}
    renderCalendar(currentMonth,currentYear);
});

closeModal.addEventListener('click', ()=>{ modal.style.display='none'; });

form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const nome = form.querySelector('input[type="text"]').value;
    const hora = form.querySelector('input[type="time"]').value;
    const tipo = form.querySelector('select').value;
    const status = form.querySelectorAll('select')[1].value;

    if(!selectedDate) return;

    const agendamento = {name:nome, tipo:tipo, time:hora, date:selectedDate, status:status};
    agendamentos.push(agendamento);

    // adiciona na lista
    const card = document.createElement('div');
    card.classList.add('paciente-card');
    card.innerHTML = `<div class="info">
      <h3>${nome}</h3>
      <p>${tipo}</p>
      <p>${selectedDate.toLocaleDateString()} - ${hora}</p>
    </div>
    <div class="acoes">
      <span class="status ${status.toLowerCase()}">${status}</span>
    </div>`;
    listaAgendamentos.appendChild(card);

    form.reset();
    modal.style.display='none';
    renderCalendar(currentMonth,currentYear);
});

window.addEventListener('click', e => { if(e.target===modal) modal.style.display='none'; });

// inicializa calendário
renderCalendar(currentMonth,currentYear);

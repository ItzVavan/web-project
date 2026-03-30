if(document.getElementById('date-display')) {
    const options = { day: 'numeric', month: 'long' };
    document.getElementById('date-display').innerText = "Сегодня, " + new Date().toLocaleDateString('ru-RU', options);
}

function toggleMenu() {
    document.getElementById('nav').classList.toggle('active');
}

const slides = [
    {h: "Посети Каменный город", p: "Легендарные скалы в сердце тайги"},
    {h: "Сплав по реке Чусовой", p: "Маршруты для настоящих искателей приключений"},
    {h: "Кунгурская пещера", p: "Ледяное царство, открытое круглый год"}
];

let sIdx = 0;
const slideText = document.getElementById('slide-text');
const slideDesc = slideText ? slideText.nextElementSibling : null;

if (slideText && slideDesc) {
    setInterval(() => {
        slideText.style.opacity = 0;
        slideDesc.style.opacity = 0;

        setTimeout(() => {
            sIdx = (sIdx + 1) % slides.length;
            
            slideText.innerText = slides[sIdx].h;
            slideDesc.innerText = slides[sIdx].p;

            slideText.style.opacity = 1;
            slideDesc.style.opacity = 1;
        }, 800);
    }, 5000);
}

function initCalendar() {
    const calendarDays = document.getElementById('calendar-days');
    const monthYearText = document.getElementById('month-year');
    
    if (!calendarDays) return;

    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();

    const monthNames = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", 
                        "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];
    monthYearText.innerText = `${monthNames[month]} ${year}`;

    let firstDay = new Date(year, month, 1).getDay();
    firstDay = firstDay === 0 ? 6 : firstDay - 1;

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    calendarDays.innerHTML = '';
    for (let i = 0; i < firstDay; i++) {
        calendarDays.innerHTML += '<div class="calendar-day empty"></div>';
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const isToday = day === now.getDate() ? 'today' : '';
        calendarDays.innerHTML += `<div class="calendar-day ${isToday}">${day}</div>`;
    }
}

document.addEventListener('DOMContentLoaded', initCalendar);
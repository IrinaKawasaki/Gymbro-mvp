const tableBody = document.querySelector("#bookings-table tbody");
const emptyMessage = document.getElementById("empty-message");
const clearBtn = document.getElementById("clear-btn");

// Получаем записи
function getBookings() {
  return JSON.parse(localStorage.getItem("gymroBookings")) || [];
}

// Формат даты
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleString("ru-RU");
}

// Отрисовка таблицы
function renderBookings() {
  const bookings = getBookings();

  tableBody.innerHTML = "";

  if (bookings.length === 0) {
    emptyMessage.innerHTML = `
      <p class="message error">У вас пока нет записей.</p>
    `;
    return;
  }

  emptyMessage.innerHTML = "";

  bookings.forEach((booking) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${formatDate(booking.created_at)}</td>
      <td>${booking.client_name}</td>
      <td>${booking.email}</td>
      <td>${booking.workout_title}</td>
      <td>${booking.workout_date}</td>
      <td>${booking.workout_time}</td>
      <td><span class="status">${booking.status}</span></td>
    `;

    tableBody.appendChild(row);
  });
}

// Очистка записей
if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    if (confirm("Удалить все записи?")) {
      localStorage.removeItem("gymroBookings");
      renderBookings();
    }
  });
}

// Инициализация
renderBookings();
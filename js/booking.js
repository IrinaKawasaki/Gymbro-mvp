const bookingForm = document.getElementById("booking-form");
const workoutSelect = document.getElementById("workout");
const formMessage = document.getElementById("form-message");

const workoutIdInput = document.getElementById("workout_id");
const workoutTitleInput = document.getElementById("workout_title");
const workoutDateInput = document.getElementById("workout_date");
const workoutTimeInput = document.getElementById("workout_time");

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbz9s8G-zhZj_aviJaVbluEQZUiMVNtZtnQybrUzvXftxZV6MkSONUTZIjmIciuPIM01/exec";

// Получить параметр из URL
function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

// Обновить скрытые поля по выбранной тренировке
function updateHiddenWorkoutFields(selectedId) {
  const selectedWorkout = workouts.find(
    (workout) => String(workout.id) === String(selectedId)
  );

  if (!selectedWorkout) {
    workoutIdInput.value = "";
    workoutTitleInput.value = "";
    workoutDateInput.value = "";
    workoutTimeInput.value = "";
    return;
  }

  workoutIdInput.value = selectedWorkout.id;
  workoutTitleInput.value = selectedWorkout.title;
  workoutDateInput.value = selectedWorkout.date;
  workoutTimeInput.value = selectedWorkout.time;
}

// Заполнить select тренировками
function populateWorkoutSelect() {
  if (!workoutSelect) return;

  workoutSelect.innerHTML = `<option value="">Выберите тренировку</option>`;

  workouts.forEach((workout) => {
    const option = document.createElement("option");
    option.value = workout.id;
    option.textContent = `${workout.title} — ${workout.date} ${workout.time}`;
    workoutSelect.appendChild(option);
  });

  const selectedWorkoutId = getQueryParam("workoutId");
  if (selectedWorkoutId) {
    workoutSelect.value = selectedWorkoutId;
    updateHiddenWorkoutFields(selectedWorkoutId);
  }
}

// Сохранение записи в localStorage
function saveBookingToLocalStorage(bookingData) {
  const existingBookings =
    JSON.parse(localStorage.getItem("gymroBookings")) || [];

  existingBookings.push(bookingData);

  localStorage.setItem("gymroBookings", JSON.stringify(existingBookings));
}

// Показать сообщение
function showMessage(text, type) {
  if (!formMessage) return;

  formMessage.className = `message ${type}`;
  formMessage.textContent = text;
}

// Инициализация select
if (workoutSelect) {
  populateWorkoutSelect();

  workoutSelect.addEventListener("change", (e) => {
    updateHiddenWorkoutFields(e.target.value);
  });
}

// Отправка формы
if (bookingForm) {
  bookingForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const clientName = document.getElementById("client_name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const workoutId = workoutIdInput.value;
    const workoutTitle = workoutTitleInput.value;
    const workoutDate = workoutDateInput.value;
    const workoutTime = workoutTimeInput.value;
    const status = document.getElementById("status").value || "new";
    const source = document.getElementById("source").value || "web";
    const crmContactId =
      document.getElementById("crm_contact_id").value || "";

    if (!clientName || !email || !phone || !workoutId) {
      showMessage("Пожалуйста, заполните все поля формы.", "error");
      return;
    }

    const bookingData = {
      client_name: clientName,
      email: email,
      phone: phone,
      workout_id: workoutId,
      workout_title: workoutTitle,
      workout_date: workoutDate,
      workout_time: workoutTime,
      status: status,
      source: source,
      crm_contact_id: crmContactId
    };

    try {
      const formData = new FormData();

      Object.keys(bookingData).forEach((key) => {
        formData.append(key, bookingData[key]);
      });

      const response = await fetch(SCRIPT_URL, {
        method: "POST",
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        const savedBooking = {
          id: result.id || Date.now(),
          created_at: new Date().toISOString(),
          ...bookingData
        };

        saveBookingToLocalStorage(savedBooking);

        bookingForm.reset();

        workoutIdInput.value = "";
        workoutTitleInput.value = "";
        workoutDateInput.value = "";
        workoutTimeInput.value = "";

        populateWorkoutSelect();

        showMessage("Запись успешно сохранена.", "success");
      } else {
        showMessage("Ошибка при сохранении: " + result.message, "error");
      }
    } catch (error) {
      showMessage("Ошибка подключения: " + error.message, "error");
      console.error("Booking submit error:", error);
    }
  });
}

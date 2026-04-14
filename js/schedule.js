const workoutsList = document.getElementById("workouts-list");

if (workoutsList) {
  workouts.forEach((workout) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
  <h3>${workout.title}</h3>
  <div class="card-meta">
    <span><strong>Тренер:</strong> ${workout.trainer}</span>
    <span><strong>Дата:</strong> ${workout.date}</span>
    <span><strong>Время:</strong> ${workout.time}</span>
    <span><strong>Свободных мест:</strong> ${workout.slots}</span>
  </div>
  <a class="btn" href="booking.html?workoutId=${workout.id}">Записаться</a>
`;

    workoutsList.appendChild(card);
  });
}
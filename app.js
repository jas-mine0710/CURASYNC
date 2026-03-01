const storage = {
  patients: "curasync_patients",
  reminders: "curasync_reminders",
  rooms: "curasync_rooms",
  doctors: "curasync_doctors",
  appointments: "curasync_appointments"
};

const seedData = {
  patients: [
    { name: "Arjun Raman", age: 46, gender: "Male", condition: "Hypertension Monitoring" },
    { name: "Priya Nair", age: 33, gender: "Female", condition: "Migraine Evaluation" },
    { name: "Mohammed Irfan", age: 58, gender: "Male", condition: "Post-Cardiac Follow-up" },
    { name: "Sneha Iyer", age: 27, gender: "Female", condition: "Thyroid Management" }
  ],
  doctors: [
    { name: "Dr. Meera Krishnan", specialization: "Cardiology", experience: "14 Years", branch: "Chennai Central" },
    { name: "Dr. Vikram Reddy", specialization: "Neurology", experience: "11 Years", branch: "Bengaluru" },
    { name: "Dr. Asha Menon", specialization: "Oncology", experience: "16 Years", branch: "Hyderabad" },
    { name: "Dr. Pranav Joshi", specialization: "Orthopedics", experience: "9 Years", branch: "Pune" }
  ],
  appointments: [
    { patient: "Arjun Raman", doctor: "Dr. Meera Krishnan", department: "Cardiology", date: "2026-03-02", time: "09:30", status: "Confirmed" },
    { patient: "Priya Nair", doctor: "Dr. Vikram Reddy", department: "Neurology", date: "2026-03-03", time: "11:00", status: "Pending" },
    { patient: "Sneha Iyer", doctor: "Dr. Pranav Joshi", department: "Orthopedics", date: "2026-03-04", time: "15:15", status: "Confirmed" },
    { patient: "Mohammed Irfan", doctor: "Dr. Asha Menon", department: "Oncology", date: "2026-03-05", time: "12:45", status: "Rescheduled" }
  ],
  reminders: [
    { patient: "Arjun Raman", medication: "Amlodipine 5mg", date: "2026-03-01", time: "20:00" },
    { patient: "Priya Nair", medication: "Sumatriptan 50mg", date: "2026-03-02", time: "08:00" },
    { patient: "Mohammed Irfan", medication: "Atorvastatin 10mg", date: "2026-03-02", time: "21:00" },
    { patient: "Sneha Iyer", medication: "Levothyroxine 75mcg", date: "2026-03-03", time: "06:30" }
  ]
};

function getData(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch (error) {
    return [];
  }
}

function setData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function seedInitialData() {
  if (getData(storage.patients).length === 0) {
    setData(storage.patients, seedData.patients);
  }
  if (getData(storage.doctors).length === 0) {
    setData(storage.doctors, seedData.doctors);
  }
  if (getData(storage.appointments).length === 0) {
    setData(storage.appointments, seedData.appointments);
  }
  if (getData(storage.reminders).length === 0) {
    setData(storage.reminders, seedData.reminders);
  }
}

function initCounters() {
  const metrics = document.querySelectorAll(".metric-value");
  metrics.forEach((node) => {
    const target = Number(node.dataset.target || 0);
    let current = 0;
    const step = Math.max(1, Math.floor(target / 40));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      node.textContent = current.toLocaleString();
    }, 28);
  });
}

function initLogin() {
  const form = document.getElementById("loginForm");
  if (!form) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const role = document.getElementById("role").value;
    const message = document.getElementById("loginMessage");
    message.textContent = `Login successful as ${role}. Redirecting to dashboard...`;
    setTimeout(() => {
      window.location.href = `dashboard.html?role=${encodeURIComponent(role)}`;
    }, 700);
  });
}

function renderPatients() {
  const body = document.getElementById("patientTableBody");
  if (!body) {
    return;
  }
  const rows = getData(storage.patients);
  body.innerHTML = rows
    .map(
      (p) =>
        `<tr>
          <td data-label="Name">${p.name}</td>
          <td data-label="Age">${p.age}</td>
          <td data-label="Gender">${p.gender}</td>
          <td data-label="Condition">${p.condition}</td>
        </tr>`
    )
    .join("");
}

function initPatients() {
  const form = document.getElementById("patientForm");
  if (!form) {
    return;
  }
  renderPatients();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("patientName").value.trim();
    const age = document.getElementById("patientAge").value.trim();
    const gender = document.getElementById("patientGender").value;
    const condition = document.getElementById("patientCondition").value.trim();
    const list = getData(storage.patients);
    list.unshift({ name, age, gender, condition });
    setData(storage.patients, list);
    form.reset();
    renderPatients();
  });
}

function renderDoctors() {
  const body = document.getElementById("doctorTableBody");
  if (!body) {
    return;
  }
  const rows = getData(storage.doctors);
  body.innerHTML = rows
    .map(
      (d, index) =>
        `<tr>
          <td data-label="Doctor Name">${d.name}</td>
          <td data-label="Specialization">${d.specialization}</td>
          <td data-label="Experience">${d.experience}</td>
          <td data-label="Branch">${d.branch}</td>
          <td data-label="Actions">
            <button type="button" class="table-btn js-edit-doctor" data-index="${index}">Edit</button>
            <button type="button" class="table-btn danger js-delete-doctor" data-index="${index}">Delete</button>
          </td>
        </tr>`
    )
    .join("");
}

function renderAppointments() {
  const body = document.getElementById("appointmentTableBody");
  if (!body) {
    return;
  }
  const rows = getData(storage.appointments);
  body.innerHTML = rows
    .map(
      (a, index) =>
        `<tr>
          <td data-label="Patient">${a.patient}</td>
          <td data-label="Doctor">${a.doctor}</td>
          <td data-label="Department">${a.department}</td>
          <td data-label="Date">${a.date}</td>
          <td data-label="Time">${a.time}</td>
          <td data-label="Status">${a.status}</td>
          <td data-label="Actions">
            <button type="button" class="table-btn js-edit-appointment" data-index="${index}">Edit</button>
            <button type="button" class="table-btn danger js-delete-appointment" data-index="${index}">Delete</button>
          </td>
        </tr>`
    )
    .join("");
}

function resetDoctorFormState() {
  const editIndex = document.getElementById("doctorEditIndex");
  const submitBtn = document.getElementById("doctorSubmitBtn");
  const cancelBtn = document.getElementById("doctorCancelBtn");
  const form = document.getElementById("doctorForm");
  if (!editIndex || !submitBtn || !cancelBtn || !form) {
    return;
  }
  editIndex.value = "-1";
  submitBtn.textContent = "Add Doctor";
  cancelBtn.classList.add("hidden");
  form.reset();
}

function initDoctors() {
  const form = document.getElementById("doctorForm");
  const body = document.getElementById("doctorTableBody");
  const editIndex = document.getElementById("doctorEditIndex");
  const submitBtn = document.getElementById("doctorSubmitBtn");
  const cancelBtn = document.getElementById("doctorCancelBtn");
  if (!form || !body || !editIndex || !submitBtn || !cancelBtn) {
    return;
  }

  renderDoctors();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const doctor = {
      name: document.getElementById("doctorName").value.trim(),
      specialization: document.getElementById("doctorSpecialization").value.trim(),
      experience: document.getElementById("doctorExperience").value.trim(),
      branch: document.getElementById("doctorBranch").value.trim()
    };
    const list = getData(storage.doctors);
    const index = Number(editIndex.value);
    if (index >= 0) {
      list[index] = doctor;
    } else {
      list.unshift(doctor);
    }
    setData(storage.doctors, list);
    renderDoctors();
    resetDoctorFormState();
  });

  cancelBtn.addEventListener("click", resetDoctorFormState);

  body.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    if (target.classList.contains("js-delete-doctor")) {
      const index = Number(target.dataset.index);
      const list = getData(storage.doctors);
      list.splice(index, 1);
      setData(storage.doctors, list);
      renderDoctors();
      resetDoctorFormState();
    }

    if (target.classList.contains("js-edit-doctor")) {
      const index = Number(target.dataset.index);
      const doctor = getData(storage.doctors)[index];
      if (!doctor) {
        return;
      }
      document.getElementById("doctorName").value = doctor.name;
      document.getElementById("doctorSpecialization").value = doctor.specialization;
      document.getElementById("doctorExperience").value = doctor.experience;
      document.getElementById("doctorBranch").value = doctor.branch;
      editIndex.value = String(index);
      submitBtn.textContent = "Update Doctor";
      cancelBtn.classList.remove("hidden");
      form.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
}

function resetAppointmentFormState() {
  const editIndex = document.getElementById("appointmentEditIndex");
  const submitBtn = document.getElementById("appointmentSubmitBtn");
  const cancelBtn = document.getElementById("appointmentCancelBtn");
  const form = document.getElementById("appointmentForm");
  if (!editIndex || !submitBtn || !cancelBtn || !form) {
    return;
  }
  editIndex.value = "-1";
  submitBtn.textContent = "Add Appointment";
  cancelBtn.classList.add("hidden");
  form.reset();
}

function initAppointments() {
  const form = document.getElementById("appointmentForm");
  const body = document.getElementById("appointmentTableBody");
  const editIndex = document.getElementById("appointmentEditIndex");
  const submitBtn = document.getElementById("appointmentSubmitBtn");
  const cancelBtn = document.getElementById("appointmentCancelBtn");
  if (!form || !body || !editIndex || !submitBtn || !cancelBtn) {
    return;
  }

  renderAppointments();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const appointment = {
      patient: document.getElementById("appointmentPatient").value.trim(),
      doctor: document.getElementById("appointmentDoctor").value.trim(),
      department: document.getElementById("appointmentDepartment").value.trim(),
      date: document.getElementById("appointmentDate").value,
      time: document.getElementById("appointmentTime").value,
      status: document.getElementById("appointmentStatus").value
    };
    const list = getData(storage.appointments);
    const index = Number(editIndex.value);
    if (index >= 0) {
      list[index] = appointment;
    } else {
      list.unshift(appointment);
    }
    setData(storage.appointments, list);
    renderAppointments();
    resetAppointmentFormState();
  });

  cancelBtn.addEventListener("click", resetAppointmentFormState);

  body.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    if (target.classList.contains("js-delete-appointment")) {
      const index = Number(target.dataset.index);
      const list = getData(storage.appointments);
      list.splice(index, 1);
      setData(storage.appointments, list);
      renderAppointments();
      resetAppointmentFormState();
    }

    if (target.classList.contains("js-edit-appointment")) {
      const index = Number(target.dataset.index);
      const appointment = getData(storage.appointments)[index];
      if (!appointment) {
        return;
      }
      document.getElementById("appointmentPatient").value = appointment.patient;
      document.getElementById("appointmentDoctor").value = appointment.doctor;
      document.getElementById("appointmentDepartment").value = appointment.department;
      document.getElementById("appointmentDate").value = appointment.date;
      document.getElementById("appointmentTime").value = appointment.time;
      document.getElementById("appointmentStatus").value = appointment.status;
      editIndex.value = String(index);
      submitBtn.textContent = "Update Appointment";
      cancelBtn.classList.remove("hidden");
      form.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
}

function renderReminders() {
  const listNode = document.getElementById("reminderList");
  if (!listNode) {
    return;
  }
  const list = getData(storage.reminders);
  listNode.innerHTML = list
    .map((r) => {
      const when = new Date(`${r.date}T${r.time}`);
      const state = when < new Date() ? "Due now / missed" : "Scheduled";
      return `<li><strong>${r.patient}</strong> - ${r.medication}<small>${r.date} ${r.time} (${state})</small></li>`;
    })
    .join("");
}

function initReminders() {
  const form = document.getElementById("reminderForm");
  if (!form) {
    return;
  }
  renderReminders();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const patient = document.getElementById("reminderPatient").value.trim();
    const medication = document.getElementById("medicationName").value.trim();
    const date = document.getElementById("reminderDate").value;
    const time = document.getElementById("reminderTime").value;
    const list = getData(storage.reminders);
    list.unshift({ patient, medication, date, time });
    setData(storage.reminders, list);
    form.reset();
    renderReminders();
  });
}

function renderRooms() {
  const body = document.getElementById("roomTableBody");
  if (!body) {
    return;
  }
  const list = getData(storage.rooms);
  body.innerHTML = list
    .map(
      (r) =>
        `<tr>
          <td data-label="Patient">${r.patient}</td>
          <td data-label="Room Type">${r.type}</td>
          <td data-label="Check-In">${r.checkIn}</td>
          <td data-label="Check-Out">${r.checkOut}</td>
        </tr>`
    )
    .join("");
}

function initRooms() {
  const form = document.getElementById("roomForm");
  if (!form) {
    return;
  }
  renderRooms();
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const patient = document.getElementById("roomPatient").value.trim();
    const type = document.getElementById("roomType").value;
    const checkIn = document.getElementById("checkIn").value;
    const checkOut = document.getElementById("checkOut").value;
    const list = getData(storage.rooms);
    list.unshift({ patient, type, checkIn, checkOut });
    setData(storage.rooms, list);
    form.reset();
    renderRooms();
  });
}

function initRoleLabel() {
  const label = document.getElementById("currentRole");
  if (!label) {
    return;
  }
  const params = new URLSearchParams(window.location.search);
  const role = params.get("role");
  if (role) {
    label.textContent = role;
  }
}

function initRevenueChart() {
  const canvas = document.getElementById("revenueChart");
  if (!canvas || typeof Chart === "undefined") {
    return;
  }

  const ctx = canvas.getContext("2d");
  const gradient = ctx.createLinearGradient(0, 0, 0, 280);
  gradient.addColorStop(0, "rgba(13, 211, 197, 0.55)");
  gradient.addColorStop(1, "rgba(39, 164, 255, 0.03)");

  const data = [4.2, 4.9, 5.1, 5.6, 6.0, 6.8, 7.4, 7.0, 7.8, 8.1, 8.6, 9.2];
  new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      datasets: [
        {
          label: "Revenue (in Crore INR)",
          data,
          borderColor: "#2be3d8",
          backgroundColor: gradient,
          fill: true,
          borderWidth: 3,
          tension: 0.35,
          pointRadius: 4,
          pointBackgroundColor: "#ffc18b"
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          labels: {
            color: "#d5efff"
          }
        }
      },
      scales: {
        x: {
          ticks: { color: "#b6d9ee" },
          grid: { color: "rgba(135, 186, 215, 0.15)" }
        },
        y: {
          ticks: { color: "#b6d9ee" },
          grid: { color: "rgba(135, 186, 215, 0.15)" }
        }
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  seedInitialData();
  initCounters();
  initLogin();
  initRoleLabel();
  initPatients();
  initDoctors();
  initAppointments();
  initReminders();
  initRooms();
  initRevenueChart();
});

const API = "http://localhost:9090/api";
async function loadDashboard() {

    const response = await fetch(`${API}/dashboard`);
    const data = await response.json();

    if(document.getElementById("patientsCount")){
        document.getElementById("patientsCount").innerText =
            data.totalPatients;
    }

    if(document.getElementById("doctorsCount")){
        document.getElementById("doctorsCount").innerText =
            data.totalDoctors;
    }

    if(document.getElementById("appointmentsCount")){
        document.getElementById("appointmentsCount").innerText =
            data.totalAppointments;
    }
}

// Load Patients
async function loadPatients() {

    const response = await fetch(`${API}/patients`);
    const patients = await response.json();

    let html = "";

    patients.forEach(p => {

        html += `
<tr>
    <td>${p.patientId}</td>
    <td>${p.firstName}</td>
    <td>${p.lastName}</td>
    <td>${p.phone}</td>

    <td>

        <button class="btn btn-warning btn-sm"
                onclick="editPatient(${p.patientId})">
            Edit
        </button>

        <button class="btn btn-danger btn-sm"
                onclick="deletePatient(${p.patientId})">
            Delete
        </button>

    </td>

</tr>
`;
    });

    const patientDiv = document.getElementById("patients");

    if(patientDiv){
        patientDiv.innerHTML = html;
    }
}

// Add Patient
async function addPatient() {

    const patient = {

        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        gender: document.getElementById("gender").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value
    };

    const response = await fetch(`${API}/patients`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(patient)
    });

    if (response.ok) {

        alert("Patient Added Successfully");

        document.getElementById("firstName").value = "";
        document.getElementById("lastName").value = "";
        document.getElementById("gender").value = "";
        document.getElementById("phone").value = "";
        document.getElementById("email").value = "";

        loadPatients();
    }
}

// Delete Patient
async function deletePatient(id) {

    await fetch(`${API}/patients/${id}`, {
        method: "DELETE"
    });

    loadPatients();
}

// Update Patient
async function editPatient(id) {

    const firstName = prompt("Enter First Name");
    const lastName = prompt("Enter Last Name");
    const gender = prompt("Enter Gender");
    const phone = prompt("Enter Phone");
    const email = prompt("Enter Email");

    const patient = {
        firstName,
        lastName,
        gender,
        phone,
        email
    };

    await fetch(`${API}/patients/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(patient)
    });

    loadPatients();
}


// ================= DOCTORS =================

// Load Doctors
async function loadDoctors() {

    const response = await fetch(`${API}/doctors`);
    const doctors = await response.json();

    let html = "";

    doctors.forEach(d => {

        html += `
<tr>

    <td>${d.doctorId}</td>
    <td>${d.doctorName}</td>
    <td>${d.specialization}</td>
    <td>${d.phone}</td>

    <td>

        <button class="btn btn-warning btn-sm"
                onclick="editDoctor(${d.doctorId})">
            Edit
        </button>

        <button class="btn btn-danger btn-sm"
                onclick="deleteDoctor(${d.doctorId})">
            Delete
        </button>

    </td>

</tr>
`;
    });

    const doctorDiv = document.getElementById("doctors");

    if (doctorDiv) {
        doctorDiv.innerHTML = html;
    }
}

// Add Doctor
async function addDoctor() {

    const doctor = {

        doctorName: document.getElementById("doctorName").value,
        specialization: document.getElementById("specialization").value,
        phone: document.getElementById("doctorPhone").value,
        email: document.getElementById("doctorEmail").value
    };

    const response = await fetch(`${API}/doctors`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(doctor)
    });

    if(response.ok){

        alert("Doctor Added Successfully");

        loadDoctors();
    }
}

// Delete Doctor
async function deleteDoctor(id) {

    await fetch(`${API}/doctors/${id}`, {
        method: "DELETE"
    });

    loadDoctors();
}

// Update Doctor
async function editDoctor(id) {

    const doctorName = prompt("Doctor Name");
    const specialization = prompt("Specialization");
    const phone = prompt("Phone");
    const email = prompt("Email");

    const doctor = {
        doctorName,
        specialization,
        phone,
        email
    };

    await fetch(`${API}/doctors/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(doctor)
    });

    loadDoctors();
}
if(document.getElementById("patients")){
    loadPatients();
}

if(document.getElementById("doctors")){
    loadDoctors();
}
// ================= APPOINTMENTS =================

// Load Appointments
async function loadAppointments() {

    const response = await fetch(`${API}/appointments`);
    const appointments = await response.json();

    let html = "";

    appointments.forEach(a => {

        html += `
<tr>

    <td>${a.appointmentId}</td>
    <td>${a.patientId}</td>
    <td>${a.doctorId}</td>
    <td>${a.appointmentDate}</td>
    <td>${a.status}</td>

    <td>

        <button class="btn btn-warning btn-sm"
                onclick="editAppointment(${a.appointmentId})">
            Edit
        </button>

        <button class="btn btn-danger btn-sm"
                onclick="deleteAppointment(${a.appointmentId})">
            Delete
        </button>

    </td>

</tr>
`;
    });

    const appointmentDiv = document.getElementById("appointments");

    if (appointmentDiv) {
        appointmentDiv.innerHTML = html;
    }
}

// Add Appointment
async function bookAppointment() {

    const appointment = {

        patientId: parseInt(document.getElementById("patientId").value),
        doctorId: parseInt(document.getElementById("doctorId").value),
        appointmentDate: document.getElementById("appointmentDate").value,
        appointmentTime: document.getElementById("appointmentTime").value
    };

    const response = await fetch(`${API}/appointments`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(appointment)
    });

    if(response.ok){

        alert("Appointment Booked Successfully");

        loadAppointments();
    }
}

// Delete Appointment
async function deleteAppointment(id) {

    await fetch(`${API}/appointments/${id}`, {
        method: "DELETE"
    });

    loadAppointments();
}

// Update Appointment
async function editAppointment(id) {

    const patientId = prompt("Patient ID");
    const doctorId = prompt("Doctor ID");
    const appointmentDate = prompt("Appointment Date (YYYY-MM-DD)");
    const appointmentTime = prompt("Appointment Time");
    const status = prompt("Status (BOOKED/COMPLETED/CANCELLED)");

    const appointment = {

        patientId: parseInt(patientId),
        doctorId: parseInt(doctorId),
        appointmentDate,
        appointmentTime,
        status
    };

    await fetch(`${API}/appointments/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(appointment)
    });

    loadAppointments();
}
if(document.getElementById("patients")){
    loadPatients();
}

if(document.getElementById("doctors")){
    loadDoctors();
}

if(document.getElementById("appointments")){
    loadAppointments();
}

if(document.getElementById("patientsCount")){
    loadDashboard();
}
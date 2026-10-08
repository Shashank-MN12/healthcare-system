package healthcare_system.controller;

import healthcare_system.entity.Appointment;
import healthcare_system.repository.AppointmentRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    private final AppointmentRepository repository;

    public AppointmentController(AppointmentRepository repository) {
        this.repository = repository;
    }

    // Get All Appointments
    @GetMapping
    public List<Appointment> getAllAppointments() {
        return repository.findAll();
    }

    // Get Appointment By ID
    @GetMapping("/{id}")
    public Appointment getAppointmentById(@PathVariable Long id) {
        return repository.findById(id).orElse(null);
    }

    // Book Appointment
    @PostMapping
    public Appointment bookAppointment(@RequestBody Appointment appointment) {
        appointment.setStatus("BOOKED");
        return repository.save(appointment);
    }

    // Update Appointment
    @PutMapping("/{id}")
    public Appointment updateAppointment(@PathVariable Long id,
                                         @RequestBody Appointment appointment) {

        Appointment existing = repository.findById(id).orElse(null);

        if (existing == null) {
            return null;
        }

        existing.setPatientId(appointment.getPatientId());
        existing.setDoctorId(appointment.getDoctorId());
        existing.setAppointmentDate(appointment.getAppointmentDate());
        existing.setAppointmentTime(appointment.getAppointmentTime());
        existing.setStatus(appointment.getStatus());

        return repository.save(existing);
    }

    // Delete Appointment
    @DeleteMapping("/{id}")
    public String deleteAppointment(@PathVariable Long id) {
        repository.deleteById(id);
        return "Appointment Deleted Successfully";
    }
}
package healthcare_system.controller;

import healthcare_system.entity.Doctor;
import healthcare_system.repository.DoctorRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/doctors")
public class DoctorController {

    private final DoctorRepository repository;

    public DoctorController(DoctorRepository repository) {
        this.repository = repository;
    }

    // Get All Doctors
    @GetMapping
    public List<Doctor> getAllDoctors() {
        return repository.findAll();
    }

    // Get Doctor By ID
    @GetMapping("/{id}")
    public Doctor getDoctorById(@PathVariable Long id) {
        return repository.findById(id).orElse(null);
    }

    // Add Doctor
    @PostMapping
    public Doctor addDoctor(@RequestBody Doctor doctor) {
        return repository.save(doctor);
    }

    // Update Doctor
    @PutMapping("/{id}")
    public Doctor updateDoctor(@PathVariable Long id,
                               @RequestBody Doctor doctor) {

        Doctor existing = repository.findById(id).orElse(null);

        if (existing == null) {
            return null;
        }

        existing.setDoctorName(doctor.getDoctorName());
        existing.setSpecialization(doctor.getSpecialization());
        existing.setPhone(doctor.getPhone());
        existing.setEmail(doctor.getEmail());

        return repository.save(existing);
    }

    // Delete Doctor
    @DeleteMapping("/{id}")
    public String deleteDoctor(@PathVariable Long id) {
        repository.deleteById(id);
        return "Doctor Deleted Successfully";
    }
}
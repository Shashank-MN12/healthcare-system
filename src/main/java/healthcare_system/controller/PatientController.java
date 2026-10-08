package healthcare_system.controller;

import healthcare_system.entity.Patient;
import healthcare_system.repository.PatientRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/patients")
public class PatientController {

    private final PatientRepository repository;

    public PatientController(PatientRepository repository) {
        this.repository = repository;
    }

    // Get All Patients
    @GetMapping
    public List<Patient> getAllPatients() {
        return repository.findAll();
    }

    // Get Patient By ID
    @GetMapping("/{id}")
    public Patient getPatientById(@PathVariable Long id) {
        return repository.findById(id).orElse(null);
    }

    // Add Patient
    @PostMapping
    public Patient addPatient(@RequestBody Patient patient) {
        return repository.save(patient);
    }

    // Update Patient
    @PutMapping("/{id}")
    public Patient updatePatient(@PathVariable Long id,
                                 @RequestBody Patient patient) {

        Patient existing = repository.findById(id).orElse(null);

        if (existing == null) {
            return null;
        }

        existing.setFirstName(patient.getFirstName());
        existing.setLastName(patient.getLastName());
        existing.setGender(patient.getGender());
        existing.setPhone(patient.getPhone());
        existing.setEmail(patient.getEmail());

        return repository.save(existing);
    }

    // Delete Patient
    @DeleteMapping("/{id}")
    public String deletePatient(@PathVariable Long id) {
        repository.deleteById(id);
        return "Patient Deleted Successfully";
    }
}
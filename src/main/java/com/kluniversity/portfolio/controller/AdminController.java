package com.kluniversity.portfolio.controller;

import com.kluniversity.portfolio.dto.FeedbackRequest;
import com.kluniversity.portfolio.entity.*;
import com.kluniversity.portfolio.repository.*;
import com.kluniversity.portfolio.service.ProjectService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.*;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired private ProjectService projectService;
    @Autowired private UserRepository userRepository;
    @Autowired private ProjectRepository projectRepository;

    @GetMapping("/projects")
    public ResponseEntity<List<Project>> getAllProjects() {
        return ResponseEntity.ok(projectService.getAllProjects());
    }

    @GetMapping("/projects/{id}")
    public ResponseEntity<?> getProject(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(projectService.getProjectById(id));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/projects/{id}/feedback")
    public ResponseEntity<?> addFeedback(@PathVariable Long id,
                                          @Valid @RequestBody FeedbackRequest req,
                                          Principal principal) {
        try {
            Feedback feedback = projectService.addFeedback(id, req, principal.getName());
            return ResponseEntity.status(HttpStatus.CREATED).body(feedback);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PatchMapping("/projects/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id,
                                           @RequestBody Map<String, String> body) {
        try {
            Project updated = projectService.updateStatus(id, body.get("status"));
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/students")
    public ResponseEntity<?> getAllStudents() {
        List<User> students = userRepository.findAll().stream()
            .filter(u -> u.getRole() == User.Role.STUDENT)
            .toList();
        return ResponseEntity.ok(students);
    }

    @GetMapping("/stats")
    public ResponseEntity<?> getAdminStats() {
        long totalStudents = userRepository.findAll().stream()
            .filter(u -> u.getRole() == User.Role.STUDENT).count();
        long totalProjects = projectRepository.count();
        long underReview = projectRepository.countUnderReview();
        return ResponseEntity.ok(Map.of(
            "totalStudents", totalStudents,
            "totalProjects", totalProjects,
            "underReview", underReview
        ));
    }
}

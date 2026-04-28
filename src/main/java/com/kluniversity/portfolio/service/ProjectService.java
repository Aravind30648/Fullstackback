package com.kluniversity.portfolio.service;

import com.kluniversity.portfolio.dto.FeedbackRequest;
import com.kluniversity.portfolio.dto.ProjectRequest;
import com.kluniversity.portfolio.entity.*;
import com.kluniversity.portfolio.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectService {

    @Autowired private ProjectRepository projectRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private FeedbackRepository feedbackRepository;

    public Project createProject(ProjectRequest req, String email) {
        User student = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        Project project = Project.builder()
            .title(req.getTitle())
            .description(req.getDescription())
            .techStack(req.getTechStack())
            .githubUrl(req.getGithubUrl())
            .liveUrl(req.getLiveUrl())
            .imageUrl(req.getImageUrl())
            .milestones(req.getMilestones())
            .status(req.getStatus() != null ? req.getStatus() : Project.ProjectStatus.PENDING)
            .student(student)
            .build();
        return projectRepository.save(project);
    }

    public List<Project> getMyProjects(String email) {
        User student = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        return projectRepository.findByStudentOrderByCreatedAtDesc(student);
    }

    public List<Project> getAllProjects() {
        return projectRepository.findAllByOrderByCreatedAtDesc();
    }

    public Project getProjectById(Long id) {
        return projectRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Project not found with id: " + id));
    }

    public Project updateProject(Long id, ProjectRequest req, String email) {
        Project project = getProjectById(id);
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        if (!project.getStudent().getId().equals(user.getId())
                && user.getRole() != User.Role.ADMIN) {
            throw new AccessDeniedException("Not authorized to update this project");
        }
        project.setTitle(req.getTitle());
        project.setDescription(req.getDescription());
        project.setTechStack(req.getTechStack());
        project.setGithubUrl(req.getGithubUrl());
        project.setLiveUrl(req.getLiveUrl());
        project.setImageUrl(req.getImageUrl());
        project.setMilestones(req.getMilestones());
        if (req.getStatus() != null) project.setStatus(req.getStatus());
        return projectRepository.save(project);
    }

    public void deleteProject(Long id, String email) {
        Project project = getProjectById(id);
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        if (!project.getStudent().getId().equals(user.getId())
                && user.getRole() != User.Role.ADMIN) {
            throw new AccessDeniedException("Not authorized to delete this project");
        }
        projectRepository.delete(project);
    }

    public Feedback addFeedback(Long projectId, FeedbackRequest req, String adminEmail) {
        Project project = getProjectById(projectId);
        User admin = userRepository.findByEmail(adminEmail)
            .orElseThrow(() -> new RuntimeException("Admin not found"));
        Feedback feedback = Feedback.builder()
            .project(project)
            .admin(admin)
            .comment(req.getComment())
            .grade(req.getGrade())
            .build();
        return feedbackRepository.save(feedback);
    }

    public Project updateStatus(Long id, String status) {
        Project project = getProjectById(id);
        project.setStatus(Project.ProjectStatus.valueOf(status));
        return projectRepository.save(project);
    }

    public Object getStudentStats(String email) {
        User student = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        long total = projectRepository.countByStudent(student);
        long completed = projectRepository.countCompletedByStudent(student);
        return new java.util.HashMap<String, Object>() {{
            put("total", total);
            put("completed", completed);
            put("inProgress", total - completed);
        }};
    }
}

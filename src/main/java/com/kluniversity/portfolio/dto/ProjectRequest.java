package com.kluniversity.portfolio.dto;

import com.kluniversity.portfolio.entity.Project;
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class ProjectRequest {
    @NotBlank(message = "Title is required")
    @Size(min = 3, max = 100, message = "Title must be 3-100 characters")
    private String title;

    @NotBlank(message = "Description is required")
    @Size(min = 20, message = "Description must be at least 20 characters")
    private String description;

    @NotBlank(message = "Tech stack is required")
    private String techStack;

    private String githubUrl;
    private String liveUrl;
    private String imageUrl;
    private String milestones;
    private Project.ProjectStatus status;
}

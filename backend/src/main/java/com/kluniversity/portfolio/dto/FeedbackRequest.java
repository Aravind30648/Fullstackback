package com.kluniversity.portfolio.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class FeedbackRequest {
    @NotBlank(message = "Comment is required")
    private String comment;
    private String grade;
}

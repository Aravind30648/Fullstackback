package com.kluniversity.portfolio.dto;

import lombok.Data;

@Data
public class PortfolioRequest {
    private String bio;
    private String skills;
    private String linkedinUrl;
    private String githubUrl;
    private String websiteUrl;
    private String achievements;
    private String profileImage;
}

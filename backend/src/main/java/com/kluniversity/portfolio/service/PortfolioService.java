package com.kluniversity.portfolio.service;

import com.kluniversity.portfolio.dto.PortfolioRequest;
import com.kluniversity.portfolio.entity.*;
import com.kluniversity.portfolio.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PortfolioService {

    @Autowired private PortfolioRepository portfolioRepository;
    @Autowired private UserRepository userRepository;

    public Portfolio getMyPortfolio(String email) {
        User student = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        return portfolioRepository.findByStudent(student)
            .orElseGet(() -> Portfolio.builder().student(student).build());
    }

    public Portfolio getPortfolioByStudentId(Long studentId) {
        return portfolioRepository.findByStudentId(studentId)
            .orElseThrow(() -> new RuntimeException("Portfolio not found"));
    }

    public Portfolio savePortfolio(PortfolioRequest req, String email) {
        User student = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        Portfolio portfolio = portfolioRepository.findByStudent(student)
            .orElse(Portfolio.builder().student(student).build());
        portfolio.setBio(req.getBio());
        portfolio.setSkills(req.getSkills());
        portfolio.setLinkedinUrl(req.getLinkedinUrl());
        portfolio.setGithubUrl(req.getGithubUrl());
        portfolio.setWebsiteUrl(req.getWebsiteUrl());
        portfolio.setAchievements(req.getAchievements());
        portfolio.setProfileImage(req.getProfileImage());
        return portfolioRepository.save(portfolio);
    }
}

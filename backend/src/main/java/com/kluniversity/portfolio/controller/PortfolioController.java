package com.kluniversity.portfolio.controller;

import com.kluniversity.portfolio.dto.PortfolioRequest;
import com.kluniversity.portfolio.entity.Portfolio;
import com.kluniversity.portfolio.service.PortfolioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.Map;

@RestController
@RequestMapping("/api/portfolio")
public class PortfolioController {

    @Autowired private PortfolioService portfolioService;

    @GetMapping("/me")
    public ResponseEntity<?> getMyPortfolio(Principal principal) {
        try {
            Portfolio portfolio = portfolioService.getMyPortfolio(principal.getName());
            return ResponseEntity.ok(portfolio);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<?> getByStudentId(@PathVariable Long studentId) {
        try {
            return ResponseEntity.ok(portfolioService.getPortfolioByStudentId(studentId));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/me")
    public ResponseEntity<?> savePortfolio(@RequestBody PortfolioRequest request, Principal principal) {
        try {
            Portfolio saved = portfolioService.savePortfolio(request, principal.getName());
            return ResponseEntity.ok(saved);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}

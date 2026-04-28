package com.kluniversity.portfolio.config;

import com.kluniversity.portfolio.entity.*;
import com.kluniversity.portfolio.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired private UserRepository userRepository;
    @Autowired private ProjectRepository projectRepository;
    @Autowired private PortfolioRepository portfolioRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) {
            System.out.println("Database already initialized. Skipping sample data creation.");
            return;
        }

        // Create Admin
        User admin = User.builder()
            .name("Dr. Ravi Kumar")
            .email("admin@kluniversity.in")
            .password(passwordEncoder.encode("admin123"))
            .role(User.Role.ADMIN)
            .build();
        admin = userRepository.save(admin);

        // Create Students
        User student1 = User.builder()
            .name("Aravind Polkam")
            .email("student@kluniversity.in")
            .password(passwordEncoder.encode("student123"))
            .rollNumber("2100030001")
            .role(User.Role.STUDENT)
            .build();
        student1 = userRepository.save(student1);

        User student2 = User.builder()
            .name("Priya Sharma")
            .email("priya@kluniversity.in")
            .password(passwordEncoder.encode("student123"))
            .rollNumber("2100030002")
            .role(User.Role.STUDENT)
            .build();
        student2 = userRepository.save(student2);

        // Create Sample Projects
        projectRepository.save(Project.builder()
            .title("Smart Attendance System")
            .description("A facial recognition based attendance system using OpenCV and Python. The system automatically marks attendance when a student's face is recognized in real-time camera feed.")
            .techStack("Python, OpenCV, Flask, React, MySQL")
            .githubUrl("https://github.com/aravind/smart-attendance")
            .liveUrl("https://smart-attendance.demo.com")
            .status(Project.ProjectStatus.COMPLETED)
            .milestones("[{\"title\":\"Research & Design\",\"done\":true},{\"title\":\"Face Detection Module\",\"done\":true},{\"title\":\"Web Dashboard\",\"done\":true}]")
            .student(student1)
            .build());

        projectRepository.save(Project.builder()
            .title("E-Commerce Platform")
            .description("A full-featured e-commerce web application with product listings, cart, checkout, and payment integration. Supports multiple vendors and product categories.")
            .techStack("React, Spring Boot, MySQL, Stripe API")
            .githubUrl("https://github.com/aravind/ecommerce")
            .status(Project.ProjectStatus.IN_PROGRESS)
            .milestones("[{\"title\":\"UI Design\",\"done\":true},{\"title\":\"Backend API\",\"done\":true},{\"title\":\"Payment Integration\",\"done\":false}]")
            .student(student1)
            .build());

        projectRepository.save(Project.builder()
            .title("Healthcare Chatbot")
            .description("An AI-powered chatbot for preliminary medical diagnosis. Uses NLP to understand symptoms and suggest possible conditions, integrated with appointment booking system.")
            .techStack("Python, NLP, TensorFlow, React, Node.js")
            .githubUrl("https://github.com/priya/healthcare-bot")
            .status(Project.ProjectStatus.UNDER_REVIEW)
            .milestones("[{\"title\":\"Dataset Collection\",\"done\":true},{\"title\":\"Model Training\",\"done\":true},{\"title\":\"Integration\",\"done\":false}]")
            .student(student2)
            .build());

        // Create Portfolios
        portfolioRepository.save(Portfolio.builder()
            .student(student1)
            .bio("Final year CSE student at KL University, passionate about full-stack development and AI/ML. Looking for opportunities to build innovative solutions.")
            .skills("Java, Python, React, Spring Boot, MySQL, Machine Learning")
            .linkedinUrl("https://linkedin.com/in/aravind-polkam")
            .githubUrl("https://github.com/aravind")
            .achievements("- Winner of KL Hackathon 2024\n- Google Developer Student Club Member\n- Published research paper on facial recognition")
            .build());

        portfolioRepository.save(Portfolio.builder()
            .student(student2)
            .bio("Passionate about healthcare technology and AI. CSE student with focus on machine learning applications in medical domain.")
            .skills("Python, TensorFlow, React, Node.js, NLP")
            .linkedinUrl("https://linkedin.com/in/priya-sharma")
            .githubUrl("https://github.com/priya")
            .achievements("- Runner-up at State Level Hackathon\n- Published in IEEE Student Journal\n- AWS Cloud Practitioner Certified")
            .build());

        System.out.println("\n========================================");
        System.out.println("  KL University Platform Ready! 🎓");
        System.out.println("  Admin:   admin@kluniversity.in / admin123");
        System.out.println("  Student: student@kluniversity.in / student123");
        System.out.println("  H2 Console: http://localhost:8080/h2-console");
        System.out.println("========================================\n");
    }
}

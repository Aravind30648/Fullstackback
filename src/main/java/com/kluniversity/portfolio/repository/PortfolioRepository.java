package com.kluniversity.portfolio.repository;

import com.kluniversity.portfolio.entity.Portfolio;
import com.kluniversity.portfolio.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PortfolioRepository extends JpaRepository<Portfolio, Long> {
    Optional<Portfolio> findByStudent(User student);
    Optional<Portfolio> findByStudentId(Long studentId);
}

package com.kluniversity.portfolio.repository;

import com.kluniversity.portfolio.entity.Project;
import com.kluniversity.portfolio.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {
    List<Project> findByStudentOrderByCreatedAtDesc(User student);
    List<Project> findAllByOrderByCreatedAtDesc();

    @Query("SELECT COUNT(p) FROM Project p WHERE p.student = :student")
    long countByStudent(User student);

    @Query("SELECT COUNT(p) FROM Project p WHERE p.status = 'COMPLETED' AND p.student = :student")
    long countCompletedByStudent(User student);

    @Query("SELECT COUNT(p) FROM Project p WHERE p.status = 'UNDER_REVIEW'")
    long countUnderReview();
}

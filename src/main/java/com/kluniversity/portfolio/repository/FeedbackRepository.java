package com.kluniversity.portfolio.repository;

import com.kluniversity.portfolio.entity.Feedback;
import com.kluniversity.portfolio.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    List<Feedback> findByProjectOrderByCreatedAtDesc(Project project);
}

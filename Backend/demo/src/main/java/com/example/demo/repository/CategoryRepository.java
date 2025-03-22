package com.example.demo.repository;

import com.example.demo.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.entity.User;
import java.util.Optional;

public interface CategoryRepository extends JpaRepository<Category, Long> {

public interface UserRepository extends JpaRepository<User, Long> {
Optional<User> findByEmail(String email);

}
}

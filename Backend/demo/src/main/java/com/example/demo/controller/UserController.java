package com.example.demo.controller; // Updated package name

import com.example.demo.entity.User; // Updated import
import com.example.demo.service.UserService; // Updated import
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth/")
@CrossOrigin
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/login")
public ResponseEntity<?> loginUser(@RequestBody User user) {
    boolean isAuthenticated = userService.authenticateUser(user.getEmail(), user.getPassword());
    if (isAuthenticated) {
        return ResponseEntity.ok().body("Login successful");
    } else {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid email or password");
    }
}
}
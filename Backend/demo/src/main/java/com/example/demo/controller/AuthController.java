package com.example.demo.controller;

import com.example.demo.dto.UserRequest;
import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.EmailService;
import com.example.demo.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Optional;

@RestController
@RequestMapping("api/auth")
@CrossOrigin
public class AuthController {

    private final UserService userService;
    private final UserRepository userRepository;
    private final EmailService emailService; // Inject EmailService

    public AuthController(UserService userService, UserRepository userRepository, EmailService emailService) {
        this.userService = userService;
        this.userRepository = userRepository;
        this.emailService = emailService; // Initialize the injected EmailService
    }

    @PostMapping("/register")
    public ResponseEntity<String> registerUser(@RequestBody UserRequest request) {
        userService.registerUser(request.getName(), request.getEmail(), request.getPassword(), request.getRole());
        return ResponseEntity.ok("User registered successfully. Please check your email to verify your account.");
    }

    @GetMapping("/verify")
    public ResponseEntity<String> verifyAccount(@RequestParam("token") String token) {
        Optional<User> userOpt = userRepository.findByVerificationToken(token);

        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid verification token.");
        }

        User user = userOpt.get();

        if (user.getTokenExpiry().isBefore(LocalDateTime.now())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Verification token has expired.");
        }

        user.setEnabled(true);
        user.setVerificationToken(null);
        user.setTokenExpiry(null);
        userRepository.save(user);

        return ResponseEntity.ok("Your account has been successfully verified. You can now log in.");
    }

    @GetMapping("/checkEmailVerification")
    public ResponseEntity<String> checkEmailVerification(@RequestParam("email") String email) {
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            if (user.isEnabled()) {
                return ResponseEntity.ok("Email is verified.");
            } else {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Email not verified.");
            }
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found.");
        }
    }

    @PostMapping("/resendVerification")
    public ResponseEntity<String> resendVerification(@RequestParam("email") String email) {
        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found.");
        }

        User user = userOpt.get();

        if (user.isEnabled()) {
            return ResponseEntity.badRequest().body("Email is already verified.");
        }


        String newToken = userService.generateVerificationToken();
        user.setVerificationToken(newToken);
        user.setTokenExpiry(LocalDateTime.now().plusHours(24)); // Adjust as needed
        userRepository.save(user);


        String verificationLink = "http://localhost:8080/api/auth/verify?token=" + newToken;


        emailService.sendVerificationEmail(user.getEmail(), verificationLink);

        return ResponseEntity.ok("Verification email has been resent. Please check your inbox.");
    }
}
package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    @Autowired
    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendVerificationEmail(String toEmail, String verificationLink) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(toEmail);
        message.setSubject("Verify Your Bookshop Account");
        message.setText("Thank you for registering!\n\nPlease click the link below to verify your account:\n"
                + verificationLink + "\n\nNote: This link will expire in 24 hours.");
        message.setFrom("pavanvilhan@gmail.com"); // Replace with your email

        mailSender.send(message);
    }
}
package com.example.demo.controller;

import  com.example.demo.entity.Booklist;
import com.example.demo.repository.BooklistRepository;
import com.example.demo.service.EmailService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/booklists")
@CrossOrigin(origins = "http://localhost:5173")
public class BooklistController {

    @Autowired
    private BooklistRepository booklistRepository;

    @Autowired
    private EmailService emailService;

    @GetMapping("/my/{email}")
    public List<Booklist> getMyBooklists(@PathVariable String email) {
        return booklistRepository.findByCustomerEmail(email);
    }

    @PostMapping("/add")
    public Booklist addBooklist(@RequestBody Booklist booklist) {
        booklist.setStatus(Booklist.BooklistStatus.PENDING);
        booklist.setSubmittedDate(LocalDateTime.now());
        return booklistRepository.save(booklist);
    }

    @PutMapping("/update/{id}")
    public Booklist updateBooklist(@PathVariable Long id, @RequestBody Booklist updated) {
        Booklist booklist = booklistRepository.findById(id).orElseThrow();
        booklist.setName(updated.getName());
        booklist.setBooks(updated.getBooks());
        return booklistRepository.save(booklist);
    }

    @DeleteMapping("/delete/{id}")
    public void deleteBooklist(@PathVariable Long id) {
        booklistRepository.deleteById(id);
    }

    @PostMapping("/submit/{id}")
    public Booklist submitBooklist(@PathVariable Long id) {
        Booklist booklist = booklistRepository.findById(id).orElseThrow();
        booklist.setStatus(Booklist.BooklistStatus.SUBMITTED);
        booklistRepository.save(booklist);

        // Send email
        emailService.sendEmail(
                booklist.getCustomerEmail(),
                "Booklist Submitted",
                "Your booklist has been successfully submitted to Heladeepa Bookshop! , we will update you soon."
        );

        return booklist;
    }

    @PutMapping("/admin/status/{id}")
    public Booklist updateStatus(@PathVariable Long id, @RequestParam String status) {
        Booklist booklist = booklistRepository.findById(id).orElseThrow();
        booklist.setStatus(Booklist.BooklistStatus.valueOf(status));
        booklistRepository.save(booklist);

        emailService.sendEmail(
                booklist.getCustomerEmail(),
                "Booklist Status Updated",
                "Your booklist status has been updated to: " + status
        );

        return booklist;
    }

    @GetMapping("/admin/all")
    public List<Booklist> getAllBooklists() {
        return booklistRepository.findAll();
    }
}
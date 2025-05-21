package com.example.demo.controller;

import com.example.demo.entity.BookItem;
import  com.example.demo.entity.Booklist;
import com.example.demo.repository.BooklistRepository;
import com.example.demo.service.EmailService;

import com.example.demo.service.OCRService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/booklists")
@CrossOrigin(origins = "http://localhost:5173")
public class BooklistController {

    @Autowired
    private BooklistRepository booklistRepository;

    @Autowired
    private EmailService emailService;

    @Autowired
    private OCRService ocrService;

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


    @PostMapping("/ocr-upload")
    public ResponseEntity<Booklist> handleOcrUpload(
            @RequestParam("image") MultipartFile file,
            @RequestParam("email") String customerEmail,
            @RequestParam("name") String name
    ) {
        String extractedText = ocrService.extractText(file);
        List<BookItem> parsedItems = ocrService.parseBookItems(extractedText);

        Booklist booklist = new Booklist();
        booklist.setName(name);
        booklist.setCustomerEmail(customerEmail);
        booklist.setBooks(parsedItems);
        booklist.setStatus(Booklist.BooklistStatus.PENDING);
        booklist.setSubmittedDate(LocalDateTime.now());

        Booklist saved = booklistRepository.save(booklist);

        // Notify customer
        emailService.sendEmail(
                customerEmail,
                "Booklist Received",
                "Your handwritten booklist has been successfully uploaded. We will process it shortly."
        );

        // Notify store admins
        List<String> adminEmails = List.of("pavanvilhan@gmail.com"); // Configurable
        for (String adminEmail : adminEmails) {
            emailService.sendEmail(
                    adminEmail,
                    "New Booklist Uploaded",
                    "A new handwritten booklist has been uploaded by: " + customerEmail + "\nBooklist name: " + name
            );
        }

        return ResponseEntity.ok(saved);
    }


}
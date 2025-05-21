package com.example.demo.controller;

import com.example.demo.entity.BookItem;
import com.example.demo.entity.Booklist;
import com.example.demo.entity.User;
import com.example.demo.repository.BooklistRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.EmailService;

import com.example.demo.service.CloudinaryService;
import com.example.demo.service.OCRService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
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

    @Autowired
    private CloudinaryService cloudinaryService;

    @Autowired
    private UserRepository userRepository;


    @GetMapping("/my/{email}")
    public List<Booklist> getMyBooklists(@PathVariable String email) {
        return booklistRepository.findByCustomerEmail(email);
    }

    @PostMapping("/add")
    public Booklist addBooklist(@RequestBody Booklist booklist) {
        User user = userRepository.findByEmail(booklist.getCustomerEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));
        booklist.setUser(user);
        booklist.setStatus(Booklist.BooklistStatus.PENDING);
        booklist.setSubmittedDate(LocalDateTime.now());
        return booklistRepository.save(booklist);
    }

    @PostMapping("/upload-image/{id}")
    public ResponseEntity<?> uploadImage(@PathVariable Long id, @RequestParam("image") MultipartFile image) {
        try {
            Booklist booklist = booklistRepository.findById(id)
                    .orElseThrow(() -> new IllegalArgumentException("Booklist not found"));

            String imageUrl = cloudinaryService.uploadImage(image);
            booklist.setImageUrl(imageUrl);
            booklistRepository.save(booklist);

            return ResponseEntity.ok().body(imageUrl);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error uploading image: " + e.getMessage());
        }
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
    ) throws IOException {
        User user = userRepository.findByEmail(customerEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        String imageUrl = cloudinaryService.uploadImage(file);
        System.out.println("Image uploaded to Cloudinary: " + imageUrl);


        String extractedText = ocrService.extractText(file);
        List<BookItem> parsedItems = ocrService.parseBookItems(extractedText);

        Booklist booklist = new Booklist();
        booklist.setName(name);
        booklist.setCustomerEmail(customerEmail);
        booklist.setBooks(parsedItems);
        booklist.setStatus(Booklist.BooklistStatus.PENDING);
        booklist.setSubmittedDate(LocalDateTime.now());
        booklist.setUser(user);
        booklist.setImageUrl(imageUrl);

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
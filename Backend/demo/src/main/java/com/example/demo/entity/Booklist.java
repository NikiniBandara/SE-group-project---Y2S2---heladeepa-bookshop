package com.example.demo.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "booklists")
public class Booklist {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @ElementCollection
    @CollectionTable(name = "booklist_books", joinColumns = @JoinColumn(name = "booklist_id"))
    @Column(name = "book")
    private List<String> books;

    @Enumerated(EnumType.STRING)
    private BooklistStatus status;
    // Example values: PENDING, SUBMITTED, IN_REVIEW, COMPLETED

    private String customerEmail;

    private LocalDateTime submittedDate;


    public enum BooklistStatus {
        PENDING,
        SUBMITTED,
        IN_REVIEW,
        COMPLETED
    }


    // Constructors
    public Booklist() {
    }

    public Booklist(String name, List<String> books, BooklistStatus status, String customerEmail, LocalDateTime submittedDate) {
        this.name = name;
        this.books = books;
        this.status = status;
        this.customerEmail = customerEmail;
        this.submittedDate = submittedDate;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public List<String> getBooks() {
        return books;
    }

    public void setBooks(List<String> books) {
        this.books = books;
    }

    public BooklistStatus getStatus() {
        return status;
    }

    public void setStatus(BooklistStatus status) {
        this.status = status;
    }


    public String getCustomerEmail() {
        return customerEmail;
    }

    public void setCustomerEmail(String customerEmail) {
        this.customerEmail = customerEmail;
    }

    public LocalDateTime getSubmittedDate() {
        return submittedDate;
    }

    public void setSubmittedDate(LocalDateTime submittedDate) {
        this.submittedDate = submittedDate;
    }
}
package com.example.demo.service;

import com.example.demo.entity.Promotion;
import com.example.demo.repository.PromotionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class PromotionService {

    @Autowired
    private PromotionRepository promotionRepository;

    // Fetch all promotions, ensuring an empty list is returned if none exist
    public List<Promotion> getAllPromotions() {
        List<Promotion> promotions = promotionRepository.findAll();
        return promotions != null ? promotions : List.of();
    }

    // Fetch a single promotion by ID
    public Optional<Promotion> getPromotionById(Long id) {
        return promotionRepository.findById(id);
    }

    // Create a new promotion with proper validation
    public Promotion createPromotion(Promotion promotion) {
        if (promotion.getDiscountPercentage() < 0 || promotion.getDiscountPercentage() > 100) {
            throw new IllegalArgumentException("Discount must be between 0% and 100%");
        }
        if (promotion.getStartDate() == null || promotion.getExpiryDate() == null) {
            throw new IllegalArgumentException("Start date and expiry date cannot be null");
        }
        if (promotion.getStartDate().isAfter(promotion.getExpiryDate())) {
            throw new IllegalArgumentException("Start date must be before expiry date");
        }
        promotion.setStatus(Promotion.Status.ACTIVE);
        return promotionRepository.save(promotion);
    }

    // Update an existing promotion with error handling
    public Promotion updatePromotion(Long id, Promotion updatedPromotion) {
        return promotionRepository.findById(id).map(promotion -> {
            promotion.setName(updatedPromotion.getName());
            promotion.setDiscountPercentage(updatedPromotion.getDiscountPercentage());
            promotion.setStartDate(updatedPromotion.getStartDate());
            promotion.setExpiryDate(updatedPromotion.getExpiryDate());
            promotion.setApplicableProducts(updatedPromotion.getApplicableProducts());
            return promotionRepository.save(promotion);
        }).orElseThrow(() -> new IllegalArgumentException("Promotion with ID " + id + " not found"));
    }

    // Delete a promotion by ID
    public void deletePromotion(Long id) {
        if (!promotionRepository.existsById(id)) {
            throw new IllegalArgumentException("Promotion with ID " + id + " not found");
        }
        promotionRepository.deleteById(id);
    }

    // Remove expired promotions from the system, excluding those with status INACTIVE
    public void removeExpiredPromotions() {
        List<Promotion> promotions = promotionRepository.findAll();
        promotions.forEach(promotion -> {
            if (promotion.getExpiryDate() != null && promotion.getExpiryDate().isBefore(LocalDateTime.now())
                    && promotion.getStatus() == Promotion.Status.ACTIVE) {
                promotionRepository.delete(promotion); // Delete expired promotions that are still active
            }
        });
    }
}
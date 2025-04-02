package com.example.demo.service;

import com.example.demo.dto.ProductFilterRequest;
import com.example.demo.entity.Category;
import com.example.demo.entity.Product;
import com.example.demo.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import org.springframework.data.domain.Pageable;

import java.util.List;

@Service
public class ProductService {
    @Autowired
    private ProductRepository productRepository;

    public Page<Product> getAllProducts(Pageable pageable) {
        return productRepository.findAll(pageable);
    }

    public List<Product> getProductsByCategory(Long categoryID) {
        return productRepository.findAllByCategoryId(categoryID);
    }

    public Product getProductById(Long id) {
        return productRepository.findById(id).orElse(null);
    }

    // New methods for filtering
    
    public Page<Product> getProductsByPriceRange(double minPrice, double maxPrice, Pageable pageable) {
        return productRepository.findByPriceBetween(minPrice, maxPrice, pageable);
    }
    
    public Page<Product> getProductsByAuthor(String author, Pageable pageable) {
        return productRepository.findByAuthorContainingIgnoreCase(author, pageable);
    }
    
    public Page<Product> getProductsByPublisher(String publisher, Pageable pageable) {
        return productRepository.findByPublisherContainingIgnoreCase(publisher, pageable);
    }
    
    public Page<Product> getProductsInStock(Pageable pageable) {
        return productRepository.findByStockGreaterThan(0, pageable);
    }
    
    public Page<Product> getFilteredProducts(ProductFilterRequest filterRequest) {
        int page = filterRequest.getPage() != null ? filterRequest.getPage() : 0;
        int size = filterRequest.getSize() != null ? filterRequest.getSize() : 10;
        Pageable pageable = PageRequest.of(page, size);
        
        return productRepository.findProductsWithFilters(
                filterRequest.getMinPrice(),
                filterRequest.getMaxPrice(),
                filterRequest.getCategoryId(),
                filterRequest.getAuthor(),
                filterRequest.getPublisher(),
                filterRequest.getInStock(),
                pageable
        );
    }
    
    // Methods to get filter options for dropdowns
    
    public List<String> getAllAuthors() {
        return productRepository.findDistinctAuthors();
    }
    
    public List<String> getAllPublishers() {
        return productRepository.findDistinctPublishers();
    }
}



package com.example.demo.controller;

import com.example.demo.dto.ProductUpdateDTO;
import com.example.demo.entity.Product;
import com.example.demo.service.ProductService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/products")
public class AdminProductController {

    private final ProductService productService;

    @Autowired
    public AdminProductController(ProductService productService) {
        this.productService = productService;
    }



    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(@PathVariable Long id, @RequestBody ProductUpdateDTO updatedProduct) {
        try {
            Product product = productService.updateProduct(id, updatedProduct);
            return ResponseEntity.ok(product);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteProduct(@PathVariable Long id) {
        try {
            productService.deleteProduct(id);
            return ResponseEntity.ok("Product deleted.");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/search")
    public Page<Product> searchProductsByName(@RequestParam String name, Pageable pageable) {
        return productService.searchByName(name, pageable);
    }

    @GetMapping("/category")
    public Page<Product> getProductsByCategory(@RequestParam Long categoryId, Pageable pageable) {
        return productService.filterByCategory(categoryId, pageable);
    }

    @GetMapping("/stock")
    public Page<Product> getProductsByStock(@RequestParam int maxStock, Pageable pageable) {
        return productService.filterByStockLevel(maxStock, pageable);
    }

    @PostMapping("/add")
    public ResponseEntity<Product> addProduct(@RequestBody ProductUpdateDTO newProductDTO) {
        try {
            Product createdProduct = productService.addProduct(newProductDTO);
            return ResponseEntity.ok(createdProduct);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

}

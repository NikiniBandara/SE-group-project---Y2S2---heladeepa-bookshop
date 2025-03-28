package com.example.demo.controller;

import com.example.demo.service.StockNotificationService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/stock")
public class StockNotificationController {
    private final StockNotificationService stockNotificationService;

    public StockNotificationController(StockNotificationService stockNotificationService) {
        this.stockNotificationService = stockNotificationService;
    }

    @PostMapping("/subscribe")
    public String subscribeForStockNotification(@RequestParam String email , @RequestParam Long productId) {
        stockNotificationService.subscribeForNotification(email, productId);
        return "Subscribed Successfully , You will be notified via an email when stock is available";
    }

    @PostMapping("/check-stock/{productId}")
    public String checkStock(@PathVariable Long productId) {
        stockNotificationService.notifyUsersIfStockAvailable(productId);
        return "Stock checked and notification sent if applicable";
    }
}

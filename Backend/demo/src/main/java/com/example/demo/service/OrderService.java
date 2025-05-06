package com.example.demo.service;

import com.example.demo.entity.Order;
import com.example.demo.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    // Get all orders (for admin dashboard)
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    // Get orders by status (for filtering)
    public List<Order> getOrdersByStatus(String status) {
        return orderRepository.findByStatus(status);
    }

    // Update order status
    public Order updateOrderStatus(String orderId, String status) {
        Order order = orderRepository.findByOrderId(orderId).orElse(null);

        if (order != null) {
            order.setStatus(status);
            return orderRepository.save(order); // Save updated order
        }

        return null; // Order not found
    }

    // Get an order by its order number (optional: could be refactored to controller)
    public Order getOrderByNumber(String orderNumber) {
        return orderRepository.findByOrderId(orderNumber).orElse(null);
    }
}

package com.example.demo.controller;

import com.example.demo.dto.OrderProductDTO;
import com.example.demo.dto.OrderResponseDTO;
import com.example.demo.entity.Order;
import com.example.demo.entity.User;
import com.example.demo.repository.OrderRepository;
import com.example.demo.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:5173")
public class OrderController {
    private static final Logger logger = LoggerFactory.getLogger(OrderController.class);

    @Autowired
    private OrderRepository orderRepository;
    @Autowired
    private UserRepository userRepository;

    // Get orders for a user based on their email
    @GetMapping("/user/{email}")
    public List<OrderResponseDTO> getOrdersByUser(@PathVariable String email) {
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        List<Order> orders = orderRepository.findByUserId(user.getId()); // fetch orders

        List<OrderResponseDTO> orderResponseDTOs = orders.stream().map(order -> {
            OrderResponseDTO dto = new OrderResponseDTO();
            dto.setOrderId(order.getOrderId());
            dto.setAmount(order.getAmount());
            dto.setStatus(order.getStatus());
            dto.setCreatedAt(order.getCreatedAt().toString());
            dto.setUpdatedAt(order.getUpdatedAt() != null ? order.getUpdatedAt().toString() : null);
            dto.setUserId(order.getUser().getId()); // Only user ID

            List<OrderProductDTO> productDTOs = order.getOrderProducts().stream().map(orderProduct -> {
                OrderProductDTO productDTO = new OrderProductDTO();
                productDTO.setProductId(orderProduct.getProduct().getId());
                productDTO.setProductName(orderProduct.getProduct().getName());
                productDTO.setPrice(orderProduct.getPrice());
                productDTO.setQuantity(orderProduct.getQuantity());
                return productDTO;
            }).collect(Collectors.toList());

            dto.setOrderProducts(productDTOs);

            return dto;
        }).collect(Collectors.toList());

        return orderResponseDTOs;
    }

    // Get a specific order by its order number
    @GetMapping("/{orderNumber}")
    public ResponseEntity<OrderResponseDTO> getOrderByNumber(@PathVariable String orderNumber) {
        try {
            logger.info("Fetching order: {}", orderNumber);

            Optional<Order> orderOpt = orderRepository.findByOrderId(orderNumber);

            if (orderOpt.isEmpty()) {
                return ResponseEntity.notFound().build();
            }

            Order order = orderOpt.get();

            // Map the order to a DTO to return only the necessary fields
            OrderResponseDTO orderResponseDTO = new OrderResponseDTO();
            orderResponseDTO.setOrderId(order.getOrderId());
            orderResponseDTO.setAmount(order.getAmount());
            orderResponseDTO.setStatus(order.getStatus());
            orderResponseDTO.setCreatedAt(order.getCreatedAt().toString());
            orderResponseDTO.setUpdatedAt(order.getUpdatedAt() != null ? order.getUpdatedAt().toString() : null);
            orderResponseDTO.setUserId(order.getUser().getId()); // Example: returning only user ID

            // Set other fields like products, etc.
            List<OrderProductDTO> productDTOs = order.getOrderProducts().stream().map(orderProduct -> {
                OrderProductDTO productDTO = new OrderProductDTO();
                productDTO.setProductId(orderProduct.getProduct().getId());
                productDTO.setProductName(orderProduct.getProduct().getName());
                productDTO.setPrice(orderProduct.getPrice());
                productDTO.setQuantity(orderProduct.getQuantity());
                productDTO.setImgUrl(orderProduct.getProduct().getImageUrl());
                return productDTO;
            }).collect(Collectors.toList());

            orderResponseDTO.setOrderProducts(productDTOs);

            return ResponseEntity.ok(orderResponseDTO);

        } catch (Exception e) {
            logger.error("Error fetching order {}: {}", orderNumber, e.getMessage(), e);
            return ResponseEntity.notFound().build();
        }
    }

}

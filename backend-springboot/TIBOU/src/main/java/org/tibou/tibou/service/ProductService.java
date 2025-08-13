package org.tibou.tibou.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.tibou.tibou.dto.OrderRequest;
import org.tibou.tibou.exception.ResourceNotFoundException;
import org.tibou.tibou.model.Product;
import org.tibou.tibou.repository.ProductRepository;

@Service
public class ProductService {
    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public Product getProduct(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id " + id));
    }

    @Transactional
    public void placeOrder(OrderRequest order) {
        Product product = getProduct(order.getProductId());

        if (order.getQuantity() <= 0) {
            throw new IllegalArgumentException("Quantity must be positive");
        }

        if (product.getStock() < order.getQuantity()) {
            throw new IllegalArgumentException("Not enough stock");
        }

        product.setStock(product.getStock() - order.getQuantity());
        productRepository.save(product);

        // Implement order persistence or notification here if needed
    }
}

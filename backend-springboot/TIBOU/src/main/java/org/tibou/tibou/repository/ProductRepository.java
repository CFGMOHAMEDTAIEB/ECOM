package org.tibou.tibou.repository;

import org.tibou.tibou.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
}

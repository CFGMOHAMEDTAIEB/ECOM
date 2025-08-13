package org.tibou.tibou.dto;

import lombok.*;


@ToString
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderRequest {
    public String fullName;
    public String phone;
    public String address;
    public Long productId;
    public int quantity;

    public String getFullName() {
        return fullName;
    }

    public String getPhone() {
        return phone;
    }

    public String getAddress() {
        return address;
    }

    public Long getProductId() {
        return productId;
    }

    public int getQuantity() {
        return quantity;
    }
}

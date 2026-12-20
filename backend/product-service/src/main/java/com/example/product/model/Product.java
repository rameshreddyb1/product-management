package com.example.product.model;
import jakarta.validation.constraints.*;
public class Product {
  private Long id;
  @NotBlank private String name;
  private String description;
  @NotNull @PositiveOrZero private Double price;
  @NotNull private Long categoryId;
  @NotNull @PositiveOrZero private Integer quantity;
  public Product() {}
  public Product(Long id, String name, String description, Double price, Long categoryId, Integer quantity) {
    this.id=id; this.name=name; this.description=description; this.price=price; this.categoryId=categoryId; this.quantity=quantity;
  }
  public Long getId(){return id;} public void setId(Long id){this.id=id;}
  public String getName(){return name;} public void setName(String v){name=v;}
  public String getDescription(){return description;} public void setDescription(String v){description=v;}
  public Double getPrice(){return price;} public void setPrice(Double v){price=v;}
  public Long getCategoryId(){return categoryId;} public void setCategoryId(Long v){categoryId=v;}
  public Integer getQuantity(){return quantity;} public void setQuantity(Integer v){quantity=v;}
}

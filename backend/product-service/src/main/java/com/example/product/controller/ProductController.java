package com.example.product.controller;
import com.example.product.model.Product;
import com.example.product.service.ProductService;
import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins="http://localhost:5173")
public class ProductController {
  private final ProductService service;
  public ProductController(ProductService service){this.service=service;}
  @GetMapping public List<Product> all(){return service.findAll();}
  @GetMapping("/{id}") public ResponseEntity<Product> one(@PathVariable Long id){
    return service.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
  }
  @PostMapping public ResponseEntity<Product> create(@Valid @RequestBody Product p){
    return ResponseEntity.status(HttpStatus.CREATED).body(service.create(p));
  }
  @PutMapping("/{id}") public ResponseEntity<Product> update(@PathVariable Long id,@Valid @RequestBody Product p){
    return service.update(id,p).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
  }
  @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id){
    return service.delete(id)?ResponseEntity.noContent().build():ResponseEntity.notFound().build();
  }
}

package com.example.product.service;
import com.example.product.model.Product;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import java.util.stream.Collectors;

@Service
public class ProductService {
  private final Map<Long, Product> products = new ConcurrentHashMap<>();
  private final AtomicLong sequence = new AtomicLong(3);
  @PostConstruct void loadStaticData() {
    products.put(1L, new Product(1L,"Wireless Mouse","Ergonomic 2.4GHz mouse",799.0,1L,25));
    products.put(2L, new Product(2L,"Mechanical Keyboard","Compact blue-switch keyboard",2499.0,1L,12));
    products.put(3L, new Product(3L,"USB-C Hub","6-in-1 USB-C adapter",1599.0,2L,18));
  }
  public List<Product> findAll() {
    return products.values()
            .stream()
            .sorted(Comparator.comparing(Product::getId))
            .collect(Collectors.toList());
  }
  public Optional<Product> findById(Long id){ return Optional.ofNullable(products.get(id)); }
  public Product create(Product p){ long id=sequence.incrementAndGet(); p.setId(id); products.put(id,p); return p; }
  public Optional<Product> update(Long id, Product p){
    if(!products.containsKey(id)) return Optional.empty();
    p.setId(id); products.put(id,p); return Optional.of(p);
  }
  public boolean delete(Long id){ return products.remove(id)!=null; }
}

package com.example.category;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/api/categories")
@CrossOrigin(origins="http://localhost:5173")
public class CategoryController {
 public record Category(Long id,String name){}
 @GetMapping public List<Category> all(){
  return List.of(new Category(1L,"Accessories"),new Category(2L,"Adapters"),new Category(3L,"Monitors"));
 }
}

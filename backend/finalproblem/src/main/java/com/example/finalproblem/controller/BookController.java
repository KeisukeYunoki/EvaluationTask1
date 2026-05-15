package com.example.finalproblem.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.finalproblem.dto.BookDto;
import com.example.finalproblem.entity.Book;
import com.example.finalproblem.service.BookService;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;




@RestController
@RequestMapping("/api/book")
@CrossOrigin(origins = "http://localhost:3000")
public class BookController {
    private final BookService bookService;

    public BookController (BookService bookService){
        this.bookService = bookService;
    }

    @GetMapping("/getList")
    public List<BookDto> getBookDetailList() {
        return bookService.getBookList();
    }

    @PutMapping("path/{id}")
    public String putBook(@RequestBody BookDto request) {
        boolean result = bookService.update(request);

        String str = "";

        if (result == true) {
            
        }
        
        return ResponseEntity.ok();
    }
    
    
}

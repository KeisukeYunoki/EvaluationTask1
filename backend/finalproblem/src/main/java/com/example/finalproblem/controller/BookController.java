package com.example.finalproblem.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.finalproblem.dto.BookDto;
import com.example.finalproblem.service.BookService;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;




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

    @PutMapping("/update")
    public void updateBook(@RequestBody BookDto request){
        bookService.update(request);
    }
    
    
}

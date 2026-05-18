package com.example.finalproblem.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.example.finalproblem.dto.BookDto;
import com.example.finalproblem.entity.Book;
import com.example.finalproblem.repository.BookRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class BookService {
    private final BookRepository bookRepository;

    public List<BookDto> getBookList(){
        List<Book> bookList = bookRepository.findAll();
        List<BookDto> newBookList = bookList.stream().map(BookDto::new).collect(Collectors.toList());
        return newBookList;
    }

    public void update(BookDto request){
        Book book = bookRepository.findById(request.getJanCode()).orElse(new Book());
        book.setJanCode(request.getJanCode());
        book.setIsbnCode(request.getIsbnCode());
        book.setBookNm(request.getBookNm());
        book.setBookKana(request.getBookKana());
        book.setPrice(request.getPrice());
        book.setIssueDate(request.getIssueDate());
        book.setUpdatedAt(LocalDateTime.now());

        bookRepository.save(book);
    }
}

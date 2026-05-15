package com.example.finalproblem.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

import com.example.finalproblem.entity.Book;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class BookDto {

    private String janCode;

    private String isbnCode;

    private String bookNm;

    private String bookKana;

    private Integer price;

    private LocalDate issueDate;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    public BookDto(Book book) {
        this.janCode = book.getJanCode();
        this.isbnCode = book.getIsbnCode();
        this.bookNm = book.getBookNm();
        this.bookKana = book.getBookKana();
        this.price = book.getPrice();
        this.issueDate = book.getIssueDate();
        this.createdAt = book.getCreatedAt();
        this.updatedAt = book.getUpdatedAt();
    }
}

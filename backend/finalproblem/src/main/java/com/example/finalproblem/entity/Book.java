package com.example.finalproblem.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Data
@Entity
@Table(
    name = "BOOK"
)
public class Book {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "JAN_CD", nullable = false, length = 13)
    private String janCode;

    @Column(name = "ISBN_CD", nullable = false, length = 13)
    private String isbnCode;
    
    @Column(name = "BOOK_NM", nullable = false, length = 500)
    private String bookNm;
    
    @Column(name = "BOOK_KANA", nullable = false, length = 500)
    private String bookKana;

    @Column(name = "PRICE")
    private Integer price;

    @Column(name = "ISSUE_DATE")
    private LocalDate issueDate;

    @Column(name = "CREATE_DATETIME")
    private LocalDateTime createdAt;
    
    @Column(name = "UPDATE_DATETIME")
    private LocalDateTime updatedAt;
    
}
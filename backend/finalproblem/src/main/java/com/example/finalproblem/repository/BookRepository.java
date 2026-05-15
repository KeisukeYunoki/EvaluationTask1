package com.example.finalproblem.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.example.finalproblem.entity.Book;


public interface BookRepository extends JpaRepository<Book, String>{

}

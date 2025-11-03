package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.demo.model.Hotel;

@Repository
public interface HotelRepository extends JpaRepository<Hotel, Integer> {
    Hotel findByEmail(String email);
    Hotel findByContact(String contact);
}

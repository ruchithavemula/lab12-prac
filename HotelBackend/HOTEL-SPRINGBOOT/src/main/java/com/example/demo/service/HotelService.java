package com.example.demo.service;


import java.util.List;
import com.example.demo.model.Hotel;

public interface HotelService {
    Hotel addHotel(Hotel hotel);
    List<Hotel> getAllHotels();
    Hotel getHotelById(int id);
    Hotel updateHotel(Hotel hotel);
    void deleteHotelById(int id);
}

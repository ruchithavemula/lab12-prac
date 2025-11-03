package com.example.demo.model;


import jakarta.persistence.*;

@Entity
@Table(name = "hotel_table")
public class Hotel {

    @Id
    @Column(name = "hotel_id")
    private int id;

    @Column(name = "hotel_name", nullable = false, length = 100)
    private String name;

    @Column(name = "hotel_location", nullable = false, length = 100)
    private String location;

    @Column(name = "hotel_rating", nullable = false)
    private double rating;

    @Column(name = "rooms_available", nullable = false)
    private int roomsAvailable;

    @Column(name = "price_per_night", nullable = false)
    private double pricePerNight;

    @Column(name = "contact", nullable = false, unique = true, length = 20)
    private String contact;

    @Column(name = "email", nullable = false, unique = true, length = 50)
    private String email;

    // Getters & Setters
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public double getRating() { return rating; }
    public void setRating(double rating) { this.rating = rating; }
    public int getRoomsAvailable() { return roomsAvailable; }
    public void setRoomsAvailable(int roomsAvailable) { this.roomsAvailable = roomsAvailable; }
    public double getPricePerNight() { return pricePerNight; }
    public void setPricePerNight(double pricePerNight) { this.pricePerNight = pricePerNight; }
    public String getContact() { return contact; }
    public void setContact(String contact) { this.contact = contact; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    @Override
    public String toString() {
        return "Hotel [id=" + id + ", name=" + name + ", location=" + location + ", rating=" + rating +
               ", roomsAvailable=" + roomsAvailable + ", pricePerNight=" + pricePerNight +
               ", contact=" + contact + ", email=" + email + "]";
    }
}

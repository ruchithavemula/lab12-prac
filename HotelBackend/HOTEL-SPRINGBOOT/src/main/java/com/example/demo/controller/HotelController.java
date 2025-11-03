package com.example.demo.controller;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import com.example.demo.model.Hotel;
import com.example.demo.service.HotelService;

@RestController
@RequestMapping("/hotelapi/")
@CrossOrigin(origins = "*")
public class HotelController {

    public HotelService getHotelService() {
		return hotelService;
	}

	public void setHotelService(HotelService hotelService) {
		this.hotelService = hotelService;
	}

	@Autowired
    private HotelService hotelService;

    @GetMapping("/")
    public String home() {
        return "Hotel Management Backend Running...";
    }

    @PostMapping("/add")
    public ResponseEntity<Hotel> addHotel(@RequestBody Hotel hotel) {
        Hotel saved = hotelService.addHotel(hotel);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    @GetMapping("/all")
    public ResponseEntity<List<Hotel>> getAllHotels() {
        return new ResponseEntity<>(hotelService.getAllHotels(), HttpStatus.OK);
    }

    @GetMapping("/get/{id}")
    public ResponseEntity<?> getHotelById(@PathVariable int id) {
        Hotel h = hotelService.getHotelById(id);
        if (h != null)
            return new ResponseEntity<>(h, HttpStatus.OK);
        else
            return new ResponseEntity<>("Hotel with ID " + id + " not found.", HttpStatus.NOT_FOUND);
    }

    @PutMapping("/update")
    public ResponseEntity<?> updateHotel(@RequestBody Hotel hotel) {
        Hotel existing = hotelService.getHotelById(hotel.getId());
        if (existing != null) {
            Hotel updated = hotelService.updateHotel(hotel);
            return new ResponseEntity<>(updated, HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Cannot update. Hotel not found.", HttpStatus.NOT_FOUND);
        }
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteHotel(@PathVariable int id) {
        Hotel existing = hotelService.getHotelById(id);
        if (existing != null) {
            hotelService.deleteHotelById(id);
            return new ResponseEntity<>("Hotel deleted successfully.", HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Hotel not found.", HttpStatus.NOT_FOUND);
        }
    }
}
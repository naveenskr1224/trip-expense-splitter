package com.example.splitter;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/trips")
@CrossOrigin("*")
public class TripController {
    private final TripRepository repo;

    public TripController(TripRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Trip> all() { return repo.findAll(); }

    @PostMapping
    public Trip add(@RequestBody Trip trip) { return repo.save(trip); }
}

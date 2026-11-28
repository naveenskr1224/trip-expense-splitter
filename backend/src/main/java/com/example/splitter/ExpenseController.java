package com.example.splitter;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/expenses")
@CrossOrigin("*")
public class ExpenseController {
    private final ExpenseRepository repo;

    public ExpenseController(ExpenseRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Expense> byTrip(@RequestParam Integer tripId) { return repo.findByTripId(tripId); }

    @PostMapping
    public Expense add(@RequestBody Expense e) { return repo.save(e); }
}

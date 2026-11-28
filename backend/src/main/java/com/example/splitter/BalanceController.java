package com.example.splitter;

import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;

@RestController
@RequestMapping("/api/balances")
@CrossOrigin("*")
public class BalanceController {
    private final ExpenseRepository expenseRepo;
    private final UserRepository userRepo;

    public BalanceController(ExpenseRepository expenseRepo, UserRepository userRepo) {
        this.expenseRepo = expenseRepo;
        this.userRepo = userRepo;
    }

    @GetMapping
    public Map<String, Object> balances(@RequestParam Integer tripId) {
        List<Expense> expenses = expenseRepo.findByTripId(tripId);
        List<User> users = userRepo.findByTrip(tripId);

        Map<Integer, BigDecimal> paid = new HashMap<>();
        BigDecimal total = BigDecimal.ZERO;
        for (Expense e : expenses) {
            paid.merge(e.getPaidBy(), e.getAmount(), BigDecimal::add);
            total = total.add(e.getAmount());
        }

        BigDecimal share = users.isEmpty() ? BigDecimal.ZERO
            : total.divide(BigDecimal.valueOf(users.size()), 2, RoundingMode.HALF_UP);

        List<Map<String, Object>> result = new ArrayList<>();
        for (User u : users) {
            BigDecimal p = paid.getOrDefault(u.getId(), BigDecimal.ZERO);
            Map<String, Object> row = new LinkedHashMap<>();
            row.put("user", u.getName());
            row.put("paid", p);
            row.put("share", share);
            row.put("balance", p.subtract(share));
            result.add(row);
        }

        Map<String, Object> out = new LinkedHashMap<>();
        out.put("total", total);
        out.put("balances", result);
        return out;
    }
}

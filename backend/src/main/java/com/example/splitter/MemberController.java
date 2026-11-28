package com.example.splitter;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/trips/{tripId}/members")
@CrossOrigin("*")
public class MemberController {
    private final JdbcTemplate jdbc;

    public MemberController(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    @GetMapping
    public List<Map<String, Object>> list(@PathVariable Integer tripId) {
        return jdbc.queryForList(
            "SELECT u.id, u.name FROM users u JOIN trip_members tm ON tm.user_id = u.id WHERE tm.trip_id = ?", tripId);
    }

    @PostMapping
    public String add(@PathVariable Integer tripId, @RequestParam Integer userId) {
        jdbc.update("INSERT IGNORE INTO trip_members (trip_id, user_id) VALUES (?, ?)", tripId, userId);
        return "ok";
    }
}

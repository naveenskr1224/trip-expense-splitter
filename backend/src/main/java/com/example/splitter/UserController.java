package com.example.splitter;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin("*")
public class UserController {
    private final UserRepository repo;
    private final JdbcTemplate jdbc;

    public UserController(UserRepository repo, JdbcTemplate jdbc) {
        this.repo = repo;
        this.jdbc = jdbc;
    }

    @GetMapping
    public List<User> all() { return repo.findAll(); }

    @PostMapping
    public User add(@RequestBody User user) {
        User saved = repo.save(user);
        jdbc.update("INSERT IGNORE INTO trip_members (trip_id, user_id) VALUES (1, ?)", saved.getId());
        return saved;
    }
}

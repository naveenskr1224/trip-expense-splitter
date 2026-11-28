package com.example.splitter;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface UserRepository extends JpaRepository<User, Integer> {
    @Query(value = "SELECT u.* FROM users u JOIN trip_members tm ON tm.user_id = u.id WHERE tm.trip_id = ?1", nativeQuery = true)
    List<User> findByTrip(Integer tripId);
}

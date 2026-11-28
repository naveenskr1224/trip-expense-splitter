CREATE DATABASE IF NOT EXISTS trip_splitter;
USE trip_splitter;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
      email VARCHAR(150) UNIQUE
      );

      CREATE TABLE trips (
        id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(150) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE trip_members (
              trip_id INT NOT NULL,
                user_id INT NOT NULL,
                  PRIMARY KEY (trip_id, user_id),
                    FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE,
                      FOREIGN KEY (user_id) REFERENCES users(id)
                      );

                      CREATE TABLE expenses (
                        id INT AUTO_INCREMENT PRIMARY KEY,
                          trip_id INT NOT NULL,
                            paid_by INT NOT NULL,
                              description VARCHAR(200) NOT NULL,
                                amount DECIMAL(10,2) NOT NULL,
                                  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                                    FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE,
                                      FOREIGN KEY (paid_by) REFERENCES users(id)
                                      );

                                      CREATE TABLE splits (
                                        id INT AUTO_INCREMENT PRIMARY KEY,
                                          expense_id INT NOT NULL,
                                            user_id INT NOT NULL,
                                              share_amount DECIMAL(10,2) NOT NULL,
                                                settled BOOLEAN DEFAULT FALSE,
                                                  FOREIGN KEY (expense_id) REFERENCES expenses(id) ON DELETE CASCADE,
                                                    FOREIGN KEY (user_id) REFERENCES users(id)
                                                    );
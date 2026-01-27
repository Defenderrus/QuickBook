CREATE TABLE user(
    id SERIAL PRIMARY KEY,
    email VARCHAR(255),
    user_password VARCHAR(255),
    username VARCHAR(255),
    phone VARCHAR(255),
    created VARCHAR(255),
);

CREATE TABLE booking(
    id SERIAL PRIMARY KEY,
    booking_status VARCHAR(255),
    date_from VARCHAR(255),
    date_to VARCHAR(255),
    price INTEGER,
    currency VARCHAR(255),
    comment VARCHAR(255),
    created VARCHAR(255),
    cancelled VARCHAR(255),
    user id INTEGER,
    FOREIGN KEY (user_id) REFERENCES person (id)
);
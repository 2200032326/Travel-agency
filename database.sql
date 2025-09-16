-- Travel Agency Database Schema
-- Run this script in MySQL to create the database and tables

CREATE DATABASE IF NOT EXISTS travel_agency;
USE travel_agency;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Destinations table
CREATE TABLE IF NOT EXISTS destinations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    country VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    image VARCHAR(255),
    description TEXT,
    highlights TEXT,
    duration VARCHAR(50),
    category ENUM('adventure', 'city', 'beach', 'nature') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    destination_id INT NOT NULL,
    travelers INT NOT NULL,
    check_in DATE NOT NULL,
    check_out DATE NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL,
    status ENUM('confirmed', 'cancelled', 'completed') DEFAULT 'confirmed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (destination_id) REFERENCES destinations(id) ON DELETE CASCADE
);

-- Insert sample destinations
INSERT INTO destinations (name, country, price, image, description, highlights, duration, category) VALUES
-- Adventure destinations
('Mount Everest Base Camp', 'Nepal', 2500.00, 'https://picsum.photos/400/300?random=1', 'Trek to the base of the world\'s highest mountain', 'High altitude trekking, Sherpa culture, mountain views', '14 days', 'adventure'),
('Patagonia Trek', 'Chile', 1800.00, 'https://picsum.photos/400/300?random=2', 'Explore the wild landscapes of Patagonia', 'Glaciers, mountains, wildlife', '10 days', 'adventure'),
('Amazon Rainforest', 'Brazil', 1200.00, 'https://picsum.photos/400/300?random=3', 'Deep jungle adventure in the Amazon', 'Wildlife spotting, river cruises, indigenous culture', '8 days', 'adventure'),
('Sahara Desert', 'Morocco', 900.00, 'https://picsum.photos/400/300?random=4', 'Camel trekking across the Sahara', 'Desert camping, Berber culture, star gazing', '6 days', 'adventure'),

-- City destinations
('Tokyo', 'Japan', 2200.00, 'https://picsum.photos/400/300?random=5', 'Modern metropolis with ancient traditions', 'Temples, technology, cuisine, culture', '7 days', 'city'),
('New York', 'USA', 2000.00, 'https://picsum.photos/400/300?random=6', 'The city that never sleeps', 'Broadway, museums, skyscrapers, shopping', '5 days', 'city'),
('Paris', 'France', 1800.00, 'https://picsum.photos/400/300?random=7', 'City of lights and romance', 'Eiffel Tower, Louvre, cuisine, art', '6 days', 'city'),
('London', 'UK', 1600.00, 'https://picsum.photos/400/300?random=8', 'Historic capital with modern charm', 'Big Ben, museums, royal palaces, culture', '5 days', 'city'),

-- Beach destinations
('Maldives', 'Maldives', 3000.00, 'https://picsum.photos/400/300?random=9', 'Tropical paradise with crystal clear waters', 'Overwater bungalows, diving, relaxation', '10 days', 'beach'),
('Bora Bora', 'French Polynesia', 3500.00, 'https://picsum.photos/400/300?random=10', 'Luxury island getaway', 'Lagoon activities, luxury resorts, snorkeling', '8 days', 'beach'),
('Santorini', 'Greece', 1500.00, 'https://picsum.photos/400/300?random=11', 'Stunning sunsets and white buildings', 'Volcanic beaches, wine tasting, architecture', '6 days', 'beach'),
('Bali', 'Indonesia', 1200.00, 'https://picsum.photos/400/300?random=12', 'Island of gods and beaches', 'Temples, rice terraces, surfing, culture', '9 days', 'beach'),

-- Nature destinations
('Yellowstone National Park', 'USA', 1400.00, 'https://picsum.photos/400/300?random=13', 'America\'s first national park', 'Geysers, wildlife, hiking, hot springs', '7 days', 'nature'),
('Swiss Alps', 'Switzerland', 2200.00, 'https://picsum.photos/400/300?random=14', 'Mountain paradise in the heart of Europe', 'Hiking, skiing, mountain views, lakes', '8 days', 'nature'),
('Banff National Park', 'Canada', 1800.00, 'https://picsum.photos/400/300?random=15', 'Canadian Rockies wilderness', 'Lakes, mountains, wildlife, hiking', '6 days', 'nature'),
('New Zealand South Island', 'New Zealand', 2500.00, 'https://picsum.photos/400/300?random=16', 'Land of dramatic landscapes', 'Fiords, mountains, glaciers, adventure', '12 days', 'nature');

-- Create indexes for better performance
CREATE INDEX idx_destinations_category ON destinations(category);
CREATE INDEX idx_bookings_user_id ON bookings(user_id);
CREATE INDEX idx_bookings_destination_id ON bookings(destination_id);
CREATE INDEX idx_users_email ON users(email);

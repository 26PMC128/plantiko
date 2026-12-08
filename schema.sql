-- ============================================================================
-- Plantiko E-Commerce & Gardener Portal SQL Database Schema
-- Database: plantiko_db
-- Import this SQL script in phpMyAdmin / XAMPP MySQL
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `plantiko_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `plantiko_db`;

-- --------------------------------------------------------
-- Table structure for `gardens`
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `gardens` (
  `id` VARCHAR(100) NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `owner` VARCHAR(255) NOT NULL,
  `location` VARCHAR(255) NOT NULL,
  `specialty` VARCHAR(255) NOT NULL,
  `total_sales` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `plants_count` INT NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table structure for `products`
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `products` (
  `id` VARCHAR(100) NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `garden_id` VARCHAR(100) DEFAULT '',
  `garden_name` VARCHAR(255) DEFAULT '',
  `gardener_name` VARCHAR(255) DEFAULT '',
  `category` VARCHAR(100) NOT NULL,
  `price` DECIMAL(10,2) NOT NULL,
  `rating` DOUBLE NOT NULL DEFAULT 5.0,
  `reviews_count` INT NOT NULL DEFAULT 0,
  `image` VARCHAR(500) DEFAULT '',
  `badge` VARCHAR(100) DEFAULT '',
  `light` VARCHAR(100) DEFAULT '',
  `water` VARCHAR(100) DEFAULT '',
  `pet` VARCHAR(100) DEFAULT '',
  `dimensions` VARCHAR(100) DEFAULT '',
  `levitation_stability` VARCHAR(100) DEFAULT '',
  `stock` INT NOT NULL DEFAULT 10,
  `description` TEXT,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  KEY `idx_product_category` (`category`),
  KEY `idx_product_garden` (`garden_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table structure for `user_profile`
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `user_profile` (
  `username` VARCHAR(100) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(254) DEFAULT '',
  `phone` VARCHAR(50) DEFAULT '',
  `date_of_birth` DATE DEFAULT NULL,
  `role` VARCHAR(50) NOT NULL DEFAULT 'customer',
  `garden_id` VARCHAR(100) DEFAULT '',
  `garden_name` VARCHAR(255) DEFAULT '',
  `points` INT NOT NULL DEFAULT 100,
  `status` VARCHAR(50) NOT NULL DEFAULT 'active',
  PRIMARY KEY (`username`),
  KEY `idx_user_role` (`role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table structure for `orders`
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `orders` (
  `id` VARCHAR(100) NOT NULL,
  `date` VARCHAR(100) DEFAULT '',
  `customer_username` VARCHAR(100) DEFAULT '',
  `customer` VARCHAR(255) NOT NULL,
  `customer_phone` VARCHAR(100) DEFAULT '',
  `garden_id` VARCHAR(100) DEFAULT '',
  `garden_name` VARCHAR(255) DEFAULT '',
  `gardener_name` VARCHAR(255) DEFAULT '',
  `product_name` VARCHAR(255) NOT NULL,
  `address` TEXT,
  `subtotal` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `shipping_fee` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `discount` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `total` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `items_count` INT NOT NULL DEFAULT 1,
  `payment_method` VARCHAR(100) NOT NULL DEFAULT 'Card',
  `payment_details` VARCHAR(255) DEFAULT '',
  `payment_status` VARCHAR(100) NOT NULL DEFAULT 'Paid',
  `transaction_ref` VARCHAR(100) DEFAULT '',
  `status` VARCHAR(100) NOT NULL DEFAULT 'Processing',
  `gardener_note` TEXT,
  PRIMARY KEY (`id`),
  KEY `idx_order_customer` (`customer_username`),
  KEY `idx_order_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table structure for `order_items`
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `order_items` (
  `id` BIGINT AUTO_INCREMENT NOT NULL,
  `order_id` VARCHAR(100) NOT NULL,
  `product_id` VARCHAR(100) DEFAULT NULL,
  `product_name` VARCHAR(255) NOT NULL,
  `price` DECIMAL(10,2) NOT NULL,
  `quantity` INT NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_order_items_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_order_items_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table structure for `cart_items`
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `cart_items` (
  `id` BIGINT AUTO_INCREMENT NOT NULL,
  `user_id` VARCHAR(100) NOT NULL,
  `product_id` VARCHAR(100) NOT NULL,
  `quantity` INT NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_user_product_cart` (`user_id`, `product_id`),
  CONSTRAINT `fk_cart_user` FOREIGN KEY (`user_id`) REFERENCES `user_profile` (`username`) ON DELETE CASCADE,
  CONSTRAINT `fk_cart_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table structure for `wishlist_items`
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `wishlist_items` (
  `id` BIGINT AUTO_INCREMENT NOT NULL,
  `user_id` VARCHAR(100) NOT NULL,
  `product_id` VARCHAR(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_user_product_wishlist` (`user_id`, `product_id`),
  CONSTRAINT `fk_wishlist_user` FOREIGN KEY (`user_id`) REFERENCES `user_profile` (`username`) ON DELETE CASCADE,
  CONSTRAINT `fk_wishlist_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Seed Initial Data
-- --------------------------------------------------------

-- Default Garden
INSERT INTO `gardens` (`id`, `name`, `owner`, `location`, `specialty`, `total_sales`, `plants_count`) VALUES
('g-plantiko-01', 'Plantiko Bio-Garden', 'Master Kenji (Admin & Gardener)', 'Kyoto Bio-Dome, Central Grid', 'Zero-G Botanicals, Bonsai & Levitating Foliage', 1450.00, 5)
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

-- Default Users (Passwords stored securely hashed or standard plain fallback check)
-- Default Master Gardener: admin@plantiko.in / admin, garden@plantiko.in / garden
-- Default Customer: alex / user, edwin / Edwin@1234
INSERT INTO `user_profile` (`username`, `password`, `name`, `email`, `role`, `garden_id`, `garden_name`, `points`, `status`) VALUES
('admin@plantiko.in', 'admin', 'Master Kenji (Admin & Gardener)', 'admin@plantiko.in', 'gardener', 'g-plantiko-01', 'Plantiko Bio-Garden', 9999, 'Master Gardener Active'),
('garden@plantiko.in', 'garden', 'Master Kenji (Admin & Gardener)', 'garden@plantiko.in', 'gardener', 'g-plantiko-01', 'Plantiko Bio-Garden', 9999, 'Master Gardener Active'),
('alex', 'user', 'Alex Rivera', 'alex@plantiko.com', 'customer', '', '', 1450, 'Active Customer'),
('edwin', 'Edwin@1234', 'Edwin', 'edwin@plantiko.com', 'customer', '', '', 100, 'Active Customer')
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

-- Default Levitating Plants Catalog
INSERT INTO `products` (`id`, `name`, `garden_id`, `garden_name`, `gardener_name`, `category`, `price`, `rating`, `reviews_count`, `image`, `badge`, `light`, `water`, `pet`, `dimensions`, `levitation_stability`, `description`) VALUES
('pk-monstera-01', 'Floating Monstera Deliciosa', 'g-plantiko-01', 'Plantiko Bio-Garden', 'Master Kenji', 'indoor', 189.00, 4.98, 142, 'https://m.media-amazon.com/images/I/61RSHZPZ30L._AC_UF1000,1000_QL80_.jpg', 'Zero-G MagLev', 'bright', 'auto', 'any', '35cm x 35cm x 45cm', '99.9% Quantum Lock', 'The iconic Swiss Cheese plant engineered with neodymium magnetic core. Features 360-degree floating rotation and automated micro-misting.'),
('pk-succulent-02', 'Levitating Echeveria Prism', 'g-plantiko-01', 'Plantiko Bio-Garden', 'Master Kenji', 'succulents', 89.00, 4.92, 88, 'https://i.etsystatic.com/30799278/r/il/69ff4e/5871733852/il_570xN.5871733852_ctko.jpg', 'Pet Safe', 'direct', 'monthly', 'safe', '18cm x 18cm x 22cm', '99.8% Lock', 'Rare pastel violet Echeveria suspended inside a geometric glass terrarium with glowing mint status ring. Ultra low maintenance.'),
('pk-orchid-03', 'Ethereal Moonlit Orchid', 'g-plantiko-01', 'Plantiko Bio-Garden', 'Master Kenji', 'flowering', 149.00, 4.95, 110, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqrBy6FpHjVdDHNe8jieNvip6lpJ3Pex52kiJ6IqgNIH7-fImJ-WmbYNk&s=10', 'Zero-G MagLev', 'bright', 'weekly', 'safe', '25cm x 25cm x 40cm', '100% Lock', 'Luminescent white orchid species suspended over a brushed obsidian base with ambient glowing pollen aura misting.'),
('pk-bonsai-04', 'Plantiko Juniper Bonsai', 'g-plantiko-01', 'Plantiko Bio-Garden', 'Master Kenji', 'outdoor', 229.00, 4.99, 204, 'https://i.etsystatic.com/36859502/r/il/bd4ec9/4351712661/il_fullxfull.4351712661_h1tq.jpg', 'Masterpiece', 'bright', 'weekly', 'safe', '40cm x 40cm x 38cm', '99.9% Lock', '50-year sculpted Japanese Juniper floating smoothly above a Zen magnetic pedestal. Enhances mental clarity and room acoustics.'),
('pk-smartpot-05', 'Money Plant', 'g-plantiko-01', 'Plantiko Bio-Garden', 'Master Kenji', 'indoor', 119.00, 4.88, 76, 'https://i.pinimg.com/736x/4a/0b/9c/4a0b9c53067b00ff072e6d4abc0a27d3.jpg', 'Smart Hydration', 'low', 'auto', 'safe', '22cm x 22cm x 12cm', '100% Lock', 'Universal magnetic floating base with digital moisture display screen, wireless induction charging, and customizable RGB glow strip.'),
('pk-gardener-bonsai-99', 'Chinise Bot Plant', 'g-plantiko-01', 'Plantiko Bio-Garden', 'Master Kenji', 'indoor', 299.00, 5.00, 0, 'https://plantorbit.com/cdn/shop/files/Chinese_Bot_Plant.webp?v=1786351365', 'Gardener Selection', 'bright', 'auto', 'any', '30cm x 30cm', '99.9% Lock', 'Hand-sculpted zero-gravity Chinese Bot Plant (Chinise Bot Plant) with bio-magnetic levitation pedestal.'),
('pk-rubber-07', 'Rubber Plant', 'g-plantiko-01', 'Plantiko Bio-Garden', 'Master Kenji', 'indoor', 279.50, 5.00, 0, 'https://cdn.commmerce.com/uploads/pasumai-thottakalai-1/productImages/full/17113815426908rubber-plant-tall-inntinn-in-1-26730300965021.jpg', 'MagLev Deluxe', 'bright', 'auto', 'any', '30cm x 30cm', '99.9% Lock', 'Premium zero-gravity Rubber Plant floating smoothly above a Zen pedestal.')
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

# Fashion Bloom E-Commerce Website

A comprehensive e-commerce platform for selling fashion accessories including digital watches, normal watches, bracelets, and stainless chains. Built with modern web technologies and featuring AI-powered recommendations, secure payment processing, and responsive design.

## Features

### Core E-Commerce Features
- **Product Catalog**: Browse products by category with advanced filtering and search
- **Shopping Cart**: Add, remove, and manage items with real-time updates
- **Wishlist**: Save favorite items for later purchase
- **User Authentication**: Secure registration, login, and profile management
- **Order Management**: Complete checkout process with order tracking
- **Product Reviews**: Customer reviews and ratings system

### AI-Powered Features
- **Personalized Recommendations**: AI-driven product suggestions based on browsing history
- **Smart Search**: Intelligent search with auto-suggestions
- **Behavioral Tracking**: User behavior analysis for improved recommendations
- **Trending Products**: Dynamic trending product identification

### Modern Web Technologies
- **Responsive Design**: Mobile-first design that works on all devices
- **Progressive Web App**: Fast loading with offline capabilities
- **Real-time Updates**: Live cart and wishlist synchronization
- **Social Sharing**: Share products on social media platforms

### Security Features
- **Secure Authentication**: Password hashing and session management
- **CSRF Protection**: Cross-site request forgery prevention
- **Input Validation**: Comprehensive data sanitization
- **SQL Injection Prevention**: Prepared statements and parameterized queries

## Technology Stack

### Frontend
- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with Flexbox and Grid layouts
- **JavaScript (ES6+)**: Interactive functionality and AJAX requests
- **Font Awesome**: Icon library for UI elements
- **Google Fonts**: Typography enhancement

### Backend
- **PHP 8.1+**: Server-side scripting and API development
- **MySQL 8.0+**: Relational database management
- **Apache 2.4+**: Web server configuration
- **PDO**: Database abstraction layer for security

### Development Tools
- **XAMPP Compatible**: Local development environment
- **RESTful APIs**: Clean API architecture
- **JSON**: Data exchange format
- **Session Management**: User state persistence

## Installation Guide

### Prerequisites
- PHP 8.1 or higher
- MySQL 8.0 or higher
- Apache 2.4 or higher
- Web browser with JavaScript enabled

### Local Development Setup

1. **Install XAMPP** (or individual components):
   ```bash
   # On Ubuntu/Debian
   sudo apt update
   sudo apt install apache2 mysql-server php php-mysql php-json php-mbstring php-xml php-curl
   ```

2. **Clone/Download the project**:
   ```bash
   git clone [repository-url]
   # or extract the project files to your web directory
   ```

3. **Database Setup**:
   ```bash
   # Start MySQL service
   sudo systemctl start mysql
   
   # Create database and import schema
   mysql -u root -p
   CREATE DATABASE fashion_bloom CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   exit
   
   # Import the database schema
   mysql -u root -p fashion_bloom < php/database_setup.sql
   ```

4. **Configure Database Connection**:
   Edit `php/config.php` and update database credentials:
   ```php
   define('DB_HOST', 'localhost');
   define('DB_USERNAME', 'root');
   define('DB_PASSWORD', 'your_password');
   define('DB_NAME', 'fashion_bloom');
   ```

5. **Set File Permissions**:
   ```bash
   sudo chown -R www-data:www-data /var/www/html/fashion_bloom_website
   sudo chmod -R 755 /var/www/html/fashion_bloom_website
   ```

6. **Start Services**:
   ```bash
   sudo systemctl start apache2
   sudo systemctl start mysql
   ```

7. **Access the Website**:
   Open your browser and navigate to:
   - `http://localhost/fashion_bloom_website/`

### Production Deployment

1. **Server Requirements**:
   - Linux server (Ubuntu 20.04+ recommended)
   - PHP 8.1+ with required extensions
   - MySQL 8.0+ or MariaDB 10.5+
   - Apache 2.4+ or Nginx
   - SSL certificate for HTTPS

2. **Security Configuration**:
   - Update `php/config.php` with production settings
   - Set strong database passwords
   - Configure SSL/TLS encryption
   - Enable firewall rules
   - Set up regular backups

3. **Performance Optimization**:
   - Enable PHP OPcache
   - Configure MySQL query cache
   - Set up CDN for static assets
   - Enable Gzip compression

## Project Structure

```
fashion_bloom_website/
├── index.html              # Homepage
├── assets/                 # Static assets
│   ├── images/            # Product images and graphics
│   │   ├── logo.png
│   │   ├── hero-banner.png
│   │   └── products/      # Product category images
│   └── uploads/           # User uploaded files
├── css/
│   └── style.css          # Main stylesheet
├── js/                    # JavaScript files
│   ├── main.js           # Core functionality
│   ├── products.js       # Product management
│   ├── cart.js           # Shopping cart
│   ├── wishlist.js       # Wishlist functionality
│   └── recommendations.js # AI recommendations
├── php/                   # Backend PHP files
│   ├── config.php        # Database and site configuration
│   ├── auth.php          # Authentication system
│   ├── products.php      # Product management API
│   ├── cart.php          # Cart and order management
│   └── database_setup.sql # Database schema
└── README.md             # This documentation
```

## API Documentation

### Authentication Endpoints

#### POST /php/auth.php
- **register**: Create new user account
- **login**: User authentication
- **logout**: End user session
- **request_password_reset**: Request password reset
- **reset_password**: Reset user password
- **verify_email**: Verify email address
- **update_profile**: Update user profile
- **change_password**: Change user password

#### GET /php/auth.php
- **current_user**: Get current user information
- **check_auth**: Check authentication status

### Product Endpoints

#### GET /php/products.php
- **list**: Get products with filtering and pagination
- **get**: Get single product details
- **featured**: Get featured products
- **categories**: Get product categories
- **reviews**: Get product reviews
- **related**: Get related products
- **check_availability**: Check product stock

#### POST /php/products.php
- **add_review**: Add product review

### Cart & Order Endpoints

#### POST /php/cart.php
- **add_to_cart**: Add item to cart
- **update_cart**: Update cart item quantity
- **remove_from_cart**: Remove item from cart
- **clear_cart**: Clear entire cart
- **create_order**: Create order from cart
- **cancel_order**: Cancel existing order

#### GET /php/cart.php
- **cart_items**: Get cart items
- **cart_count**: Get cart item count
- **orders**: Get user orders
- **order**: Get order details

## Database Schema

### Core Tables
- **users**: User accounts and profiles
- **products**: Product catalog
- **product_images**: Product image gallery
- **product_reviews**: Customer reviews and ratings
- **cart_items**: Shopping cart contents
- **wishlist**: User wishlist items
- **orders**: Order information
- **order_items**: Order line items

### Authentication Tables
- **email_verifications**: Email verification tokens
- **password_resets**: Password reset tokens
- **remember_tokens**: Remember me functionality
- **user_activities**: User activity logging

### Additional Tables
- **coupons**: Discount codes and promotions
- **user_addresses**: Shipping and billing addresses
- **newsletter_subscriptions**: Email newsletter
- **contact_messages**: Contact form submissions
- **admin_users**: Administrative users

## Configuration

### Environment Variables
Update `php/config.php` with your specific settings:

```php
// Database Configuration
define('DB_HOST', 'localhost');
define('DB_USERNAME', 'your_username');
define('DB_PASSWORD', 'your_password');
define('DB_NAME', 'fashion_bloom');

// Site Configuration
define('SITE_URL', 'https://your-domain.com');
define('SITE_NAME', 'Fashion Bloom');
define('ADMIN_EMAIL', 'admin@your-domain.com');

// Security Settings
define('JWT_SECRET', 'your-secret-key');
define('ENCRYPTION_KEY', 'your-encryption-key');

// Payment Gateway Settings
define('STRIPE_PUBLIC_KEY', 'pk_live_...');
define('STRIPE_SECRET_KEY', 'sk_live_...');
```

### Apache Configuration
Create a virtual host for the website:

```apache
<VirtualHost *:80>
    ServerName fashionbloom.local
    DocumentRoot /var/www/html/fashion_bloom_website
    
    <Directory /var/www/html/fashion_bloom_website>
        AllowOverride All
        Require all granted
    </Directory>
    
    ErrorLog ${APACHE_LOG_DIR}/fashionbloom_error.log
    CustomLog ${APACHE_LOG_DIR}/fashionbloom_access.log combined
</VirtualHost>
```

## Features in Detail

### AI-Powered Recommendations
The recommendation engine uses multiple algorithms:
- **Collaborative Filtering**: Based on similar user behavior
- **Content-Based Filtering**: Based on product attributes
- **Trending Analysis**: Popular products identification
- **Personalization**: User-specific recommendations

### Security Measures
- Password hashing using PHP's `password_hash()`
- CSRF token validation for forms
- SQL injection prevention with prepared statements
- Input sanitization and validation
- Session security with timeout
- XSS protection with output escaping

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interface
- Optimized images for different screen sizes
- Progressive enhancement

### Performance Optimization
- Lazy loading for images
- Minified CSS and JavaScript
- Database query optimization
- Caching strategies
- CDN integration ready

## Testing

### Manual Testing Checklist
- [ ] User registration and login
- [ ] Product browsing and search
- [ ] Add to cart functionality
- [ ] Wishlist operations
- [ ] Checkout process
- [ ] Order management
- [ ] Responsive design on mobile
- [ ] Cross-browser compatibility

### Test Accounts
Default test accounts (password: `password123`):
- **Customer**: `john@example.com`
- **Admin**: `admin@fashionbloom.com`

## Troubleshooting

### Common Issues

1. **Database Connection Error**:
   - Check MySQL service status
   - Verify database credentials in `config.php`
   - Ensure database exists and is accessible

2. **Permission Denied Errors**:
   - Check file permissions: `chmod -R 755`
   - Verify web server user ownership: `chown -R www-data:www-data`

3. **PHP Errors**:
   - Enable error reporting in development
   - Check PHP error logs
   - Verify required PHP extensions are installed

4. **Images Not Loading**:
   - Check file paths in database
   - Verify image file permissions
   - Ensure images exist in correct directories

### Debug Mode
Enable debug mode by setting in `config.php`:
```php
error_reporting(E_ALL);
ini_set('display_errors', 1);
```

## Contributing

### Development Guidelines
- Follow PSR-12 coding standards for PHP
- Use semantic HTML5 elements
- Write clean, commented JavaScript
- Maintain responsive design principles
- Test across multiple browsers and devices

### Code Structure
- Keep functions small and focused
- Use meaningful variable and function names
- Implement proper error handling
- Follow security best practices
- Document complex logic

## License

This project is developed for educational and demonstration purposes. Please ensure you have proper licenses for any third-party assets used in production.

## Support

For technical support or questions:
- Check the troubleshooting section
- Review the API documentation
- Examine the database schema
- Test with provided sample data

## Version History

### v1.0.0 (Current)
- Initial release with core e-commerce functionality
- AI-powered recommendation system
- Responsive design implementation
- Complete user authentication system
- Shopping cart and order management
- Product catalog with search and filtering
- Admin panel for product management

## Future Enhancements

### Planned Features
- Real-time chat support
- Advanced analytics dashboard
- Multi-language support
- Mobile app development
- Advanced payment options
- Inventory management system
- Email marketing integration
- SEO optimization tools

### Technical Improvements
- API rate limiting
- Advanced caching mechanisms
- Microservices architecture
- Docker containerization
- Automated testing suite
- CI/CD pipeline setup
- Performance monitoring
- Security auditing tools

---

**Fashion Bloom** - Revolutionizing online fashion accessory shopping with AI-powered personalization and modern web technologies.


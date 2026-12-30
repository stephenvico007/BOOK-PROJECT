# Christy & Victor Udoh Foundation API

## Project Overview

The Christy & Victor Udoh Foundation API is a backend application designed to manage book donations, donors, beneficiaries, book inventory, and book distributions.

The system helps the foundation keep track of donated books, manage available stock, record distributions, and monitor its activities.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Cloudinary
- Multer
- Nodemailer
- Swagger UI

## Main Features

- User registration and authentication
- Role-based access control
- Donor management
- Book management
- Donation management
- Beneficiary management
- Book distribution tracking
- Inventory management
- Dashboard reports
- Image uploads
- API documentation with Swagger

## Project Structure

```text
src/
├── config/
├── controller/
├── middleware/
├── model/
├── route/
├── utils/
├── validation/
├── app.js
└── index.js
```

## Installation

Clone the repository:

```bash
git clone https://github.com/stephenvico007/BOOK-PROJECT.git
```

Navigate into the project:

```bash
cd BOOK-PROJECT
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the project root and configure the required environment variables.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email
EMAIL_APP_PASSWORD=your_email_app_password
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Never upload your real `.env` file or secret credentials to GitHub.

## Running the Application

Start the development server:

```bash
npm run dev
```

The API runs at:

```text
http://localhost:5000
```

## API Documentation

Swagger documentation is available at:

```text
http://localhost:5000/api-docs
```

## API Routes

| Module | Base Endpoint |
|---|---|
| Authentication | `/api/auth` |
| Users | `/api/users` |
| Donors | `/api/donors` |
| Books | `/api/books` |
| Donations | `/api/donations` |
| Beneficiaries | `/api/beneficiaries` |
| Distributions | `/api/distributions` |
| Inventory | `/api/inventory` |
| Reports | `/api/reports` |

## Testing

The API can be tested using Postman or Swagger UI.

## License

This project is developed for the Christy & Victor Udoh Foundation.
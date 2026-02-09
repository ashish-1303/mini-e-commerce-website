# Mini E-Commerce Website 

This is a mini e-commerce website built as a part of interview process for remote internship.
The goal of this project is to demonstrate clean code structure, practical implementation, and the use of Docker for containerization.


## Features : 

### Frontend (React + Vite)
- Product listing page
- Product card with image, name, price
- Add to cart functionality
- Cart page with:
  - Quantity increment / decrement
  - Remove item from cart
  - Total price calculation
  - Empty cart handling
  - Continue shopping option
- State management using Context API
- Fully responsive design
- Functional components only
- No UI libraries used


### Backend (Node.js + Express)
- REST APIs:
  - `GET /products`
  - `POST /cart`
- MongoDB integration
- Input validation middleware
- Centralized error handling
- Environment variables using `.env`


## Tech Stack :

- Frontend: React, Vite, Context API, CSS
- Backend: Node.js, Express.js
- Database: MongoDB
- Containerization: Docker, Docker Compose


## Docker : 

- Dockerfile for frontend
- Dockerfile for backend
- Application runs using a single command : docker compose up --build



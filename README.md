# Event Management System 🎉

A full-stack web application for managing events, allowing users to create, browse, and register for events. Built with **React**, **Node.js/Express**, and **MySQL**.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [User Roles](#user-roles)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### User Features
- **User Registration & Login** - Secure authentication with JWT tokens
- **Browse Events** - View all available events with details
- **Event Registration** - Register for events and receive confirmation emails
- **My Events Dashboard** - View all registered events in one place
- **Email Notifications** - Automatic email confirmation when registering for events

### Admin Features
- **Create Events** - Add new events with title, description, date, location, and capacity
- **View All Events** - Manage all created events
- **Delete Events** - Remove events (automatically removes all associated registrations)
- **Event Management** - Full control over event lifecycle

### Technical Features
- **JWT Authentication** - Secure token-based authentication
- **Responsive Design** - Works on desktop and mobile devices
- **Error Handling** - Comprehensive error messages and logging
- **Email Service** - Gmail SMTP integration for event confirmations
- **Database Relationships** - Proper normalization with foreign keys

## 🛠️ Tech Stack

### Frontend
- **React 18.2.0** - UI library
- **Vite 7.1.9** - Build tool and dev server
- **Axios** - HTTP client for API requests
- **React Router** - Client-side routing
- **CSS3** - Styling and responsive design

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL2** - Database driver
- **JWT (jsonwebtoken)** - Authentication
- **Nodemailer** - Email service
- **dotenv** - Environment variables

### Database
- **MySQL** - Relational database

## 📦 Prerequisites

- **Node.js** (v14 or higher)
- **MySQL** (v5.7 or higher)
- **Git**
- **Gmail account** (for email notifications)
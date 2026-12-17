# 🚌 Transportation SaaS Platform

A multi-tenant SaaS platform designed to help private bus transportation companies manage their fleets, drivers, routes, trips, passengers, and reservations through a centralized system.

The platform provides dedicated interfaces for administrators, transportation companies, drivers, and passengers.

## 🎯 Project Overview

The objective of this project is to simplify private transportation management by providing an integrated solution for:

- School transportation.
- University transportation.
- Employee transportation.
- Private bus rentals.
- Intercity transportation.
- Tourism and organized trips.

The system follows a multi-tenant architecture, allowing multiple transportation companies to operate independently within the same platform.

## 🏗️ System Architecture

The platform consists of four main applications:

| Application | Technology | Responsibility |
|---|---|---|
| Admin Dashboard | Next.js | Manage companies, subscriptions, and platform settings |
| Passenger Web | Next.js | Search trips and reserve seats |
| Driver Mobile App | React Native + Expo | Manage assigned trips and GPS tracking |
| Backend API | Express + TypeScript | Central business logic and API services |

### Architecture Overview

```text
                 Transportation SaaS
                         |
          +--------------+--------------+
          |              |              |
       Admin         Passenger        Driver
    
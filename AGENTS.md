
# Equipment Rental Platform — Project Instructions

## Project Overview
Build a full-stack Equipment Rental Marketplace.

The platform has three user roles:
- customer
- owner
- admin

## Technology Stack

### Frontend
- Next.js App Router
- TypeScript
- Tailwind CSS
- HeroUI / shadcn/ui / DaisyUI

### Backend
- Express.js
- JavaScript
- MongoDB

### Authentication
- Better Auth
- MongoDB adapter
- Google OAuth
<!-- - JWT authentication -->
- Role-based authorization

### Payment
- Stripe Checkout
- Stripe Webhooks

### Image Hosting
- imgbb or direct image link or any safe image hosting

## Architecture Rules

- Keep frontend and backend separate.
- Frontend communicates with Express through API requests.
- Keep database operations in backend data-access modules.
- Keep business logic separate from route definitions.
- Use reusable React components.
- Use TypeScript types for frontend data.
- Follow the existing project structure.

## Authentication Rules

- Default user role is customer.
- Never allow public registration as a admin.
<!-- - Verify JWT tokens in Express.
- Implement verifyToken, verifyRenter,
  verifyOwner, and verifyAdmin middleware.
- Verify resource ownership on protected operations.
- Never trust user roles supplied by the frontend. -->

<!-- ## Equipment Rules

- Equipment created by owners must have pending status.
- Only admins can approve or reject equipment.
- Only approved equipment is publicly visible.
- Owners can manage only their own equipment. -->

<!-- ## Booking Rules

- Only authenticated customers can create bookings.
- Calculate rental amounts on the backend.
- Check overlapping rental reservations.
- Validate requested quantities.
- Prevent double booking.
- Store payment and booking statuses separately. -->

<!-- ## Payment Rules

- Create Stripe Checkout Sessions on the backend.
- Never trust payment amounts supplied by the frontend.
- Verify Stripe webhook signatures.
- Update payment status only after verified payment events.
- Prevent duplicate payment processing. -->

<!-- ## Dashboard Rules

- Customers can access only their own bookings and favorites.
- Owners can access only their own equipment,
  rental bookings, and earnings.
- Admins can manage platform users, equipment,
  bookings, and analytics.
- Calculate analytics using MongoDB aggregation. -->

## Development Guidelines

- Implement one feature at a time.
- Inspect existing code before making changes.
- Avoid unnecessary dependencies.
- Avoid unnecessary code duplication.
- Do not rewrite working features without a reason.
- Handle loading, error, empty, and success states.
- Validate API inputs on the backend.
- Never expose environment variables or secrets.
- Never hardcode sensitive credentials.
- Update documentation when architecture changes.

## Verification

- Inspect available package scripts before running commands.
- Run relevant lint, typecheck, build, and test commands.
  Only use commands that exist in the project.
- Explain any failed checks.
- Do not claim a feature is complete without testing it.

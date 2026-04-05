# Smart Udhar (Credit Management) System

A complete full-stack credit management system built with Node.js, Express, and Supabase.

## Features

- Add and manage customers
- Track udhar (credit) entries
- Mark entries as paid
- Real-time dashboard with statistics
- Clean and responsive UI
- Mobile-friendly design

## Project Structure

```
smart-udhar-system/
├── config/
│   └── database.js          # Supabase database connection
├── models/
│   ├── customer.js          # Customer data operations
│   └── udhar.js             # Udhar data operations
├── controllers/
│   ├── customerController.js # Customer business logic
│   └── udharController.js    # Udhar business logic
├── routes/
│   ├── customerRoutes.js    # Customer API routes
│   └── udharRoutes.js       # Udhar API routes
├── public/
│   ├── index.html           # Frontend HTML
│   ├── styles.css           # Frontend styling
│   └── app.js               # Frontend JavaScript
├── server.js                # Main Express server
├── package.json             # Dependencies
└── .env                     # Environment variables
```

## Technology Stack

**Backend:**
- Node.js
- Express.js
- Supabase (PostgreSQL database)

**Frontend:**
- HTML5
- CSS3
- Vanilla JavaScript

## Database Schema

**Customers Table:**
- id (UUID, primary key)
- name (text, required)
- phone (text, optional)
- created_at (timestamp)

**Udhar Table:**
- id (UUID, primary key)
- customer_id (UUID, foreign key)
- amount (numeric, required)
- status (text: 'pending' or 'paid')
- date (timestamp)
- created_at (timestamp)

## API Endpoints

### Customers
- `POST /api/customers` - Create a new customer
- `GET /api/customers` - Get all customers with pending amounts

### Udhar
- `POST /api/udhar` - Create a new udhar entry
- `GET /api/udhar` - Get all udhar entries
- `PUT /api/udhar/:id` - Mark udhar as paid
- `GET /api/udhar/dashboard` - Get dashboard statistics

### Health Check
- `GET /api/health` - Check API status

## How to Run

### Prerequisites
- Node.js installed
- Supabase account (already configured)

### Installation Steps

1. Install dependencies:
```bash
npm install
```

2. Environment variables are already configured in `.env`

3. Start the server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## Usage Guide

### Adding a Customer
1. Fill in the customer name (required)
2. Optionally add a phone number
3. Click "Add Customer"

### Adding Udhar Entry
1. Select a customer from the dropdown
2. Enter the amount
3. Optionally select a date (defaults to today)
4. Click "Add Udhar"

### Marking as Paid
1. Find the entry in the Udhar Entries table
2. Click "Mark Paid" button
3. Confirm the action

### Dashboard
The dashboard shows:
- Total Pending Amount
- Total Paid Amount
- Total Number of Entries

## Development Scripts

```bash
npm start      # Start the server
npm run dev    # Start in development mode
npm run build  # Build the project
npm test       # Run tests
```

## Features Explained

### Customer Management
- Add new customers with name and optional phone number
- View all customers with their total pending amounts
- Automatically calculated pending totals

### Udhar Tracking
- Create udhar entries linked to customers
- Track amount, date, and status
- View complete history of all entries

### Payment Management
- Mark individual entries as paid
- Visual status indicators
- Prevents duplicate payments

### Dashboard Analytics
- Real-time statistics
- Color-coded metrics
- Total pending vs paid amounts

## Error Handling

The application includes comprehensive error handling:
- Form validation
- API error responses
- User-friendly error messages
- Database constraint checks

## Security Features

- Row Level Security (RLS) enabled
- Input validation
- SQL injection protection
- CORS enabled for API access

## Mobile Responsive

The UI is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## Color Coding

- Red: Pending amounts
- Green: Paid amounts
- Blue: Total entries
- Purple: Primary actions

## Future Enhancements

Potential features to add:
- Customer search and filtering
- Date range filtering for entries
- Export to CSV/PDF
- Payment reminders
- Customer credit limits
- Multi-user authentication
- Detailed reports

## Support

For issues or questions, please check:
- Database connection in `.env`
- Server logs in console
- Browser console for frontend errors

## License

ISC

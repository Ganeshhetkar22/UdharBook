# Quick Start Guide

## Step-by-Step Instructions for Beginners

### Step 1: Run the Application

Open your terminal and run:

```bash
npm start
```

You should see:
```
✅ Smart Udhar System running on port 3000
📊 Dashboard: http://localhost:3000
🔗 API Health: http://localhost:3000/api/health
```

### Step 2: Open in Browser

Open your web browser and go to:
```
http://localhost:3000
```

### Step 3: Add Your First Customer

1. Look for the "Add New Customer" form on the left
2. Enter a customer name (e.g., "Ramesh Kumar")
3. Optionally add a phone number (e.g., "9876543210")
4. Click "Add Customer"
5. You'll see a success notification!

### Step 4: Add Udhar Entry

1. Now the customer dropdown will show your new customer
2. Select the customer from "Select Customer" dropdown
3. Enter an amount (e.g., "500")
4. The date is auto-filled with today's date
5. Click "Add Udhar"
6. Watch the dashboard update!

### Step 5: View Your Data

- Check the "Customers" table to see all customers with pending amounts
- Check the "Udhar Entries" table to see all credit entries
- The dashboard shows total pending and paid amounts

### Step 6: Mark as Paid

1. Find an entry in the "Udhar Entries" table
2. Click the "Mark Paid" button
3. Confirm the action
4. Watch it change to "Paid" status!

## Testing the API Directly

You can test the API using curl or any API client:

### Health Check
```bash
curl http://localhost:3000/api/health
```

### Get All Customers
```bash
curl http://localhost:3000/api/customers
```

### Create Customer
```bash
curl -X POST http://localhost:3000/api/customers \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Customer","phone":"1234567890"}'
```

### Get Dashboard Stats
```bash
curl http://localhost:3000/api/dashboard
```

### Create Udhar Entry
```bash
curl -X POST http://localhost:3000/api/udhar \
  -H "Content-Type: application/json" \
  -d '{"customer_id":"CUSTOMER_ID_HERE","amount":1000}'
```

### Mark as Paid
```bash
curl -X PUT http://localhost:3000/api/udhar/UDHAR_ID_HERE \
  -H "Content-Type: application/json"
```

## Common Issues and Solutions

### Issue: Port 3000 already in use
**Solution:** Change the PORT in `.env` file to a different number (e.g., 3001)

### Issue: Cannot connect to database
**Solution:** Check that `.env` file has correct Supabase credentials

### Issue: Changes not reflecting
**Solution:** Hard refresh the browser (Ctrl+Shift+R or Cmd+Shift+R)

### Issue: Form not submitting
**Solution:** Open browser console (F12) and check for errors

## Understanding the Code

### Backend Flow
```
Request → Routes → Controllers → Models → Database → Response
```

### Frontend Flow
```
User Action → Event Listener → Fetch API → Update UI
```

### File Purposes

**Backend:**
- `server.js` - Starts the Express server
- `routes/*.js` - Define API endpoints
- `controllers/*.js` - Handle business logic
- `models/*.js` - Database operations
- `config/database.js` - Database connection

**Frontend:**
- `index.html` - Page structure
- `styles.css` - Visual styling
- `app.js` - Interactive functionality

## Next Steps

1. Try adding multiple customers
2. Add multiple udhar entries for the same customer
3. Mark some as paid and observe the dashboard
4. Try the mobile view (resize your browser)

## Tips for Customization

- Change colors in `public/styles.css`
- Modify form fields in `public/index.html`
- Add new features by following the MVC pattern
- Check the README.md for detailed documentation

## Need Help?

- Check server console for backend errors
- Check browser console (F12) for frontend errors
- Review the code comments for explanations
- All code is beginner-friendly and well-commented

Happy Coding! 🚀

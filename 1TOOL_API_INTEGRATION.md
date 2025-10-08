# 1Tool API Integration - Complete Guide

## ✅ What Was Fixed

### 1. **Correct API Endpoints**
Updated all API calls to use the correct 1Tool API structure:
- Changed from `/contacts` to `/api/contacts`
- Changed from `/invoices` to `/api/invoices`
- Base URL: `https://my.1tool.com/suite/api`

### 2. **Proper Field Mapping**

#### Contacts (Customers)
The 1Tool contacts API uses German field names. We now map them correctly:

| 1Tool Field | Our Field | Description |
|-------------|-----------|-------------|
| `id` | `id` | Contact ID |
| `firma` | `name` | Company name (primary) |
| `vorname` | `name` | First name (fallback) |
| `name` | `name` | Last name (fallback) |
| `mail` | `email` | Primary email |
| `mail2` | `email` | Secondary email (fallback) |
| `telefon` | `phone` | Phone number |
| `handy` | `phone` | Mobile phone (fallback) |
| `strasse` | `address` | Street address |
| `plz` | `address` | Postal code |
| `ort` | `address` | City |

#### Invoices
The 1Tool invoices API structure:

| 1Tool Field | Our Field | Description |
|-------------|-----------|-------------|
| `id` | `id` & `invoice_number` | Invoice ID |
| `contact_id` | `customer_id` | Links to contact |
| `create_timestamp` | `date` | Invoice date |
| `total` | `amount` | Total amount |
| `total_netto` | `amount` | Net amount (fallback) |
| `is_paid` | `status` | Payment status (1/true = paid, 0/false = unpaid) |
| `customer_text` | `customer_name` | Customer name |
| `title` | `description` | Invoice title |
| `comment` | `description` | Invoice comment (fallback) |

### 3. **Pagination Support**
Implemented proper pagination to fetch all records:
- Fetches 200 records per page
- Automatically loops through all pages using `meta.last_page`
- Displays progress in console logs

### 4. **Environment Configuration**
Created `.env` file with:
```bash
REACT_APP_1TOOL_API_KEY=your_api_key_here
REACT_APP_1TOOL_API_BASE_URL=https://my.1tool.com/suite/api
```

## 📊 API Response Structure

Both contacts and invoices follow this structure:

```json
{
  "data": [...],  // Array of records
  "links": {
    "first": "...",
    "last": "...",
    "prev": "...",
    "next": "..."
  },
  "meta": {
    "current_page": 1,
    "last_page": 10,
    "per_page": 200,
    "total": 2000
  }
}
```

## 🔧 How It Works

### Fetching All Customers
```typescript
OneToolAPI.getAllCustomersPaginated()
```
- Fetches `/api/contacts` with pagination
- Maps German fields to English
- Returns array of `Customer` objects

### Fetching All Invoices
```typescript
OneToolAPI.getAllInvoicesPaginated()
```
- Fetches `/api/invoices` with pagination
- Maps invoice fields properly
- Returns array of `Invoice` objects

### Fetching Customer Statistics
```typescript
OneToolAPI.getAllCustomersWithInvoiceStats()
```
- Fetches all customers and all invoices in parallel
- Aggregates invoice data by customer
- Calculates:
  - Total invoice count
  - Paid invoice count
  - Unpaid invoice count
  - Total amount
  - Last invoice date

### Filtering Invoices by Customer
```typescript
OneToolAPI.getInvoices({ customer_id: '123' })
```
- Fetches invoices using `contact_id` parameter
- Returns only invoices for that customer

### Filtering by Payment Status
```typescript
OneToolAPI.getInvoices({ status: 'paid' })
// or
OneToolAPI.getInvoices({ status: 'unpaid' })
```
- Converts to 1Tool's `is_paid` parameter (1 or 0)

## 🚀 Testing the Integration

### 1. Start the Application
```bash
npm start
```

### 2. Check Browser Console
You should see logs like:
```
🌐 Fetching customers from 1Tool API...
📊 Raw API Response: {...}
✅ Customers fetched successfully: 100
```

### 3. Test Customer Search
- Type a customer name in the search box
- The app fetches from `/api/contacts` and filters client-side

### 4. Test Invoice Fetching
- Select a customer
- The app fetches their invoices using `contact_id`
- Displays paid/unpaid counts

## ⚠️ Known Limitations

### CORS Issues
If you see CORS errors in the console:
```
Preflight response is not successful. Status code: 405
```

This means the 1Tool API doesn't properly support CORS from browsers. Solutions:

1. **Contact 1Tool Support** - Ask them to enable CORS headers
2. **Use a Proxy Server** - Set up a backend proxy
3. **Demo Mode** - The app automatically falls back to demo data

### Rate Limiting
- The API may have rate limits
- Use pagination carefully when fetching large datasets
- Consider implementing caching

## 📝 Environment Variables

Create a `.env` file in the project root:

```bash
# 1Tool API Configuration
REACT_APP_1TOOL_API_KEY=your_api_key_here
REACT_APP_1TOOL_API_BASE_URL=https://my.1tool.com/suite/api
```

**Note:** After changing `.env`, you must restart the development server:
```bash
# Stop the server (Ctrl+C)
npm start
```

## 🔍 Debugging

### Enable Debug Logs
All API calls log to the browser console:
- 🌐 = API request
- 📊 = API response
- ✅ = Success
- ❌ = Error
- 🔄 = Fallback to demo mode

### Test API Connection
```javascript
// In browser console
import { APITest } from './services/api';
APITest.testConnection();
```

## 📚 Reference

- [1Tool Contacts API Docs](https://my.1tool.com/suite/api/docs#/Contact/get_api_contacts)
- [1Tool Invoices API Docs](https://my.1tool.com/suite/api/docs#/Invoice/get_api_invoices)

---

**Last Updated:** October 1, 2025


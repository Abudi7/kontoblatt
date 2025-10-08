# 🚀 Complete Installation Guide - Kontoblatt Invoice Application

## 📋 Prerequisites

Before starting the installation, ensure you have:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **1Tool API Access** - Get your API key from [1Tool API Docs](https://my.1tool.com/suite/api/docs#/)
- **Git** (optional, for version control)

## 🛠️ Installation Steps

### Step 1: Navigate to Project Directory
```bash
cd /Users/abdulrhmanalshalal/Desktop/kontoblatt
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install all required packages including:
- React 18 with TypeScript
- Material-UI (MUI) v5 for modern UI
- jsPDF for PDF generation
- Axios for API calls
- date-fns for date handling
- Framer Motion for animations

### Step 3: Environment Configuration

Create your environment file:
```bash
cp env.example .env
```

Edit the `.env` file with your actual 1Tool API credentials:
```env
# 1Tool API Configuration
# Get your API key from: https://my.1tool.com/suite/api/docs#/
REACT_APP_1TOOL_API_KEY=your_actual_api_key_here
REACT_APP_1TOOL_API_BASE_URL=https://my.1tool.com/suite/api
```

**Important:** Replace `your_actual_api_key_here` with your real 1Tool API key.

### Step 4: Start the Application
```bash
npm start
```

The application will open automatically in your browser at `http://localhost:3000`

## 🔑 Getting Your 1Tool API Key

1. Visit the [1Tool API Documentation](https://my.1tool.com/suite/api/docs#/)
2. Sign up or log in to your 1Tool account
3. Navigate to the API section
4. Generate or copy your API key
5. Add it to your `.env` file

## 🌐 API Integration Details

### Endpoints Used
- **GET /customers** - Fetch customer list
- **GET /customers?search={query}** - Search customers
- **GET /invoices** - Fetch invoices with filters
- **GET /invoices/{id}/pdf** - Get invoice PDF

### Authentication
All API requests use Bearer token authentication:
```
Authorization: Bearer <API_KEY>
```

### Filter Parameters
- `customer_id` - Filter by customer
- `date_from` - Start date filter (YYYY-MM-DD)
- `date_to` - End date filter (YYYY-MM-DD)
- `status` - Filter by 'paid' or 'unpaid'

## 🎯 Application Features

### ✅ Customer Search
- Real-time search with autocomplete
- Search by name, email, phone, or ID
- Recent customers quick access

### ✅ Invoice Management
- View all invoices for selected customer
- Filter by date range and status
- Sort by date, amount, or status
- Real-time search within invoices

### ✅ PDF Operations
- Preview individual invoices in browser
- Download individual invoice PDFs
- Generate comprehensive Kontoblatt reports

### ✅ Summary Reports (Kontoblatt)
- Customer information display
- Financial summaries (paid/unpaid amounts)
- Detailed invoice table
- Professional PDF generation

## 🚨 Troubleshooting

### Common Issues

#### 1. API Connection Issues
**Symptoms:** No data loading, API errors in console
**Solutions:**
- Verify your API key is correct in `.env` file
- Check network connectivity
- Ensure API base URL is correct: `https://my.1tool.com/suite/api`
- Check browser console for specific error messages

#### 2. PDF Preview Not Working
**Symptoms:** PDF preview dialog shows blank or error
**Solutions:**
- Check browser popup blockers
- Verify PDF endpoint is accessible
- Check browser console for CORS or other errors
- Try downloading instead of previewing

#### 3. Build Issues
**Symptoms:** npm start fails or build errors
**Solutions:**
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version: `node --version` (should be 16+)
- Update npm: `npm install -g npm@latest`

#### 4. Demo Mode vs Live Mode
**Symptoms:** Application shows "Demo Mode" instead of "Live Mode"
**Solutions:**
- Ensure `.env` file exists and contains valid API key
- Restart the development server after adding API key
- Check that `REACT_APP_1TOOL_API_KEY` is set correctly

### Debug Mode
The application includes comprehensive logging. Check browser console for:
- 🔧 Demo mode indicators
- 🌐 API request logs
- ✅ Success confirmations
- ❌ Error messages with details

## 📱 Browser Compatibility

The application works on:
- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🔒 Security Considerations

- API keys are stored in environment variables (not in code)
- No sensitive data is stored in localStorage
- All API requests use HTTPS
- PDF previews are handled securely

## 📊 Performance Notes

- The application includes pagination support for large datasets
- Invoice data is cached during the session
- PDF generation is optimized for performance
- Responsive design works on all device sizes

## 🆘 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review the browser console for error messages
3. Verify your 1Tool API credentials
4. Ensure all dependencies are installed correctly
5. Check the [1Tool API Documentation](https://my.1tool.com/suite/api/docs#/) for API-specific issues

## 🎉 Success Indicators

When everything is working correctly, you should see:
- "Live Mode" indicator in the top navigation
- Green success alert: "Connected to 1Tool API"
- Customer search returns real data
- Invoices load for selected customers
- PDF preview and download functions work
- Kontoblatt generation creates proper PDF reports

## 📝 Next Steps

After successful installation:
1. Test customer search functionality
2. Select a customer and verify invoice loading
3. Test PDF preview and download features
4. Generate a Kontoblatt report to verify PDF generation
5. Explore filtering and sorting options

---

**Ready to use!** 🚀 Your Kontoblatt Invoice Application is now fully installed and configured to work with the 1Tool API.


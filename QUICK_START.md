# 🚀 Quick Start Guide - Kontoblatt Invoice Application

## 📋 What You Get

A complete React application for managing customer invoices with 1Tool API integration:

✅ **Customer Search** - Find customers by name, email, or phone  
✅ **Invoice Management** - View, filter, and manage invoices  
✅ **PDF Preview** - Preview invoices directly in browser  
✅ **PDF Download** - Download individual invoice PDFs  
✅ **Kontoblatt Reports** - Generate comprehensive summary PDFs  
✅ **Modern UI** - Beautiful Material-UI interface  
✅ **Demo Mode** - Works immediately with sample data  

## 🎯 Quick Demo (2 minutes)

### Option 1: Run Demo Mode (Recommended for testing)
```bash
./start-demo.sh
```

### Option 2: Manual Setup
```bash
# Install dependencies
npm install

# Start development server
npm start
```

## 🔧 Demo Features

The application comes with sample data for immediate testing:

**Sample Customers:**
- John Smith (john.smith@email.com)
- Sarah Johnson (sarah.johnson@email.com)  
- Mike Wilson (mike.wilson@email.com)
- Emily Davis (emily.davis@email.com)
- David Brown (david.brown@email.com)

**Sample Invoices:**
- 8 invoices with various amounts and statuses
- Mix of paid and unpaid invoices
- Different date ranges for filtering

## 🎮 How to Test

1. **Search for a customer** - Try typing "John" or "Sarah"
2. **Select a customer** - Click on a customer from the dropdown
3. **Filter invoices** - Use date range and status filters
4. **Preview PDF** - Click the eye icon to preview invoices
5. **Download PDF** - Click the download icon to save PDFs
6. **Generate Kontoblatt** - Create a summary report PDF

## 🔌 Connect to Real 1Tool API

To use with real 1Tool API:

1. **Get your API key** from 1Tool
2. **Edit .env file:**
   ```env
   REACT_APP_1TOOL_API_KEY=your_actual_api_key_here
   ```
3. **Restart the application**

## 📁 Project Structure

```
kontoblatt/
├── src/
│   ├── components/          # React components
│   │   ├── CustomerSearch.tsx
│   │   ├── InvoiceTable.tsx
│   │   └── KontoblattGenerator.tsx
│   ├── services/           # API services
│   │   ├── api.ts          # 1Tool API integration
│   │   └── demoData.ts     # Demo data for testing
│   ├── App.tsx             # Main application
│   └── index.tsx           # Entry point
├── public/                 # Static files
├── package.json           # Dependencies
├── README.md             # Full documentation
└── start-demo.sh         # Quick demo script
```

## 🛠️ Technical Details

- **Framework:** React 18 with TypeScript
- **UI Library:** Material-UI (MUI) v5
- **PDF Generation:** jsPDF
- **HTTP Client:** Axios
- **Date Handling:** date-fns
- **Build Tool:** Create React App

## 🎨 Features Overview

### Customer Search
- Real-time autocomplete search
- Search by name, email, or phone
- Customer details display
- Responsive design

### Invoice Management
- Sortable invoice table
- Date range filtering
- Status filtering (paid/unpaid)
- Summary statistics
- Real-time updates

### PDF Features
- In-browser PDF preview
- PDF download functionality
- Individual invoice PDFs
- Comprehensive Kontoblatt reports

### Kontoblatt Reports
- Customer information
- Invoice summary
- Financial totals
- Professional PDF layout
- Customizable date ranges

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy Options
- **Vercel:** `vercel --prod`
- **Netlify:** Drag and drop the `build` folder
- **AWS S3:** Upload `build` folder contents
- **GitHub Pages:** Use GitHub Actions

## 🔒 Security

- API keys stored in environment variables
- No sensitive data in localStorage
- HTTPS for all API requests
- Secure PDF handling

## 📞 Support

- **Documentation:** See README.md for full details
- **Issues:** Create GitHub issues for bugs
- **Demo:** Use `./start-demo.sh` for quick testing

## 🎉 Ready to Go!

The application is fully functional and ready to use. Start with demo mode to explore all features, then connect to your 1Tool API when ready.

**Happy invoicing! 📘**











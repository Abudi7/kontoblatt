# 📘 Kontoblatt - Customer Invoice Application

A modern React application for managing customer invoices with 1Tool API integration. This application allows users to search for customers, filter invoices by date range, preview invoices as PDF, and generate comprehensive summary reports.

## 🎯 Features

- **Customer Search**: Search for customers by name or number using 1Tool API
- **Invoice Management**: View, filter, and manage customer invoices
- **PDF Preview**: Preview individual invoices directly in the browser
- **PDF Download**: Download individual invoice PDFs
- **Kontoblatt Report**: Generate comprehensive summary reports as PDF
- **Date Filtering**: Filter invoices by date range
- **Status Filtering**: Filter by paid/unpaid status
- **Modern UI**: Built with Material-UI for a professional look

## 🛠️ Technical Stack

- **Frontend**: React 18 with TypeScript
- **UI Framework**: Material-UI (MUI) v5
- **Date Handling**: date-fns
- **PDF Generation**: jsPDF
- **HTTP Client**: Axios
- **Build Tool**: Create React App

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- 1Tool API access and API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd kontoblatt
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file and add your 1Tool API credentials:
   ```env
   # Get your API key from: https://my.1tool.com/suite/api/docs#/
   REACT_APP_1TOOL_API_KEY=your_actual_api_key_here
   REACT_APP_1TOOL_API_BASE_URL=https://my.1tool.com/suite/api
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 📋 API Integration

This application integrates with the 1Tool API using the following endpoints:

### Customer Endpoints
- `GET /customers` - Fetch all customers
- `GET /customers?search={query}` - Search customers by name or number

### Invoice Endpoints
- `GET /invoices` - Fetch invoices with filters:
  - `customer_id` - Filter by customer
  - `date_from` - Start date filter
  - `date_to` - End date filter
  - `status` - Filter by paid/unpaid status
- `GET /invoices/{id}/pdf` - Get invoice PDF

### Authentication
All API requests include the Bearer token authentication:
```
Authorization: Bearer <API_KEY>
```

## 🎨 User Interface

### Main Components

1. **Customer Search**
   - Autocomplete search with real-time suggestions
   - Customer details display
   - Search by name, email, or phone

2. **Invoice Table**
   - Sortable and filterable invoice list
   - Date range picker
   - Status filter (paid/unpaid)
   - Summary statistics
   - PDF preview and download actions

3. **Kontoblatt Generator**
   - Summary statistics display
   - PDF generation with comprehensive report
   - Customer information
   - Invoice details table
   - Financial summaries

## 📊 Workflow

1. **Search Customer**: Enter customer name or number to find customers
2. **Select Customer**: Choose from search results
3. **Filter Invoices**: Set date range and status filters
4. **View Invoices**: Browse invoice table with summary statistics
5. **Preview/Download**: Click actions to view or download individual invoices
6. **Generate Report**: Create comprehensive Kontoblatt PDF report

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `REACT_APP_1TOOL_API_KEY` | Your 1Tool API key | Yes |
| `REACT_APP_1TOOL_API_BASE_URL` | 1Tool API base URL | Yes |

### API Configuration

Update the API base URL in `src/services/api.ts` if needed:
```typescript
const API_BASE_URL = 'https://api.1tool.com'; // Replace with actual URL
```

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile devices

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

### Deploy to Static Hosting

The application can be deployed to any static hosting service:
- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

## 🔒 Security Considerations

- API keys are stored in environment variables
- No sensitive data is stored in localStorage
- All API requests use HTTPS
- PDF previews are handled securely

## 🐛 Troubleshooting

### Common Issues

1. **API Connection Issues**
   - Verify your API key is correct
   - Check network connectivity
   - Ensure API base URL is correct

2. **PDF Preview Not Working**
   - Check browser popup blockers
   - Verify PDF endpoint is accessible
   - Check browser console for errors

3. **Build Issues**
   - Clear node_modules and reinstall
   - Check Node.js version compatibility
   - Verify all dependencies are installed

## 📝 Development

### Project Structure

```
src/
├── components/          # React components
│   ├── CustomerSearch.tsx
│   ├── InvoiceTable.tsx
│   └── KontoblattGenerator.tsx
├── services/           # API services
│   └── api.ts
├── App.tsx             # Main app component
└── index.tsx           # Entry point
```

### Adding New Features

1. Create new components in `src/components/`
2. Add API methods in `src/services/api.ts`
3. Update types as needed
4. Test thoroughly

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support and questions:
- Check the troubleshooting section
- Review the API documentation
- Create an issue in the repository

# 📄 PDF Format Update - Kontoblatt Generator

## 🎯 Changes Made

### 1. Updated PDF Format to Match Screenshot
The Kontoblatt PDF generation has been completely redesigned to match the exact format shown in the screenshot:

#### Header Section
- **Left Side**: Company information
  - "HEROSAN Healthcare GmbH (225018 2025/01)"
  - "Grazer Straße 8"
  - "8434 Tillmitsch"

- **Right Side**: Report information
  - "Kontoblatt" (main title, bold, larger font)
  - "vom 13. August 2025" (report date)
  - "Von: Jänner Bis: Dezember" (period)

#### Customer Information Section
- Gray background box with customer details
- Format: `{Customer ID} {Customer Name}`
- Address information below

#### Table Structure
Exact column headers matching the screenshot:
- **GKto-Nr** (General Ledger Account Number)
- **BS** (Booking Key/Type)
- **Beleg-Nr** (Document Number)
- **Beleg-Dat** (Document Date)
- **Text** (Description)
- **Ziel 30** (Target 30)
- **%** (Percentage)
- **Skonto/Steuer** (Discount/Tax)
- **GW-Soll** (Debit Amount)
- **GW-Haben** (Credit Amount)
- **GW-Saldo** (Balance)

#### Sub-headers
- **EB-Saldo** (Opening Balance) with value "0,00"
- **Nettoumsatz** (Net Turnover) with calculated value

#### Transaction Processing
- Each invoice generates two entries:
  1. **Invoice Entry** (debit): Account 3110, BS "AR", amount in GW-Soll
  2. **Payment Entry** (credit): BS "BA", negative amount in GW-Haben (if paid)

#### Totals Section
- Final line with totals for GW-Soll, GW-Haben, and GW-Saldo
- Bold formatting and underlined totals

### 2. Added "Fetch All Customers" Functionality

#### New Feature in CustomerSearch Component
- **Button**: "Fetch All Customers" with loading state
- **Functionality**: Uses `OneToolAPI.getAllCustomersPaginated()` to fetch all customers
- **UI Integration**: Button positioned in the header area next to the search title
- **Loading State**: Shows "Fetching..." with spinner during API call
- **Error Handling**: Displays error messages if fetch fails

#### API Integration
- Leverages existing `getAllCustomersPaginated()` method in the API service
- Handles pagination automatically for large customer datasets
- Includes comprehensive error handling and fallback mechanisms

## 🔧 Technical Implementation

### PDF Generation Updates
```typescript
// New helper functions for precise formatting
const addText = (text, x, y, fontSize, fontStyle, color, align) => { ... }
const addLine = (y, x1, x2, thickness) => { ... }
const formatCurrency = (amount) => { ... } // German format with commas
const formatDate = (date) => { ... } // German DD.MM.YYYY format
```

### Customer Fetching Updates
```typescript
const fetchAllCustomers = async () => {
  setLoadingAllCustomers(true);
  try {
    const allCustomers = await OneToolAPI.getAllCustomersPaginated();
    setCustomers(allCustomers);
    setShowRecent(false);
  } catch (err) {
    setError('Failed to fetch all customers. Please try again.');
  } finally {
    setLoadingAllCustomers(false);
  }
};
```

## 📊 Features

### PDF Format Features
- ✅ Exact match to screenshot layout
- ✅ German date and currency formatting
- ✅ Proper transaction processing (debit/credit entries)
- ✅ Running balance calculations
- ✅ Professional table structure with proper spacing
- ✅ Totals section with underlined final amounts

### Customer Fetching Features
- ✅ Single button to fetch all customers
- ✅ Loading state with spinner
- ✅ Error handling with user feedback
- ✅ Integration with existing search functionality
- ✅ Automatic pagination handling for large datasets

## 🎨 UI Improvements

### Customer Search Interface
- Added "Fetch All Customers" button in the header area
- Maintains existing search functionality
- Clean integration with current design
- Responsive layout that works on all screen sizes

### PDF Output
- Professional business document format
- Clean, readable table structure
- Proper German formatting standards
- Matches traditional Kontoblatt layout exactly

## 🚀 Usage

### Generate PDF Report
1. Select a customer from search or "Fetch All Customers"
2. View their invoices in the invoice table
3. Click "Generate Kontoblatt PDF"
4. PDF will be generated in the exact format shown in the screenshot

### Fetch All Customers
1. Click the "Fetch All Customers" button in the customer search section
2. Wait for the loading to complete
3. All customers will be loaded and available for selection
4. Use the search functionality to filter through all customers

## 📋 File Changes

### Modified Files
- `src/components/KontoblattGenerator.tsx` - Complete PDF format overhaul
- `src/components/CustomerSearch.tsx` - Added fetch all customers functionality

### Key Functions Added
- `generateKontoblatt()` - Updated to match screenshot format
- `fetchAllCustomers()` - New function to load all customers
- Enhanced helper functions for PDF generation

## ✅ Ready for Use

The application now generates PDFs in the exact format shown in the screenshot and includes functionality to fetch all customers from the 1Tool API. Both features are fully integrated and ready for production use.


# Customer Invoice PDF Generation Guide

## 🎯 Overview

This guide shows you how to fetch all customers with their invoices (paid and unpaid) to generate PDF reminders for unpaid invoices.

## 📊 Available API Methods

### 1. **Get All Customers with Invoice Statistics**

```typescript
const customersWithStats = await OneToolAPI.getAllCustomersWithInvoiceStats();
```

**Returns:**
```typescript
[
  {
    id: "123",
    name: "ABC Company GmbH",
    email: "contact@abc.com",
    phone: "+49 123 456789",
    address: "Hauptstraße 1, 10115 Berlin",
    invoiceCount: 10,        // Total invoices
    paidCount: 7,            // Paid invoices
    unpaidCount: 3,          // Unpaid invoices
    totalAmount: 15000.50,   // Total amount of all invoices
    lastInvoiceDate: "2024-10-15"
  },
  // ... more customers
]
```

### 2. **Get Specific Customer's Invoices**

```typescript
const invoices = await OneToolAPI.getInvoices({ 
  customer_id: "123" 
});
```

**Returns:**
```typescript
[
  {
    id: "INV-001",
    invoice_number: "INV-001",
    date: "2024-09-15",
    amount: 1500.00,
    status: "unpaid",
    customer_id: "123",
    customer_name: "ABC Company GmbH",
    description: "Web Development Services",
    raw: { /* full 1Tool invoice data */ }
  },
  // ... more invoices
]
```

### 3. **Get Only Unpaid Invoices for a Customer**

```typescript
const unpaidInvoices = await OneToolAPI.getInvoices({ 
  customer_id: "123",
  status: "unpaid"
});
```

### 4. **Search Customers with Invoice Data**

```typescript
const customers = await OneToolAPI.searchCustomersWithInvoices("Company Name");
```

## 🔧 Step-by-Step: Generate PDF for Customers with Unpaid Invoices

### Step 1: Fetch All Customers with Invoice Stats

```typescript
import OneToolAPI from './services/api';

async function getCustomersWithUnpaidInvoices() {
  // Get all customers with their invoice statistics
  const allCustomers = await OneToolAPI.getAllCustomersWithInvoiceStats();
  
  // Filter to only customers with unpaid invoices
  const customersWithUnpaid = allCustomers.filter(
    customer => customer.unpaidCount > 0
  );
  
  console.log(`Found ${customersWithUnpaid.length} customers with unpaid invoices`);
  return customersWithUnpaid;
}
```

### Step 2: Get Detailed Invoice Data for Each Customer

```typescript
async function getCustomerUnpaidInvoiceDetails(customerId: string) {
  // Fetch all unpaid invoices for this customer
  const unpaidInvoices = await OneToolAPI.getInvoices({
    customer_id: customerId,
    status: 'unpaid'
  });
  
  return unpaidInvoices;
}
```

### Step 3: Complete Example - Generate PDF Data

```typescript
async function prepareDataForPDFGeneration() {
  // Step 1: Get all customers with unpaid invoices
  const customers = await getCustomersWithUnpaidInvoices();
  
  // Step 2: For each customer, get their unpaid invoice details
  const pdfData = await Promise.all(
    customers.map(async (customer) => {
      const unpaidInvoices = await getCustomerUnpaidInvoiceDetails(customer.id);
      
      return {
        customer: {
          id: customer.id,
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
          address: customer.address,
        },
        unpaidInvoices: unpaidInvoices.map(invoice => ({
          invoiceNumber: invoice.invoice_number,
          date: new Date(invoice.date).toLocaleDateString('de-DE'), // German date format
          amount: invoice.amount.toFixed(2),
          description: invoice.description || 'Service',
          daysOverdue: calculateDaysOverdue(invoice.date),
        })),
        summary: {
          totalUnpaid: unpaidInvoices.reduce((sum, inv) => sum + inv.amount, 0).toFixed(2),
          count: unpaidInvoices.length,
        }
      };
    })
  );
  
  return pdfData;
}

// Helper function to calculate days overdue
function calculateDaysOverdue(invoiceDate: string): number {
  const today = new Date();
  const invDate = new Date(invoiceDate);
  const diffTime = today.getTime() - invDate.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}
```

### Step 4: Use the Data in Your PDF Component

```typescript
// In your React component
import { useState, useEffect } from 'react';

function UnpaidInvoicePDFGenerator() {
  const [pdfData, setPdfData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const data = await prepareDataForPDFGeneration();
        setPdfData(data);
      } catch (error) {
        console.error('Error loading PDF data:', error);
      } finally {
        setLoading(false);
      }
    }
    
    loadData();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1>Customers with Unpaid Invoices</h1>
      {pdfData.map((data) => (
        <div key={data.customer.id}>
          <h2>{data.customer.name}</h2>
          <p>Email: {data.customer.email}</p>
          
          <h3>Unpaid Invoices ({data.summary.count})</h3>
          <table>
            <thead>
              <tr>
                <th>Invoice Number</th>
                <th>Date (Datum)</th>
                <th>Amount</th>
                <th>Days Overdue</th>
              </tr>
            </thead>
            <tbody>
              {data.unpaidInvoices.map((invoice) => (
                <tr key={invoice.invoiceNumber}>
                  <td>{invoice.invoiceNumber}</td>
                  <td>{invoice.date}</td>
                  <td>€{invoice.amount}</td>
                  <td>{invoice.daysOverdue} days</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <p><strong>Total Unpaid: €{data.summary.totalUnpaid}</strong></p>
          
          <button onClick={() => generatePDF(data)}>
            Generate PDF Reminder
          </button>
        </div>
      ))}
    </div>
  );
}
```

## 📄 PDF Content Structure

Your PDF should include:

1. **Customer Information**
   - Name (Firma)
   - Address (Adresse)
   - Customer Number

2. **Unpaid Invoice List**
   - Invoice Number (Rechnungsnummer)
   - Date (Datum)
   - Amount (Betrag)
   - Description (Beschreibung)

3. **Summary**
   - Total unpaid amount
   - Number of overdue invoices
   - Payment instructions

## 🚀 Quick Test in Browser Console

Open your browser console (F12) and test:

```javascript
// Test 1: Get all customers with invoices
const customers = await OneToolAPI.getAllCustomersWithInvoiceStats();
console.log('Customers:', customers);

// Test 2: Get unpaid invoices for first customer
const customerId = customers[0]?.id;
const unpaid = await OneToolAPI.getInvoices({ 
  customer_id: customerId, 
  status: 'unpaid' 
});
console.log('Unpaid invoices:', unpaid);

// Test 3: Get paid invoices for comparison
const paid = await OneToolAPI.getInvoices({ 
  customer_id: customerId, 
  status: 'paid' 
});
console.log('Paid invoices:', paid);
```

## 🎨 Example PDF Email Template

```
Sehr geehrte/r [Customer Name],

hiermit möchten wir Sie daran erinnern, dass folgende Rechnungen noch offen sind:

┌─────────────────┬─────────────┬─────────────┐
│ Rechnungsnummer │ Datum       │ Betrag      │
├─────────────────┼─────────────┼─────────────┤
│ INV-001         │ 15.09.2024  │ €1,500.00   │
│ INV-002         │ 20.09.2024  │ €2,300.00   │
│ INV-003         │ 25.09.2024  │ €890.50     │
└─────────────────┴─────────────┴─────────────┘

Gesamtbetrag: €4,690.50

Bitte überweisen Sie den offenen Betrag innerhalb der nächsten 14 Tage.

Mit freundlichen Grüßen
```

## 📊 Data Flow Diagram

```
1. User clicks "Generate PDFs for Unpaid Invoices"
   ↓
2. Call getAllCustomersWithInvoiceStats()
   ↓
3. Filter customers where unpaidCount > 0
   ↓
4. For each customer:
   - Call getInvoices({ customer_id, status: 'unpaid' })
   - Format invoice data
   - Generate PDF with customer info + invoices
   ↓
5. Display/Download PDFs
```

## ⚡ Performance Tips

1. **Batch Processing**: Process customers in batches to avoid overwhelming the API
2. **Caching**: Cache the customer/invoice data for 5-10 minutes
3. **Progress Indicator**: Show progress when generating many PDFs
4. **Error Handling**: Handle cases where customer has no invoices

## 🔍 Debug Checklist

✅ API returns customers with `unpaidCount > 0`  
✅ Invoice dates are properly formatted  
✅ Invoice numbers are displayed correctly  
✅ Amounts are in correct currency format  
✅ Customer contact information is complete  
✅ PDF generation doesn't crash with missing data  

---

**Need Help?** Check the browser console for detailed logs of API calls and responses.


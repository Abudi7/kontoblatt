// Demo data for testing the application without 1Tool API
import { Customer, Invoice, InvoiceFilters } from './api';

export const demoCustomers: Customer[] = [
  {
    id: '202845',
    name: 'Isser Tanja Meister',
    email: 'tanja.meister@email.com',
    phone: '+43-512-123456',
    address: 'Marienplatz 4, 6112 Wattens',
  },
  {
    id: '202846',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+43-512-234567',
    address: 'Hauptstraße 15, 6020 Innsbruck',
  },
  {
    id: '202847',
    name: 'Mike Wilson',
    email: 'mike.wilson@email.com',
    phone: '+43-512-345678',
    address: 'Bahnhofstraße 8, 1010 Wien',
  },
  {
    id: '202848',
    name: 'Emily Davis',
    email: 'emily.davis@email.com',
    phone: '+43-512-456789',
    address: 'Landstraße 22, 4020 Linz',
  },
  {
    id: '202849',
    name: 'David Brown',
    email: 'david.brown@email.com',
    phone: '+43-512-567890',
    address: 'Getreidegasse 3, 5020 Salzburg',
  },
  {
    id: '202850',
    name: 'Markus Griesangerl',
    email: 'markus.griesangerl@email.com',
    phone: '+43-512-678901',
    address: 'Hauptstraße 25, 5020 Salzburg',
  },
  {
    id: '202851',
    name: 'Nina Haberl',
    email: 'nina.haberl@email.com',
    phone: '+43-512-789012',
    address: 'Mariahilfer Straße 12, 1060 Wien',
  },
  {
    id: '202852',
    name: 'Nina Schmidt',
    email: 'nina.schmidt@email.com',
    phone: '+43-512-890123',
    address: 'Landstraße 45, 4020 Linz',
  },
  {
    id: '202853',
    name: 'Nina Müller',
    email: 'nina.mueller@email.com',
    phone: '+43-512-901234',
    address: 'Getreidegasse 7, 5020 Salzburg',
  },
];

export const demoInvoices: Invoice[] = [
  {
    id: '1',
    invoice_number: 'RE202560',
    date: '2025-01-02',
    amount: 141.07,
    status: 'open',
    customer_id: '202845',
    customer_name: 'Isser Tanja Meister',
  },
  {
    id: '2',
    invoice_number: 'RE202561',
    date: '2025-01-15',
    amount: 118.35,
    status: 'open',
    customer_id: '202845',
    customer_name: 'Isser Tanja Meister',
  },
  {
    id: '3',
    invoice_number: 'RE202562',
    date: '2025-02-01',
    amount: 148.28,
    status: 'open',
    customer_id: '202845',
    customer_name: 'Isser Tanja Meister',
  },
  {
    id: '4',
    invoice_number: 'RE202563',
    date: '2025-02-15',
    amount: 160.53,
    status: 'open',
    customer_id: '202845',
    customer_name: 'Isser Tanja Meister',
  },
  {
    id: '5',
    invoice_number: 'RE202564',
    date: '2025-03-01',
    amount: 359.37,
    status: 'open',
    customer_id: '202845',
    customer_name: 'Isser Tanja Meister',
  },
  {
    id: '6',
    invoice_number: 'RE202565',
    date: '2025-03-15',
    amount: 141.30,
    status: 'open',
    customer_id: '202845',
    customer_name: 'Isser Tanja Meister',
  },
  {
    id: '7',
    invoice_number: 'RE202566',
    date: '2025-04-01',
    amount: 198.84,
    status: 'open',
    customer_id: '202845',
    customer_name: 'Isser Tanja Meister',
  },
  {
    id: '8',
    invoice_number: 'RE202567',
    date: '2025-04-15',
    amount: 160.53,
    status: 'open',
    customer_id: '202845',
    customer_name: 'Isser Tanja Meister',
  },
  {
    id: '9',
    invoice_number: 'RE202568',
    date: '2025-01-10',
    amount: 250.75,
    status: 'paid',
    customer_id: '202850',
    customer_name: 'Markus Griesangerl',
  },
  {
    id: '10',
    invoice_number: 'RE202569',
    date: '2025-02-15',
    amount: 180.25,
    status: 'open',
    customer_id: '202850',
    customer_name: 'Markus Griesangerl',
  },
  {
    id: '11',
    invoice_number: 'RE202570',
    date: '2025-03-20',
    amount: 320.50,
    status: 'paid',
    customer_id: '202850',
    customer_name: 'Markus Griesangerl',
  },
  {
    id: '12',
    invoice_number: 'RE202571',
    date: '2025-01-10',
    amount: 250.00,
    status: 'paid',
    customer_id: '202851',
    customer_name: 'Nina Haberl',
  },
  {
    id: '13',
    invoice_number: 'RE202572',
    date: '2025-02-15',
    amount: 180.75,
    status: 'open',
    customer_id: '202851',
    customer_name: 'Nina Haberl',
  },
  {
    id: '14',
    invoice_number: 'RE202573',
    date: '2025-01-20',
    amount: 95.50,
    status: 'paid',
    customer_id: '202852',
    customer_name: 'Nina Schmidt',
  },
  {
    id: '15',
    invoice_number: 'RE202574',
    date: '2025-03-05',
    amount: 320.25,
    status: 'open',
    customer_id: '202853',
    customer_name: 'Nina Müller',
  },
];

// Demo API service that simulates 1Tool API responses
export class DemoAPI {
  static async getCustomersWithInvoices() {
    const customers = await this.getCustomers();
    const results = await Promise.all(
      customers.map(async (c) => {
        const invoices = await this.getInvoices({ customer_id: c.id });
        const invoiceCount = invoices.length;
        const paidCount = invoices.filter((i) => i.status === 'paid').length;
        const unpaidCount = invoices.filter((i) => i.status === 'open').length;
        const totalAmount = invoices.reduce((s, i) => s + i.amount, 0);
        const lastInvoiceDate = invoices
          .slice()
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0]?.date;
        return { ...c, invoiceCount, paidCount, unpaidCount, totalAmount, lastInvoiceDate };
      })
    );
    return results.filter((c) => c.invoiceCount > 0);
  }
  static async getCustomers(): Promise<Customer[]> {
    console.log('🔧 DemoAPI.getCustomers() called');
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('🔧 DemoAPI.getCustomers() returning:', demoCustomers.length, 'customers');
    return demoCustomers;
  }

  static async searchCustomers(query: string): Promise<Customer[]> {
    console.log('🔧 DemoAPI.searchCustomers() called with query:', query);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const filteredCustomers = demoCustomers.filter(customer =>
      customer.name.toLowerCase().includes(query.toLowerCase()) ||
      customer.email?.toLowerCase().includes(query.toLowerCase()) ||
      customer.phone?.includes(query)
    );
    
    console.log('🔧 DemoAPI.searchCustomers() returning:', filteredCustomers.length, 'customers');
    return filteredCustomers;
  }

  static async getInvoices(filters: any = {}): Promise<Invoice[]> {
    console.log('🔧 DemoAPI.getInvoices() called with filters:', filters);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 400));
    
    let filteredInvoices = [...demoInvoices];
    
    // Apply filters
    if (filters.customer_id) {
      filteredInvoices = filteredInvoices.filter(invoice => 
        invoice.customer_id === filters.customer_id
      );
    }
    
    if (filters.status) {
      filteredInvoices = filteredInvoices.filter(invoice => 
        invoice.status === filters.status
      );
    }
    
    if (filters.date_from) {
      filteredInvoices = filteredInvoices.filter(invoice => 
        new Date(invoice.date) >= new Date(filters.date_from)
      );
    }
    
    if (filters.date_to) {
      filteredInvoices = filteredInvoices.filter(invoice => 
        new Date(invoice.date) <= new Date(filters.date_to)
      );
    }
    
    console.log('🔧 DemoAPI.getInvoices() returning:', filteredInvoices.length, 'invoices');
    return filteredInvoices;
  }

  static async getInvoicePDF(invoiceId: string): Promise<Blob> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Create a simple PDF blob for demo
    const pdfContent = `%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj

2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj

3 0 obj
<<
/Type /Page
/Parent 2 0 R
/MediaBox [0 0 612 792]
/Contents 4 0 R
/Resources <<
/Font <<
/F1 5 0 R
>>
>>
endobj

4 0 obj
<<
/Length 44
>>
stream
BT
/F1 12 Tf
100 700 Td
(Invoice ${invoiceId} - Demo PDF) Tj
ET
endstream
endobj

5 0 obj
<<
/Type /Font
/Subtype /Type1
/BaseFont /Helvetica
>>
endobj

xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000274 00000 n 
0000000368 00000 n 
trailer
<<
/Size 6
/Root 1 0 R
>>
startxref
465
%%EOF`;
    
    return new Blob([pdfContent], { type: 'application/pdf' });
  }

  static async getCustomerStats(customerId: string): Promise<{
    totalInvoices: number;
    totalAmount: number;
    paidAmount: number;
    unpaidAmount: number;
    lastInvoiceDate?: string;
  }> {
    const invoices = await this.getInvoices({ customer_id: customerId });
    const totalAmount = invoices.reduce((sum, inv) => sum + inv.amount, 0);
    const paidAmount = invoices.filter(inv => inv.status === 'paid').reduce((sum, inv) => sum + inv.amount, 0);
    const unpaidAmount = invoices.filter(inv => inv.status === 'open').reduce((sum, inv) => sum + inv.amount, 0);
    const lastInvoice = invoices.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];

    return {
      totalInvoices: invoices.length,
      totalAmount,
      paidAmount,
      unpaidAmount,
      lastInvoiceDate: lastInvoice?.date,
    };
  }

  static async getDashboardStats(): Promise<{
    totalCustomers: number;
    totalInvoices: number;
    totalAmount: number;
    paidInvoices: number;
    unpaidInvoices: number;
    monthlyRevenue: number;
    growthRate: number;
  }> {
    const customers = await this.getCustomers();
    const invoices = await this.getInvoices();
    const totalAmount = invoices.reduce((sum, inv) => sum + inv.amount, 0);
    const paidInvoices = invoices.filter(inv => inv.status === 'paid').length;
    const unpaidInvoices = invoices.filter(inv => inv.status === 'open').length;

    return {
      totalCustomers: customers.length,
      totalInvoices: invoices.length,
      totalAmount,
      paidInvoices,
      unpaidInvoices,
      monthlyRevenue: totalAmount * 0.8, // Simulate monthly revenue
      growthRate: 12.5, // Simulate growth rate
    };
  }

  static async exportData(format: 'csv' | 'excel' | 'pdf', filters: InvoiceFilters = {}): Promise<Blob> {
    const invoices = await this.getInvoices(filters);
    
    // Simulate export based on format
    let content = '';
    let mimeType = '';
    
    switch (format) {
      case 'csv':
        content = 'Invoice ID,Number,Date,Amount,Status\n' +
          invoices.map(inv => `${inv.id},${inv.invoice_number},${inv.date},${inv.amount},${inv.status}`).join('\n');
        mimeType = 'text/csv';
        break;
      case 'excel':
        // For demo, return CSV as Excel
        content = 'Invoice ID,Number,Date,Amount,Status\n' +
          invoices.map(inv => `${inv.id},${inv.invoice_number},${inv.date},${inv.amount},${inv.status}`).join('\n');
        mimeType = 'application/vnd.ms-excel';
        break;
      case 'pdf':
        // For demo, return a simple text file
        content = 'Invoice Report\n\n' +
          invoices.map(inv => `${inv.invoice_number} - ${inv.date} - €${inv.amount} - ${inv.status}`).join('\n');
        mimeType = 'application/pdf';
        break;
    }
    
    return new Blob([content], { type: mimeType });
  }
}

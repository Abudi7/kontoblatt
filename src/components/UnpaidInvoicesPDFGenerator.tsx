/**
 * Component to generate PDF reminders for customers with unpaid invoices
 * 
 * This component:
 * 1. Fetches all customers with unpaid invoices
 * 2. Shows a list of customers and their unpaid invoice counts
 * 3. Allows generating PDF reminders for each customer
 */

import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Chip,
  Alert,
} from '@mui/material';
import { motion } from 'framer-motion';
import OneToolAPI, { CustomerWithStats, Invoice } from '../services/api';

interface CustomerUnpaidData {
  customer: CustomerWithStats;
  unpaidInvoices: Invoice[];
  totalUnpaidAmount: number;
}

const UnpaidInvoicesPDFGenerator: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [customersData, setCustomersData] = useState<CustomerUnpaidData[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [generatingPDF, setGeneratingPDF] = useState<string | null>(null);

  // Fetch customers with unpaid invoices on component mount
  useEffect(() => {
    fetchCustomersWithUnpaidInvoices();
  }, []);

  const fetchCustomersWithUnpaidInvoices = async () => {
    setLoading(true);
    setError(null);

    try {
      console.log('📊 Fetching customers with unpaid invoices...');

      // Step 1: Get all customers with invoice statistics
      const allCustomers = await OneToolAPI.getAllCustomersWithInvoiceStats();
      console.log(`✅ Found ${allCustomers.length} total customers`);

      // Step 2: Filter to only customers with unpaid invoices
      const customersWithUnpaid = allCustomers.filter(
        (customer) => customer.unpaidCount > 0
      );
      console.log(`📋 ${customersWithUnpaid.length} customers have unpaid invoices`);

      // Step 3: For each customer, fetch their unpaid invoice details
      const customersWithDetails = await Promise.all(
        customersWithUnpaid.map(async (customer) => {
          const unpaidInvoices = await OneToolAPI.getInvoices({
            customer_id: customer.id,
            status: 'open',
          });

          const totalUnpaidAmount = unpaidInvoices.reduce(
            (sum, invoice) => sum + invoice.amount,
            0
          );

          return {
            customer,
            unpaidInvoices,
            totalUnpaidAmount,
          };
        })
      );

      setCustomersData(customersWithDetails);
      console.log('✅ Customer data loaded successfully');
    } catch (err) {
      console.error('❌ Error fetching data:', err);
      setError('Failed to load customer data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
    }).format(amount);
  };

  const calculateDaysOverdue = (invoiceDate: string): number => {
    const today = new Date();
    const invDate = new Date(invoiceDate);
    const diffTime = today.getTime() - invDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const generatePDFForCustomer = async (data: CustomerUnpaidData) => {
    setGeneratingPDF(data.customer.id);

    try {
      console.log('📄 Generating PDF for:', data.customer.name);

      // Here you would integrate with your PDF generation library
      // For now, we'll just log the data structure
      const pdfData = {
        customer: {
          name: data.customer.name,
          address: data.customer.address,
          email: data.customer.email,
          phone: data.customer.phone,
        },
        invoices: data.unpaidInvoices.map((invoice) => ({
          invoiceNumber: invoice.invoice_number,
          date: formatDate(invoice.date),
          amount: formatCurrency(invoice.amount),
          description: invoice.description || 'Service',
          daysOverdue: calculateDaysOverdue(invoice.date),
        })),
        summary: {
          totalAmount: formatCurrency(data.totalUnpaidAmount),
          invoiceCount: data.unpaidInvoices.length,
        },
      };

      console.log('📄 PDF Data:', pdfData);

      // TODO: Integrate with PDF generation library
      // Example: await generatePDF(pdfData);
      
      alert(`PDF generated for ${data.customer.name}\nCheck console for data structure.`);
    } catch (err) {
      console.error('❌ Error generating PDF:', err);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setGeneratingPDF(null);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
        <Typography ml={2}>Loading customers with unpaid invoices...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ m: 2 }}>
        {error}
        <Button onClick={fetchCustomersWithUnpaidInvoices} sx={{ ml: 2 }}>
          Retry
        </Button>
      </Alert>
    );
  }

  return (
    <Box p={3}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold">
          Unpaid Invoice Reminders
        </Typography>
        <Button variant="outlined" onClick={fetchCustomersWithUnpaidInvoices}>
          Refresh Data
        </Button>
      </Box>

      <Alert severity="info" sx={{ mb: 3 }}>
        Found <strong>{customersData.length}</strong> customers with unpaid invoices.
        Click "Generate PDF" to create payment reminders.
      </Alert>

      {customersData.length === 0 ? (
        <Alert severity="success">
          🎉 No customers with unpaid invoices!
        </Alert>
      ) : (
        <Box>
          {customersData.map((data, index) => (
            <motion.div
              key={data.customer.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card sx={{ mb: 3 }}>
                <CardContent>
                  {/* Customer Header */}
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                    <Box>
                      <Typography variant="h6" fontWeight="bold">
                        {data.customer.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {data.customer.email} | {data.customer.phone}
                      </Typography>
                      {data.customer.address && (
                        <Typography variant="body2" color="text.secondary">
                          {data.customer.address}
                        </Typography>
                      )}
                    </Box>
                    <Box textAlign="right">
                      <Chip
                        label={`${data.unpaidInvoices.length} Unpaid`}
                        color="error"
                        sx={{ mb: 1 }}
                      />
                      <Typography variant="h6" color="error">
                        {formatCurrency(data.totalUnpaidAmount)}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Invoice Table */}
                  <TableContainer component={Paper} variant="outlined" sx={{ mb: 2 }}>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell><strong>Rechnungsnummer</strong></TableCell>
                          <TableCell><strong>Datum</strong></TableCell>
                          <TableCell><strong>Betrag</strong></TableCell>
                          <TableCell><strong>Beschreibung</strong></TableCell>
                          <TableCell><strong>Überfällig</strong></TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {data.unpaidInvoices.map((invoice) => {
                          const daysOverdue = calculateDaysOverdue(invoice.date);
                          return (
                            <TableRow key={invoice.id}>
                              <TableCell>{invoice.invoice_number}</TableCell>
                              <TableCell>{formatDate(invoice.date)}</TableCell>
                              <TableCell>{formatCurrency(invoice.amount)}</TableCell>
                              <TableCell>{invoice.description || '-'}</TableCell>
                              <TableCell>
                                <Chip
                                  label={`${daysOverdue} Tage`}
                                  size="small"
                                  color={daysOverdue > 30 ? 'error' : 'warning'}
                                />
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </TableContainer>

                  {/* Action Button */}
                  <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    onClick={() => generatePDFForCustomer(data)}
                    disabled={generatingPDF === data.customer.id}
                  >
                    {generatingPDF === data.customer.id ? (
                      <>
                        <CircularProgress size={20} sx={{ mr: 1 }} />
                        Generating PDF...
                      </>
                    ) : (
                      <>📄 Generate PDF Reminder</>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default UnpaidInvoicesPDFGenerator;


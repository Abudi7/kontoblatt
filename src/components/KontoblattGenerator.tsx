import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Divider,
  Chip,
} from '@mui/material';
import { PictureAsPdf as PdfIcon } from '@mui/icons-material';
import jsPDF from 'jspdf';
import { format } from 'date-fns';
import { Customer, Invoice, InvoiceFilters, OneToolAPI } from '../services/api';

interface KontoblattGeneratorProps {
  customer: Customer;
  invoices: Invoice[];
  filters: InvoiceFilters;
}

const KontoblattGenerator: React.FC<KontoblattGeneratorProps> = ({
  customer,
  invoices,
  filters,
}) => {
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ✅ Generate Kontoblatt PDF
  const generateKontoblatt = async () => {
    setGenerating(true);
    setError(null);

    try {
      console.log('📊 Generating Kontoblatt PDF...');
      console.log('📊 Customer:', customer);
      
      // Always fetch all invoices from API for PDF generation
      let invoicesToUse: Invoice[] = [];
      
      if (customer.id) {
        try {
          console.log(`🔍 Fetching ALL invoices for PDF using customer contact_id: ${customer.id}`);
          invoicesToUse = await OneToolAPI.getCustomerInvoicesForPDF(customer);
          console.log(`✅ Fetched ${invoicesToUse.length} invoices for PDF generation`);
          
          // If no invoices found via API, use provided invoices as fallback
          if (invoicesToUse.length === 0 && invoices.length > 0) {
            console.log('⚠️ No invoices found via API, using provided invoices as fallback');
            invoicesToUse = invoices;
          }
        } catch (error) {
          console.error('❌ Error fetching invoices via API:', error);
          console.log('⚠️ Using provided invoices as fallback');
          invoicesToUse = invoices;
        }
      } else {
        console.warn('⚠️ Customer has no ID, using provided invoices');
        invoicesToUse = invoices;
      }
      
      console.log('📊 Invoices to use for PDF:', invoicesToUse.length);
      console.log('📊 Invoice details:', invoicesToUse.slice(0, 3).map(inv => ({
        id: inv.id,
        customer_number: inv.customer_number,
        total: inv.total,
        is_paid: inv.is_paid,
        create_timestamp: inv.create_timestamp
      })));

      const doc = new jsPDF('p', 'mm', 'a4');
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const marginLeft = 15;
      const marginRight = 15;
      let y = 15;

      const addText = (
        text: string,
        x: number,
        y: number,
        size = 9,
        style: 'normal' | 'bold' = 'normal',
        align: 'left' | 'right' | 'center' = 'left'
      ) => {
        doc.setFont('helvetica', style);
        doc.setFontSize(size);
        doc.text(text, x, y, { align });
      };

      const formatCurrency = (value: number) =>
        new Intl.NumberFormat('de-DE', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(value);

      const formatDate = (date: string | Date) => {
        const d = new Date(date);
        return d.toLocaleDateString('de-DE', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        });
      };

      const parseInvoiceDate = (invoice: any): Date => {
        const ts = invoice.create_timestamp || invoice.pay_date || invoice.date;
        if (!ts) return new Date();
        if (typeof ts === 'number') return new Date(ts * (ts < 2_000_000_000 ? 1000 : 1));
        if (typeof ts === 'string') {
          const normalized = ts.includes(' ') && !ts.includes('T') ? ts.replace(' ', 'T') : ts;
          const d = new Date(normalized);
          if (!isNaN(d.getTime())) return d;
        }
        return new Date();
      };

      const invoicesArray = Array.isArray(invoicesToUse) ? invoicesToUse : [];
      const sortedInvoices = invoicesArray
        .slice()
        .sort((a, b) => parseInvoiceDate(a).getTime() - parseInvoiceDate(b).getTime());

      const firstInvoiceDate =
        sortedInvoices.length > 0 ? parseInvoiceDate(sortedInvoices[0]) : new Date();
      const lastInvoiceDate =
        sortedInvoices.length > 0
          ? parseInvoiceDate(sortedInvoices[sortedInvoices.length - 1])
          : new Date();

      const totalAmount = invoicesArray.reduce(
        (sum, inv) => sum + (inv.total || inv.amount || 0),
        0
      );

      // ================= HEADER SECTION =================
      // Company information displayed at top-left of the document
      // This includes company name, registration number, and address
      addText('HEROSAN Healthcare GmbH (225018 2025/01)', marginLeft, y, 10, 'bold');
      y += 5;
      addText('Grazer Straße 9', marginLeft, y, 9);
      y += 5;
      addText('8434 Tillmitsch', marginLeft, y, 9);

      // Document title and date range (displayed at top-right)
      // Shows "Kontoblatt" title, current date, and invoice date range
      y = 15;
      addText('Kontoblatt', pageWidth - marginRight, y, 18, 'bold', 'right');
      y += 6;
      addText(
        `vom ${new Date().toLocaleDateString('de-DE', {
          day: '2-digit',
          month: 'long',
          year: 'numeric',
        })}`,
        pageWidth - marginRight,
        y,
        10,
        'normal',
        'right'
      );
      y += 5;
      addText(
        `Von: ${formatDate(firstInvoiceDate)}  Bis: ${formatDate(lastInvoiceDate)}`,
        pageWidth - marginRight,
        y,
        10,
        'normal',
        'right'
      );

      // Financial summary section (EB-Saldo = Opening Balance, Bruttoumsatz = Gross Revenue)
      y += 10;
      addText('EB-Saldo', pageWidth - 60, y, 9, 'normal', 'left');
      addText('Bruttoumsatz', pageWidth - 30, y, 9, 'normal', 'left');
      y += 5;
      addText('0,00', pageWidth - 60, y, 9, 'normal', 'left');
      addText(formatCurrency(totalAmount), pageWidth - 30, y, 9, 'normal', 'left');
      y += 15;

      // ================= CUSTOMER INFO BAR =================
      // Gray background bar with customer identification and address
      // This section displays the customer's ID, name, and address prominently
      doc.setFillColor(242, 242, 242);
      doc.rect(marginLeft, y, pageWidth - marginLeft - marginRight, 14, 'F');
      addText(`${customer.id || ''} ${customer.name || ''}`, marginLeft + 3, y + 5, 10, 'bold');
      addText(customer.address || '', marginLeft + 3, y + 10, 9);
      addText(' ', pageWidth / 2 + 25, y + 8, 10, 'bold', 'center');
      y += 22;

      // ================= TABLE HEADER =================
      // Define table structure with 5 columns:
      // 1. Rechnungs-ID (Invoice ID)
      // 2. Datum-RE (Invoice Date)
      // 3. Status (Payment Status)
      // 4. Betrag (Amount)
      // 5. Kundennummer (Customer Number)
      const tableWidth = pageWidth - marginLeft - marginRight;
      const colWidth = tableWidth / 5;
      const colStart = marginLeft;

      const cols = {
        id: colStart + colWidth * 0.5,
        date: colStart + colWidth * 1.5,
        status: colStart + colWidth * 2.5,
        amount: colStart + colWidth * 3.5,
        invoiceNumber: colStart + colWidth * 4.5,
      };

      addText('Rechnungs-ID', cols.id, y + 5, 9, 'bold', 'center');
      addText('Datum-RE', cols.date, y + 5, 9, 'bold', 'center');
      addText('Status', cols.status, y + 5, 9, 'bold', 'center');
      addText('Betrag', cols.amount, y + 5, 9, 'bold', 'center');
      addText('Kundennummer', cols.invoiceNumber, y + 5, 9, 'bold', 'center');
      y += 10;

      // ================= TABLE ROWS =================
      // Iterate through sorted invoices and display each row
      // Features:
      // - Skip cancelled invoices (is_cancelled = true)
      // - Automatic pagination when reaching bottom of page
      // - Alternating row colors for better readability
      // - Special handling for credit notes (IDs starting with "GS")
      // - Color-coded payment status (green = paid, red = unpaid)
      let tableTotalAmount = 0;

      sortedInvoices.forEach((inv, i) => {
        // Skip cancelled invoices - they should not appear in the statement
        if (inv.is_cancelled) return;

        // Add new page if we're near the bottom
        if (y > pageHeight - 40) {
          doc.addPage();
          y = 20;
        }

        const amount = inv.total || inv.amount || inv.total_netto || 0;
        const invDate = parseInvoiceDate(inv);
        const isPaid = inv.is_paid;
        const invoiceId = inv.id;
        const invoiceNumber = inv.invoice_number || inv.customer_number || inv.id;

        // Alternate row background color for better readability
        if (i % 2 === 0) {
          doc.setFillColor(248, 248, 248);
          doc.rect(marginLeft, y - 3, tableWidth, 6, 'F');
        }

        addText(invoiceId, cols.id, y, 8, 'normal', 'center');
        addText(formatDate(invDate), cols.date, y, 8, 'normal', 'center');

        // Status display logic with special case for credit notes (GS prefix)
        // Credit notes (Gutschriften) starting with "GS" show no status text
        // Regular invoices show "bezahlt" (paid) or "nicht bezahlt" (unpaid)
        const statusText =
          invoiceId && invoiceId.toString().startsWith('GS')
            ? '' // No status display for credit notes
            : isPaid
            ? 'bezahlt'
            : 'nicht bezahlt';

        const statusColor = isPaid ? [34, 197, 94] : [239, 68, 68];

        // Draw colored status badge
        doc.setFillColor(statusColor[0], statusColor[1], statusColor[2]);
        const buttonWidth = 30;
        const buttonHeight = 4;
        const buttonX = cols.status - buttonWidth / 2;
        const buttonY = y - 2;
        doc.roundedRect(buttonX, buttonY, buttonWidth, buttonHeight, 1, 1, 'F');

        // Display status text only if present (not for credit notes)
        if (statusText) {
          doc.setTextColor(255, 255, 255);
          doc.setFontSize(7);
          const textWidth = doc.getTextWidth(statusText);
          const textX = cols.status - textWidth / 2;
          doc.text(statusText, textX, y + 1);
        }

        // Reset text color to black for remaining content
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(8);

        addText(formatCurrency(amount), cols.amount, y, 8, 'normal', 'center');
        addText(invoiceNumber, cols.invoiceNumber, y, 8, 'bold', 'center');

        tableTotalAmount += amount;
        y += 6;
      });


      // ================= TOTALS SECTION =================
      // Display summary row with:
      // - Total amount (SUMME) of all invoices
      // - Total count of invoices
      // Separated from table data by a bold horizontal line
      y += 5;
      
      // Draw separator line above totals
      doc.setLineWidth(0.8);
      doc.line(marginLeft, y - 2, pageWidth - marginRight, y - 2);

      // Add spacing below the line for better visual separation
      y += 4;

      // Display totals row
      addText('SUMME', cols.id, y, 9, 'bold', 'center');
      addText('', cols.date, y, 9, 'bold', 'center');
      addText('', cols.status, y, 9, 'bold', 'center');
      addText(formatCurrency(tableTotalAmount), cols.amount, y, 9, 'bold', 'center');
      addText(`${invoicesArray.length} Rechnungen`, cols.invoiceNumber, y, 9, 'bold', 'center');

      y += 10;


      // ================= FOOTER SECTION =================
      // Document footer with company contact information
      // Positioned at the bottom of each page with:
      // - Left side: Company name and physical address
      // - Right side: Website information
      y = pageHeight - 20;
      doc.setLineWidth(0.5);
      doc.line(marginLeft, y, pageWidth - marginRight, y);
      y += 5;

      addText('HEROSAN Healthcare GmbH', marginLeft, y, 9, 'bold');
      addText('Grazer Straße 9, 8434 Tillmitsch', marginLeft, y + 4, 8);
      addText('herosan.eu', pageWidth - marginRight, y, 9, 'bold', 'right');
      addText('www.herosan.eu', pageWidth - marginRight, y + 4, 8, 'normal', 'right');

      const fileName = `kontoblatt-${customer.name?.replace(/\s+/g, '-') || 'kunde'}-${format(
        new Date(),
        'yyyy-MM-dd'
      )}.pdf`;
      doc.save(fileName);

      setGenerating(false);
    } catch (err) {
      console.error(err);
      setError('Fehler beim Generieren des Kontoblattes.');
      setGenerating(false);
    }
  };

  const safeInvoices = Array.isArray(invoices) ? invoices : [];
  const totalAmount = safeInvoices.reduce((sum, invoice) => sum + (invoice.amount || 0), 0);
  const paidAmount = safeInvoices
    .filter((invoice) => invoice.status === 'paid')
    .reduce((sum, invoice) => sum + (invoice.amount || 0), 0);
  const unpaidAmount = safeInvoices
    .filter((invoice) => invoice.status === 'open')
    .reduce((sum, invoice) => sum + (invoice.amount || 0), 0);

  const formatCurrencyView = (amount: number) => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
    }).format(amount);
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        📊 Kontoblatt Summary Report
      </Typography>

      <Card variant="outlined" sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" gutterBottom>
            Bericht-Zusammenfassung
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
            <Chip label={`Rechnungen gesamt: ${invoices.length}`} color="primary" variant="outlined" />
            <Chip
              label={`Gesamtbetrag: ${formatCurrencyView(totalAmount)}`}
              color="primary"
              variant="outlined"
            />
            <Chip
              label={`Bezahlt: ${formatCurrencyView(paidAmount)}`}
              color="success"
              variant="outlined"
            />
            <Chip
              label={`Nicht bezahlt: ${formatCurrencyView(unpaidAmount)}`}
              color="error"
              variant="outlined"
            />
          </Box>
          <Divider sx={{ my: 2 }} />
          <Typography variant="body2" color="text.secondary">
            Erstellen Sie einen professionellen PDF-Bericht mit ALLEN Kundenrechnungen und Zusammenfassung im
            offiziellen Layout. Die PDF enthält alle Rechnungen aus der Datenbank, nicht nur die auf der aktuellen Seite sichtbaren.
          </Typography>
        </CardContent>
      </Card>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Button
        variant="contained"
        size="large"
        startIcon={generating ? <CircularProgress size={20} /> : <PdfIcon />}
        onClick={generateKontoblatt}
        disabled={generating || safeInvoices.length === 0}
        sx={{
          minWidth: 280,
          height: 56,
          fontSize: '1.1rem',
          fontWeight: 600,
          borderRadius: 3,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          boxShadow: '0 8px 32px rgba(102, 126, 234, 0.3)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
            boxShadow: '0 12px 40px rgba(102, 126, 234, 0.4)',
            transform: 'translateY(-2px)',
          },
          '&:disabled': {
            background: 'linear-gradient(135deg, #b0b0b0 0%, #909090 100%)',
            boxShadow: 'none',
            transform: 'none',
          },
        }}
      >
        {generating ? 'PDF wird erstellt...' : '📄 Kontoblatt PDF exportieren'}
      </Button>

      {safeInvoices.length === 0 && (
        <Alert severity="info" sx={{ mt: 2 }}>
          Keine Rechnungen verfügbar zum Erstellen des Berichts. Bitte laden Sie zuerst einige Rechnungen.
        </Alert>
      )}
    </Box>
  );
};

export default KontoblattGenerator;

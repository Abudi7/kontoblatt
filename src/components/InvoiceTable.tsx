import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Avatar,
  TextField,
  InputAdornment,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Stack,
  LinearProgress,
  Alert,
  Pagination,
} from '@mui/material';
import {
  Refresh as RefreshIcon,
  Download as DownloadIcon,
  Search as SearchIcon,
  Clear as ClearIcon,
  Receipt as ReceiptIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Schedule as ScheduleIcon,
  Money as MoneyIcon,
  Info as InfoIcon,
  FilterList as FilterIcon,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { OneToolAPI, Customer, Invoice, InvoiceFilters } from '../services/api';

interface InvoiceTableProps {
  customer: Customer;
  onInvoicesUpdate: (invoices: Invoice[]) => void;
  filters: InvoiceFilters;
  onFiltersChange: (filters: InvoiceFilters) => void;
}

const InvoiceTable: React.FC<InvoiceTableProps> = ({
  customer,
  filters,
  onFiltersChange,
  onInvoicesUpdate,
}) => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'amount' | 'status'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10); // ✅ default: 10 per page

  // Load invoices
  useEffect(() => {
    loadInvoices();
  }, [filters, customer.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const loadInvoices = async () => {
    setLoading(true);
    setError(null);
    try {
      const invoiceData = await OneToolAPI.getContactInvoicesWithItems(
        customer.id,
        customer.customerNumber,
        customer.customerEmail || customer.email
      );
      setInvoices(invoiceData);
      onInvoicesUpdate(invoiceData);
    } catch (err) {
      console.error(err);
      setError('Failed to load invoices. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleSort = (field: 'date' | 'amount' | 'status') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const handleStatusChange = (status: string) => {
    const newFilters = { ...filters };
    if (status === 'all') delete newFilters.status;
    else newFilters.status = status as 'paid' | 'open' | 'cancelled';
    onFiltersChange(newFilters);
  };

  const handlePageChange = (event: React.ChangeEvent<unknown>, page: number) => {
    setCurrentPage(page);
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(amount);

  const filteredInvoices = invoices
    .filter((invoice) =>
      searchTerm === ''
        ? true
        : invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          invoice.invoice_number?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'date':
          comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
          break;
        case 'amount':
          comparison = (a.amount || 0) - (b.amount || 0);
          break;
        case 'status':
          comparison = a.status.localeCompare(b.status);
          break;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

  // ✅ Pagination logic
  const totalPages = Math.ceil(filteredInvoices.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedInvoices = filteredInvoices.slice(startIndex, endIndex);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filters, itemsPerPage]);

  // Quick summary stats
  const totalAmount = invoices.reduce((sum, inv) => sum + (inv.amount || inv.total || 0), 0);
  const paidInvoices = invoices.filter((inv) => inv.is_paid).length;
  const unpaidInvoices = invoices.filter((inv) => !inv.is_paid).length;
  const paidAmount = invoices
    .filter((inv) => inv.is_paid)
    .reduce((sum, inv) => sum + (inv.amount || 0), 0);
  const unpaidAmount = invoices
    .filter((inv) => !inv.is_paid)
    .reduce((sum, inv) => sum + (inv.amount || 0), 0);

  return (
    <Box
      sx={{
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        minHeight: '100vh',
        p: 3,
      }}
    >
      {/* Header Section */}
      <Card
        sx={{
          mb: 4,
          background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
          color: 'white',
          borderRadius: 2,
          boxShadow: '0 4px 20px rgba(37, 99, 235, 0.2)',
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 2,
            }}
          >
            <Box>
               <Typography variant="h4" sx={{ fontWeight: 700 }}>
                 Rechnungs-Dashboard
               </Typography>
              <Typography variant="h6">{customer.name}</Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Kunden-ID: {customer.id} • {customer.customerEmail || customer.email}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
               <Button
                 variant="outlined"
                 startIcon={<RefreshIcon />}
                 onClick={loadInvoices}
                 disabled={loading}
                 sx={{
                   color: 'white',
                   borderColor: 'white',
                   '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' },
                 }}
               >
                 Aktualisieren
               </Button>
               <Button
                 variant="contained"
                 startIcon={<DownloadIcon />}
                 disabled={invoices.length === 0}
                 sx={{
                   backgroundColor: 'rgba(255,255,255,0.2)',
                   '&:hover': { backgroundColor: 'rgba(255,255,255,0.3)' },
                 }}
               >
                 PDF exportieren
               </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: '#3b82f6', color: 'white' }}>
             <CardContent>
               <Typography variant="h4">{invoices.length}</Typography>
               <Typography>Rechnungen gesamt</Typography>
             </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: '#10b981', color: 'white' }}>
            <CardContent>
              <Typography variant="h4">{paidInvoices}</Typography>
              <Typography>Bezahlt</Typography>
              <Typography>{formatCurrency(paidAmount)}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: '#ef4444', color: 'white' }}>
            <CardContent>
              <Typography variant="h4">{unpaidInvoices}</Typography>
              <Typography>Nicht bezahlt</Typography>
              <Typography>{formatCurrency(unpaidAmount)}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: '#8b5cf6', color: 'white' }}>
            <CardContent>
              <Typography variant="h4">{formatCurrency(totalAmount)}</Typography>
              <Typography>Gesamtbetrag</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search + Filters */}
      <Card sx={{ mb: 4, borderRadius: 3, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
        <Box
          sx={{
            p: 2,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <InfoIcon />
             <Typography variant="body1" sx={{ fontWeight: 600 }}>
               Kundenrechnungen mit vollständiger Paginierung anzeigen
             </Typography>
          </Box>
        </Box>

        <CardContent sx={{ p: 3 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
               <TextField
                 fullWidth
                 label="Rechnungen suchen"
                 variant="outlined"
                 value={searchTerm}
                 onChange={handleSearch}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                  endAdornment: searchTerm && (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setSearchTerm('')}>
                        <ClearIcon />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
               <FormControl fullWidth>
                 <InputLabel>Status</InputLabel>
                 <Select
                   value={filters.status || 'all'}
                   label="Status"
                   onChange={(e) => handleStatusChange(e.target.value)}
                 >
                   <MenuItem value="all">Alle</MenuItem>
                   <MenuItem value="paid">Bezahlt</MenuItem>
                   <MenuItem value="unpaid">Nicht bezahlt</MenuItem>
                 </Select>
               </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Zeilen pro Seite</InputLabel>
                <Select
                  value={itemsPerPage}
                  label="Zeilen pro Seite"
                  onChange={(e) => setItemsPerPage(Number(e.target.value))}
                >
                  <MenuItem value={10}>10</MenuItem>
                  <MenuItem value={25}>25</MenuItem>
                  <MenuItem value={50}>50</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {error && <Alert severity="error">{error}</Alert>}
      {loading && <LinearProgress sx={{ mb: 2 }} />}

      {/* Invoice Cards */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
          gap: 3,
        }}
      >
        <AnimatePresence>
          {paginatedInvoices.map((invoice, index) => (
            <motion.div
              key={invoice.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.05 * index }}
            >
              <Card
                sx={{
                  borderLeft: invoice.is_paid
                    ? '4px solid #10b981'
                    : '4px solid #ef4444',
                  borderRadius: 3,
                  transition: '0.3s',
                  '&:hover': { transform: 'translateY(-4px)' },
                }}
              >
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {invoice.id}
                  </Typography>
                  <Chip
                    label={invoice.is_paid ? 'bezahlt' : 'nicht bezahlt'}
                    color={invoice.is_paid ? 'success' : 'error'}
                    sx={{ mb: 1 }}
                  />
                  <Typography variant="body2" color="text.secondary">
                    {invoice.create_timestamp
                      ? format(new Date(invoice.create_timestamp), 'dd.MM.yyyy')
                      : 'N/A'}
                  </Typography>
                  <Typography variant="h6" sx={{ mt: 1 }}>
                    {formatCurrency(invoice.amount || invoice.total || 0)}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </Box>

      {/* Pagination */}
      {filteredInvoices.length > itemsPerPage && (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            mt: 4,
            mb: 2,
            p: 2,
            backgroundColor: 'background.paper',
            borderRadius: 2,
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          }}
        >
          <Stack direction="row" spacing={2} alignItems="center">
             <Typography variant="body2" color="text.secondary">
               Zeige {startIndex + 1}–
               {Math.min(endIndex, filteredInvoices.length)} von {filteredInvoices.length} Rechnungen
             </Typography>
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={handlePageChange}
              color="primary"
              size="large"
              showFirstButton
              showLastButton
            />
          </Stack>
        </Box>
      )}
    </Box>
  );
};

export default InvoiceTable;

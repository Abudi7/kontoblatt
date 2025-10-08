import React, { useState, useEffect } from 'react';
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Typography,
  Box,
  Paper,
  Alert,
  AppBar,
  Toolbar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
  Card,
  CardContent,
  Grid,
  Chip,
  LinearProgress,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Search as SearchIcon,
  Receipt as ReceiptIcon,
  Assessment as AssessmentIcon,
  Download as DownloadIcon,
  Refresh as RefreshIcon,
  Settings as SettingsIcon,
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  TrendingUp as TrendingUpIcon,
  AttachMoney as MoneyIcon,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import InvoiceTable from './components/InvoiceTable';
import KontoblattGenerator from './components/KontoblattGenerator';
import ContactsTable from './components/ContactsTable';
import { Customer, Invoice, InvoiceFilters, OneToolAPI } from './services/api';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1e40af', // Professional Blue
      dark: '#1e3a8a',
      light: '#3b82f6',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#059669', // Professional Green
      dark: '#047857',
      light: '#10b981',
      contrastText: '#ffffff',
    },
    success: {
      main: '#059669', // Professional Green for paid
      dark: '#047857',
      light: '#10b981',
      contrastText: '#ffffff',
    },
    warning: {
      main: '#dc2626', // Professional Red for unpaid
      dark: '#b91c1c',
      light: '#ef4444',
      contrastText: '#ffffff',
    },
    error: {
      main: '#dc2626', // Professional Red
      dark: '#b91c1c',
      light: '#ef4444',
      contrastText: '#ffffff',
    },
    background: {
      default: '#f8fafc', // Light Gray
      paper: '#ffffff',
    },
    text: {
      primary: '#1e293b',
      secondary: '#64748b',
    },
    grey: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 800,
      fontSize: '3rem',
      lineHeight: 1.2,
      letterSpacing: '-0.025em',
    },
    h2: {
      fontWeight: 700,
      fontSize: '2.25rem',
      lineHeight: 1.3,
      letterSpacing: '-0.025em',
    },
    h3: {
      fontWeight: 700,
      fontSize: '1.875rem',
      lineHeight: 1.3,
      letterSpacing: '-0.025em',
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.4,
      letterSpacing: '-0.025em',
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.25rem',
      lineHeight: 1.4,
      letterSpacing: '-0.025em',
    },
    h6: {
      fontWeight: 600,
      fontSize: '1.125rem',
      lineHeight: 1.4,
      letterSpacing: '-0.025em',
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
    },
    button: {
      fontWeight: 600,
      textTransform: 'none',
      letterSpacing: '0.025em',
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 600,
          padding: '10px 24px',
          fontSize: '0.875rem',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            transform: 'translateY(-1px)',
          },
          transition: 'all 0.2s ease-in-out',
        },
        contained: {
          background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)',
          },
        },
        outlined: {
          borderWidth: '2px',
          '&:hover': {
            borderWidth: '2px',
            backgroundColor: 'rgba(37, 99, 235, 0.04)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
          border: '1px solid #e2e8f0',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          backgroundImage: 'none',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          fontWeight: 500,
          fontSize: '0.75rem',
          height: 28,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)',
          borderRight: '1px solid #e2e8f0',
        },
      },
    },
    MuiListItem: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          margin: '4px 8px',
          '&:hover': {
            backgroundColor: 'rgba(37, 99, 235, 0.08)',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(37, 99, 235, 0.12)',
            '&:hover': {
              backgroundColor: 'rgba(37, 99, 235, 0.16)',
            },
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#3b82f6',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#2563eb',
              borderWidth: '2px',
            },
          },
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-head': {
            backgroundColor: '#f8fafc',
            fontWeight: 600,
            fontSize: '0.875rem',
            color: '#374151',
            borderBottom: '2px solid #e5e7eb',
          },
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:hover': {
            backgroundColor: 'rgba(37, 99, 235, 0.04)',
          },
          '&:nth-of-type(even)': {
            backgroundColor: '#fafbfc',
          },
        },
      },
    },
  },
});

function App() {
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [filters, setFilters] = useState<InvoiceFilters>({});
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalInvoices: 0,
    totalAmount: 0,
    paidInvoices: 0,
    unpaidInvoices: 0,
  });

  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleCustomerSelect = (customer: Customer | null) => {
    console.log('👤 Customer selected in App:', customer);
    console.log('🔍 App: Customer ID:', customer?.id, 'Type:', typeof customer?.id);
    console.log('🔍 App: Customer name:', customer?.name);
    console.log('🔍 App: Customer email:', customer?.email);
    
    setSelectedCustomer(customer);
    setInvoices([]); // Clear invoices when customer changes
    setFilters({}); // Reset filters
    
    // Step 3: Automatically fetch invoices for the selected customer
    if (customer) {
      console.log('📄 App: Will fetch invoices for customer:', customer.name, 'ID:', customer.id);
      console.log('📄 App: InvoiceTable will automatically load invoices when customer changes');
      console.log('🔍 App: Customer ID being passed to InvoiceTable:', customer.id);
    } else {
      console.log('📄 App: No customer selected, clearing invoices');
    }
  };

  const handleFiltersChange = (newFilters: InvoiceFilters) => {
    setFilters(newFilters);
  };

  const handleInvoicesUpdate = (newInvoices: Invoice[]) => {
    setInvoices(newInvoices);
  };

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  // Disabled dashboard stats loading to prevent fetching all contacts
  // Only load stats when needed, not on app startup
  useEffect(() => {
    // Set static stats to avoid fetching all contacts
    setStats({
      totalCustomers: 0, // Will be updated when contacts are searched
      totalInvoices: 0, // Will be updated when invoices are loaded
      totalAmount: 0,
      paidInvoices: 0,
      unpaidInvoices: 0,
    });
    setLoading(false);
  }, []);

  // Check if we're in demo mode
  const isDemoMode = false; // Always use real 1Tool API with provided token
  
  // Debug: Log the current mode
  console.log('🔍 App Debug Info:');
  console.log('- Using real 1Tool API with provided token');
  console.log('- API Base URL: https://my.1tool.com/suite/api');
  console.log('- Demo mode:', isDemoMode);

  const drawerWidth = 280;

  const drawer = (
    <Box sx={{ overflow: 'auto', height: '100%' }}>
      <Box sx={{ 
        p: 3, 
        background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)', 
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
            Kontoblatt Pro
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 500 }}>
            Business Invoice Management
          </Typography>
        </Box>
        <Box sx={{
          position: 'absolute',
          top: -20,
          right: -20,
          width: 100,
          height: 100,
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '50%',
          zIndex: 0
        }} />
      </Box>
      <List sx={{ px: 2, py: 2 }}>
        <ListItem 
          button 
          sx={{ 
            borderRadius: 2, 
            mb: 1,
            '&:hover': { 
              backgroundColor: 'rgba(37, 99, 235, 0.08)' 
            }
          }}
        >
          <ListItemIcon sx={{ color: 'primary.main' }}><DashboardIcon /></ListItemIcon>
          <ListItemText 
            primary="Dashboard" 
            primaryTypographyProps={{ fontWeight: 500 }}
          />
        </ListItem>
        <ListItem 
          button 
          sx={{ 
            borderRadius: 2, 
            mb: 1,
            '&:hover': { 
              backgroundColor: 'rgba(37, 99, 235, 0.08)' 
            }
          }}
        >
          <ListItemIcon sx={{ color: 'primary.main' }}><PeopleIcon /></ListItemIcon>
          <ListItemText 
            primary="Customers" 
            primaryTypographyProps={{ fontWeight: 500 }}
          />
        </ListItem>
        <ListItem 
          button 
          sx={{ 
            borderRadius: 2, 
            mb: 1,
            '&:hover': { 
              backgroundColor: 'rgba(37, 99, 235, 0.08)' 
            }
          }}
        >
          <ListItemIcon sx={{ color: 'primary.main' }}><ReceiptIcon /></ListItemIcon>
          <ListItemText 
            primary="Invoices" 
            primaryTypographyProps={{ fontWeight: 500 }}
          />
        </ListItem>
        <ListItem 
          button 
          sx={{ 
            borderRadius: 2, 
            mb: 1,
            '&:hover': { 
              backgroundColor: 'rgba(37, 99, 235, 0.08)' 
            }
          }}
        >
          <ListItemIcon sx={{ color: 'primary.main' }}><AssessmentIcon /></ListItemIcon>
          <ListItemText 
            primary="Analytics" 
            primaryTypographyProps={{ fontWeight: 500 }}
          />
        </ListItem>
        <ListItem 
          button 
          sx={{ 
            borderRadius: 2, 
            mb: 1,
            '&:hover': { 
              backgroundColor: 'rgba(37, 99, 235, 0.08)' 
            }
          }}
        >
          <ListItemIcon sx={{ color: 'primary.main' }}><SettingsIcon /></ListItemIcon>
          <ListItemText 
            primary="Settings" 
            primaryTypographyProps={{ fontWeight: 500 }}
          />
        </ListItem>
      </List>
    </Box>
  );

  const speedDialActions = [
    { icon: <SearchIcon />, name: 'Search Customer' },
    { icon: <ReceiptIcon />, name: 'New Invoice' },
    { icon: <DownloadIcon />, name: 'Export Data' },
    { icon: <RefreshIcon />, name: 'Refresh' },
  ];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex' }}>
        {/* App Bar */}
        <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
          <Toolbar>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={toggleDrawer}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1, fontWeight: 700 }}>
              Kontoblatt Pro - Business Invoice Management
            </Typography>
            <Chip 
              label={isDemoMode ? "Demo Mode" : "Live Mode"} 
              color={isDemoMode ? "warning" : "success"}
              size="small"
            />
          </Toolbar>
        </AppBar>

        {/* Navigation Drawer */}
        <Drawer
          variant={isMobile ? "temporary" : "persistent"}
          open={drawerOpen}
          onClose={toggleDrawer}
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              boxSizing: 'border-box',
            },
          }}
        >
          {drawer}
        </Drawer>

        {/* Main Content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            width: { sm: `calc(100% - ${drawerWidth}px)` },
            mt: 8,
          }}
        >
          {loading && <LinearProgress sx={{ mb: 2 }} />}

          {/* Modern Business Dashboard Stats */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card sx={{ 
                  background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="h3" sx={{ fontWeight: 800, color: '#1e293b', mb: 0.5 }}>
                          {stats.totalCustomers > 0 ? stats.totalCustomers.toLocaleString() : 'Search'}
                        </Typography>
                        <Typography variant="h6" sx={{ color: '#64748b', fontWeight: 600, mb: 1 }}>
                          Kunden-Suche
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#94a3b8' }}>
                          Kontakte per E-Mail finden
                        </Typography>
                      </Box>
                      <Box sx={{
                        width: 60,
                        height: 60,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                      }}>
                        <PeopleIcon sx={{ color: 'white', fontSize: 28 }} />
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card sx={{ 
                  background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="h3" sx={{ fontWeight: 800, color: '#1e293b', mb: 0.5 }}>
                          {stats.totalInvoices > 0 ? stats.totalInvoices.toLocaleString() : 'Select'}
                        </Typography>
                        <Typography variant="h6" sx={{ color: '#64748b', fontWeight: 600, mb: 1 }}>
                          Invoice Display
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#94a3b8' }}>
                          Select contact to view
                        </Typography>
                      </Box>
                      <Box sx={{
                        width: 60,
                        height: 60,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
                      }}>
                        <ReceiptIcon sx={{ color: 'white', fontSize: 28 }} />
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card sx={{ 
                  background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="h3" sx={{ fontWeight: 800, color: '#1e293b', mb: 0.5 }}>
                          {stats.totalAmount > 0 ? `€${stats.totalAmount.toLocaleString()}` : '€0'}
                        </Typography>
                        <Typography variant="h6" sx={{ color: '#64748b', fontWeight: 600, mb: 1 }}>
                          Total Amount
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#94a3b8' }}>
                          Invoice value
                        </Typography>
                      </Box>
                      <Box sx={{
                        width: 60,
                        height: 60,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
                        boxShadow: '0 4px 12px rgba(30, 64, 175, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: 'none'
                      }}>
                        <MoneyIcon sx={{ color: 'white', fontSize: 28 }} />
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card sx={{ 
                  background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="h3" sx={{ fontWeight: 800, color: '#1e293b', mb: 0.5 }}>
                          {stats.totalInvoices > 0 ? Math.round((stats.paidInvoices / stats.totalInvoices) * 100) : 0}%
                        </Typography>
                        <Typography variant="h6" sx={{ color: '#64748b', fontWeight: 600, mb: 1 }}>
                          Payment Rate
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#94a3b8' }}>
                          {stats.totalInvoices > 0 ? `${stats.paidInvoices.toLocaleString()} / ${stats.totalInvoices.toLocaleString()}` : 'Select contact to view'}
                        </Typography>
                      </Box>
                      <Box sx={{
                        width: 60,
                        height: 60,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
                        boxShadow: '0 4px 12px rgba(30, 64, 175, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: 'none'
                      }}>
                        <TrendingUpIcon sx={{ color: 'white', fontSize: 28 }} />
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          </Grid>

          {/* Modern Status Alert */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {isDemoMode ? (
              <Alert 
                severity="info" 
                sx={{ 
                  mb: 3, 
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
                  border: '1px solid #3b82f6',
                  boxShadow: '0 4px 12px rgba(59, 130, 246, 0.2)',
                  color: '#1e40af',
                  '& .MuiAlert-icon': {
                    fontSize: '1.5rem',
                    color: '#3b82f6'
                  },
                  '& .MuiAlert-message': {
                    fontWeight: 500
                  }
                }}
              >
                <strong>Demo Mode:</strong> This application is running with demo data. 
                To connect to the real 1Tool API, please set your API key in the .env file.
              </Alert>
            ) : (
              <Alert 
                severity="success" 
                sx={{ 
                  mb: 3, 
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
                  border: '1px solid #3b82f6',
                  boxShadow: '0 4px 12px rgba(59, 130, 246, 0.2)',
                  color: '#1e40af',
                  '& .MuiAlert-icon': {
                    fontSize: '1.5rem',
                    color: '#3b82f6'
                  },
                  '& .MuiAlert-message': {
                    fontWeight: 500
                  }
                }}
              >
                <strong>Live Mode:</strong> Connected to 1Tool API with provided token. 
                You are now working with real customer and invoice data from 1Tool.
              </Alert>
            )}
          </motion.div>

          {/* Main Content Area */}
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              {/* Modern Contacts Table */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <Card sx={{ 
                  mb: 4,
                  background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                }}>
                  <Box sx={{ p: 4 }}>
                    <Typography variant="h4" sx={{ 
                      fontWeight: 700, 
                      color: '#1e293b', 
                      mb: 3,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2
                    }}>
                      <Box sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                      }}>
                        <PeopleIcon sx={{ color: 'white', fontSize: 20 }} />
                      </Box>
                      Customer Management
                    </Typography>
                    <ContactsTable
                      onContactSelect={handleCustomerSelect}
                    />
                  </Box>
                </Card>
              </motion.div>

              {selectedCustomer && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <Card sx={{ 
                    mb: 4,
                    background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                  }}>
                    <Box sx={{ p: 4 }}>
                      <Typography variant="h4" sx={{ 
                        fontWeight: 700, 
                        color: '#1e293b', 
                        mb: 3,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2
                      }}>
                        <Box sx={{
                          width: 40,
                          height: 40,
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
                        }}>
                          <ReceiptIcon sx={{ color: 'white', fontSize: 20 }} />
                        </Box>
                        Invoice Management
                      </Typography>
                      <InvoiceTable
                        customer={selectedCustomer}
                        onInvoicesUpdate={handleInvoicesUpdate}
                        filters={filters}
                        onFiltersChange={handleFiltersChange}
                      />
                    </Box>
                  </Card>
                </motion.div>
              )}

              {selectedCustomer && invoices.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <Card sx={{ 
                    mb: 4,
                    background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                  }}>
                    <Box sx={{ p: 4 }}>
                      <Typography variant="h4" sx={{ 
                        fontWeight: 700, 
                        color: '#1e293b', 
                        mb: 3,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2
                      }}>
                        <Box sx={{
                          width: 40,
                          height: 40,
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
                        boxShadow: '0 4px 12px rgba(30, 64, 175, 0.3)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: 'none'
                        }}>
                          <AssessmentIcon sx={{ color: 'white', fontSize: 20 }} />
                        </Box>
                        Bericht-Generator
                      </Typography>
                      <KontoblattGenerator
                        customer={selectedCustomer}
                        invoices={invoices}
                        filters={filters}
                      />
                    </Box>
                  </Card>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </Box>

        {/* Speed Dial for Mobile */}
        {isMobile && (
          <SpeedDial
            ariaLabel="SpeedDial"
            sx={{ position: 'fixed', bottom: 16, right: 16 }}
            icon={<SpeedDialIcon />}
          >
            {speedDialActions.map((action) => (
              <SpeedDialAction
                key={action.name}
                icon={action.icon}
                tooltipTitle={action.name}
              />
            ))}
          </SpeedDial>
        )}
      </Box>
    </ThemeProvider>
  );
}

export default App;
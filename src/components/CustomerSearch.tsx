import React, { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Autocomplete,
  Typography,
  Chip,
  CircularProgress,
  Alert,
  Card,
  CardContent,
  Grid,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Paper,
  Button,
  InputAdornment,
} from '@mui/material';
import {
  Search as SearchIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Star as StarIcon,
  History as HistoryIcon,
  Clear as ClearIcon,
  People as PeopleIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { OneToolAPI, Customer } from '../services/api';

interface CustomerSearchProps {
  onCustomerSelect: (customer: Customer | null) => void;
  selectedCustomer: Customer | null;
  onCustomerInvoices?: (customer: Customer) => void;
}

const CustomerSearch: React.FC<CustomerSearchProps> = ({
  onCustomerSelect,
  selectedCustomer,
  onCustomerInvoices,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [recentCustomers, setRecentCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showRecent, setShowRecent] = useState(false);
  const [loadingAllCustomers, setLoadingAllCustomers] = useState(false);
  const [cachedContactsInfo, setCachedContactsInfo] = useState<{ count: number; age: string } | null>(null);

  // Debounced search effect
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchQuery.length > 2) {
        searchCustomers();
        setShowRecent(false);
      } else if (searchQuery.length === 0) {
        setCustomers([]);
        setShowRecent(true);
      }
    }, 500); // Debounce for 500ms

    return () => clearTimeout(timeoutId);
  }, [searchQuery]); // eslint-disable-line react-hooks/exhaustive-deps

  // Load recent customers and cache info on mount
  useEffect(() => {
    const loadRecentCustomers = async () => {
      try {
        console.log('📞 Loading recent customers from 1Tool API...');
        const basic = await OneToolAPI.getCustomers();
        setRecentCustomers(basic.slice(0, 5));
        console.log(`✅ Loaded ${basic.length} recent customers`);
      } catch (err) {
        console.error('Error loading recent customers:', err);
      }
    };
    
    // Load cache info
    const cacheInfo = OneToolAPI.getCachedContactsInfo();
    setCachedContactsInfo(cacheInfo);
    
    loadRecentCustomers();
  }, []);

  const searchCustomers = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log(`🔍 Starting contact table search for: "${searchQuery}"`);
      
      // Determine search type for better logging
      let searchType = 'name';
      if (searchQuery.includes('@')) {
        searchType = 'email';
      } else if (/^\d+$/.test(searchQuery)) {
        searchType = 'ID';
      }
      
      console.log(`🎯 Searching contact table by ${searchType}: "${searchQuery}"`);
      
      // Use the updated search method that queries contact table by specific fields
      const fetchedCustomers = await OneToolAPI.searchCustomers(searchQuery);
      
      console.log(`✅ Contact table search found ${fetchedCustomers.length} customers by ${searchType}`);
      setCustomers(fetchedCustomers);
      
      if (fetchedCustomers.length === 0 && searchQuery.length > 2) {
        setError(`No contacts found in contact table for "${searchQuery}". Try searching by name, email, or ID.`);
      }
    } catch (err) {
      setError('Failed to search contact table. Please try again.');
      console.error('Contact table search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCustomerChange = (
    event: React.SyntheticEvent,
    newValue: Customer | null
  ) => {
    onCustomerSelect(newValue);
    if (newValue) {
      setSearchQuery(newValue.name); // Keep the selected customer's name in the search box
      // Add to recent customers
      setRecentCustomers(prev => {
        const filtered = prev.filter(c => c.id !== newValue.id);
        return [newValue, ...filtered].slice(0, 5);
      });
      
      // Fetch invoices for the selected customer if callback is provided
      if (onCustomerInvoices) {
        console.log(`📄 Fetching invoices for customer: ${newValue.name} (ID: ${newValue.id})`);
        onCustomerInvoices(newValue);
      }
    } else {
      setSearchQuery('');
    }
  };

  const handleRecentCustomerSelect = (customer: Customer) => {
    onCustomerSelect(customer);
    setSearchQuery(customer.name);
    setShowRecent(false);
    
    // Fetch invoices for the selected customer if callback is provided
    if (onCustomerInvoices) {
      console.log(`📄 Fetching invoices for recent customer: ${customer.name} (ID: ${customer.id})`);
      onCustomerInvoices(customer);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setCustomers([]);
    setShowRecent(true);
    onCustomerSelect(null);
  };


  const fetchAllContactsUnfiltered = async () => {
    setLoadingAllCustomers(true);
    setError(null);
    try {
      console.log('🌐 Fetching ALL contacts without any filtering...');
      const allContacts = await OneToolAPI.fetchAllContactsUnfiltered();
      console.log(`✅ All contacts fetched: ${allContacts.length} total`);
      setCustomers(allContacts);
      setShowRecent(false);
      
      // Update cache info
      const cacheInfo = OneToolAPI.getCachedContactsInfo();
      setCachedContactsInfo(cacheInfo);
      
      alert(`Successfully fetched ${allContacts.length} contacts without any filtering!\n\nContacts are now cached for fast searching.`);
    } catch (err) {
      setError('Failed to fetch all contacts. Please try again.');
      console.error('Fetch all contacts error:', err);
    } finally {
      setLoadingAllCustomers(false);
    }
  };


  return (
    <Box>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, color: 'primary.main' }}>
                🔍 Customer Search
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Search contacts using 1Tool API: Find customers by email, name, or ID
              </Typography>
              {cachedContactsInfo && (
                <Typography variant="caption" color="success.main" sx={{ mt: 1, display: 'block' }}>
                  💾 {cachedContactsInfo.count} contacts cached - Fast search enabled
                </Typography>
              )}
            </Box>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                color="primary"
                onClick={fetchAllContactsUnfiltered}
                disabled={loadingAllCustomers}
                startIcon={loadingAllCustomers ? <CircularProgress size={16} /> : <PeopleIcon />}
                sx={{ minWidth: 220 }}
              >
                {loadingAllCustomers ? 'Fetching All...' : 'Fetch ALL Contacts (73,000)'}
              </Button>
              <Button
                variant="outlined"
                color="info"
                onClick={async () => {
                  setLoadingAllCustomers(true);
                  try {
                    // Test Markus Griesangerl search specifically
                    const markusTest = await OneToolAPI.testMarkusSearch();
                    
                    const message = markusTest.found 
                      ? `✅ Found Markus Griesangerl!\n\nEndpoint: ${markusTest.endpoint}\nResults: ${markusTest.results.length}\n\nCheck console for details.`
                      : `❌ Markus Griesangerl not found in any endpoint.\n\nTried: /customers, /kunden, /contacts, /clients\n\nCheck console for details.`;
                    
                    alert(message);
                  } catch (err) {
                    console.error('Markus search test error:', err);
                    alert('Markus search test failed. Check console for details.');
                  } finally {
                    setLoadingAllCustomers(false);
                  }
                }}
                disabled={loadingAllCustomers}
                sx={{ minWidth: 200 }}
              >
                Test Markus Search
              </Button>
            </Box>
          </Box>
        </Box>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Autocomplete
          value={selectedCustomer}
          onChange={handleCustomerChange}
          inputValue={searchQuery}
          onInputChange={(event, newInputValue) => {
            setSearchQuery(newInputValue);
          }}
          options={customers}
          getOptionLabel={(option) => option.name}
          isOptionEqualToValue={(option, value) => option.id === value.id}
          loading={loading}
          noOptionsText={searchQuery.length > 2 ? 'No customers found' : 'Type to search for customers'}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Search Customer by Email, Name, or ID"
              variant="outlined"
              fullWidth
              placeholder="Type email, name, or ID to search customers..."
              helperText={
                searchQuery.length > 0 
                  ? searchQuery.includes('@') 
                    ? `📧 Contact Table: Searching by email "${searchQuery}"`
                    : /^\d+$/.test(searchQuery)
                      ? `🆔 Contact Table: Searching by ID "${searchQuery}"`
                      : `👤 Contact Table: Searching by name "${searchQuery}"`
                  : "Type an email, name, or ID to search the contact table"
              }
              InputProps={{
                ...params.InputProps,
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'action.active' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <>
                    {loading ? <CircularProgress color="inherit" size={20} /> : null}
                    {searchQuery && (
                      <IconButton onClick={clearSearch} size="small">
                        <ClearIcon />
                      </IconButton>
                    )}
                    {params.InputProps.endAdornment}
                  </>
                ),
              }}
            />
          )}
          renderOption={(props, option) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Box component="li" {...props}>
                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                  <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                    <PersonIcon />
                  </Avatar>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      {option.name}
                    </Typography>
                    {(option.firstName || option.lastName) && (
                      <Typography variant="body2" color="text.secondary">
                        {option.firstName && option.lastName ? `${option.firstName} ${option.lastName}` : option.firstName || option.lastName}
                      </Typography>
                    )}
                    {option.email && (
                      <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
                        <EmailIcon sx={{ fontSize: 16, mr: 0.5 }} />
                        {option.email}
                      </Typography>
                    )}
                    {option.phone && (
                      <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
                        <PhoneIcon sx={{ fontSize: 16, mr: 0.5 }} />
                        {option.phone}
                      </Typography>
                    )}
                    {option.bnr && (
                      <Typography variant="body2" color="text.secondary">
                        BNR: {option.bnr}
                      </Typography>
                    )}
                    {option.raw && (
                      <Typography variant="caption" color="text.disabled">
                        ID: {option.id} | Full data available
                      </Typography>
                    )}
                  </Box>
                </Box>
              </Box>
            </motion.div>
          )}
          renderTags={(value, getTagProps) =>
            value.map((option, index) => (
              <Chip
                {...getTagProps({ index })}
                key={option.id}
                label={option.name}
                color="primary"
                avatar={<Avatar sx={{ bgcolor: 'primary.main' }}><PersonIcon /></Avatar>}
              />
            ))
          }
        />
      </motion.div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        </motion.div>
      )}

      {/* Recent Customers */}
      {showRecent && recentCustomers.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Paper elevation={2} sx={{ mt: 3, p: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <HistoryIcon sx={{ mr: 1, color: 'primary.main' }} />
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Recent Customers
              </Typography>
            </Box>
            <List>
              {recentCustomers.map((customer, index) => (
                <motion.div
                  key={customer.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <ListItem
                    button
                    onClick={() => handleRecentCustomerSelect(customer)}
                    sx={{
                      borderRadius: 2,
                      mb: 1,
                      '&:hover': {
                        backgroundColor: 'primary.light',
                        color: 'primary.contrastText',
                      },
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'primary.main' }}>
                        <PersonIcon />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={customer.name}
                      secondary={
                        <Box>
                          {customer.email && (
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <EmailIcon sx={{ fontSize: 14, mr: 0.5 }} />
                              <span>{customer.email}</span>
                            </Box>
                          )}
                          {customer.phone && (
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <PhoneIcon sx={{ fontSize: 14, mr: 0.5 }} />
                              <span>{customer.phone}</span>
                            </Box>
                          )}
                        </Box>
                      }
                    />
                    <ListItemSecondaryAction>
                      <IconButton size="small">
                        <StarIcon />
                      </IconButton>
                    </ListItemSecondaryAction>
                  </ListItem>
                </motion.div>
              ))}
            </List>
          </Paper>
        </motion.div>
      )}

      {/* Selected Customer Info */}
      {selectedCustomer && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card sx={{ mt: 3, background: 'linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%)' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: 'primary.main', mr: 2, width: 56, height: 56 }}>
                  <PersonIcon sx={{ fontSize: 32 }} />
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {selectedCustomer.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Customer ID: {selectedCustomer.id}
                  </Typography>
                </Box>
              </Box>
              
              <Grid container spacing={2}>
                {(selectedCustomer.firstName || selectedCustomer.lastName) && (
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <PersonIcon sx={{ mr: 1, color: 'primary.main' }} />
                      <Typography variant="body2">
                        {selectedCustomer.firstName && selectedCustomer.lastName 
                          ? `${selectedCustomer.firstName} ${selectedCustomer.lastName}`
                          : selectedCustomer.firstName || selectedCustomer.lastName}
                      </Typography>
                    </Box>
                  </Grid>
                )}
                {selectedCustomer.email && (
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <EmailIcon sx={{ mr: 1, color: 'primary.main' }} />
                      <Typography variant="body2">{selectedCustomer.email}</Typography>
                    </Box>
                  </Grid>
                )}
                {selectedCustomer.phone && (
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <PhoneIcon sx={{ mr: 1, color: 'primary.main' }} />
                      <Typography variant="body2">{selectedCustomer.phone}</Typography>
                    </Box>
                  </Grid>
                )}
                {selectedCustomer.bnr && (
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: 'primary.main', mr: 1 }}>BNR:</Typography>
                      <Typography variant="body2">{selectedCustomer.bnr}</Typography>
                    </Box>
                  </Grid>
                )}
                {selectedCustomer.address && (
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <LocationIcon sx={{ mr: 1, color: 'primary.main' }} />
                      <Typography variant="body2">{selectedCustomer.address}</Typography>
                    </Box>
                  </Grid>
                )}
              </Grid>
              
              {selectedCustomer.raw && (
                <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                  <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600 }}>
                    📋 Complete Contact Data from API:
                  </Typography>
                  <Box component="pre" sx={{ 
                    fontSize: '0.75rem', 
                    overflow: 'auto', 
                    maxHeight: 200,
                    bgcolor: 'white',
                    p: 1,
                    borderRadius: 1,
                    border: '1px solid',
                    borderColor: 'grey.300'
                  }}>
                    {JSON.stringify(selectedCustomer.raw, null, 2)}
                  </Box>
                </Box>
              )}
            </CardContent>
          </Card>
        </motion.div>
      )}
    </Box>
  );
};

export default CustomerSearch;
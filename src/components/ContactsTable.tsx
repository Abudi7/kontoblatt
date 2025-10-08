import React, { useState } from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  Button,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Grid,
  TextField,
  InputAdornment,
  TablePagination,
  Avatar,
  Checkbox,
} from '@mui/material';
import {
  Search as SearchIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Download as DownloadIcon,
  Clear as ClearIcon,
  Visibility as ViewIcon,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { OneToolAPI, Customer } from '../services/api';

interface ContactsTableProps {
  onContactSelect?: (contact: Customer) => void;
}

const ContactsTable: React.FC<ContactsTableProps> = ({ onContactSelect }) => {
  // Helper function for consistent table cell styling
  const getTableCellSx = () => ({
    borderBottom: '1px solid',
    borderBottomColor: 'grey.200',
    padding: '12px 8px',
    fontSize: '0.875rem'
  });
  const [contacts, setContacts] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [searchTerm, setSearchTerm] = useState('');
  // Removed filterStatus since we're only searching by email
  const [totalContacts, setTotalContacts] = useState(0);
  
  // Selected contact state
  const [selectedContact, setSelectedContact] = useState<Customer | null>(null);

  // Don't load all contacts on mount - only search by email
  // useEffect(() => {
  //   loadAllContacts();
  // }, []);

  const searchContacts = async (query: string) => {
    if (!query || query.length < 1) {
      setContacts([]);
      setTotalContacts(0);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      console.log(`🔍 Searching contacts by query: "${query}"`);
      
      // Use the main search method that intelligently determines search type (ID, email, or name)
      const searchResults = await OneToolAPI.searchCustomers(query);
      
      console.log(`✅ Found ${searchResults.length} contacts for query: "${query}"`);
      setContacts(searchResults);
      setTotalContacts(searchResults.length);
      
    } catch (err) {
      setError(`Failed to search contacts for "${query}". Please try again.`);
      console.error('Contact search error:', err);
      setContacts([]);
      setTotalContacts(0);
    } finally {
      setLoading(false);
    }
  };


  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchTerm(value);
    setPage(0); // Reset to first page when searching
    
    // Trigger search when user types (ID, email, or name)
    if (value.length >= 1) {
      searchContacts(value);
    } else {
      // Clear results if search term is too short
      setContacts([]);
      setTotalContacts(0);
    }
  };

  // Removed filter functionality since we're only searching by email

  const handleSelectContact = (contact: Customer) => {
    console.log('👤 Contact selected from ContactsTable:', contact);
    console.log('🔍 Selected contact ID:', contact.id, 'Type:', typeof contact.id);
    console.log('🔍 Selected contact name:', contact.name);
    console.log('🔍 Selected contact email:', contact.email);
    
    // Set the selected contact
    setSelectedContact(contact);
    
    if (onContactSelect) {
      console.log('📞 Calling onContactSelect callback...');
      console.log('🔍 Passing contact to parent:', contact);
      onContactSelect(contact);
    } else {
      console.log('⚠️ No onContactSelect callback provided');
    }
  };


  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // No filtering needed since we're only showing email search results
  const filteredContacts = contacts;

  // Pagination
  const paginatedContacts = filteredContacts.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );


  return (
    <Box>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          mb: 4,
          flexWrap: 'wrap',
          gap: 2
        }}>
          <Box>
            <Typography variant="h4" sx={{ 
              fontWeight: 700, 
              color: '#1e293b',
              mb: 1,
              display: 'flex',
              alignItems: 'center',
              gap: 2
            }}>
              <Box sx={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(30, 64, 175, 0.3)'
              }}>
                <SearchIcon sx={{ color: 'white', fontSize: 20 }} />
              </Box>
              Kunden-Suche
            </Typography>
            <Typography variant="body1" sx={{ 
              color: '#64748b',
              fontWeight: 500,
              maxWidth: 600
            }}>
              Kontakte nach ID, bNR, E-Mail oder Name mit intelligenten Abfragen suchen
            </Typography>
          </Box>
          <Button
            variant="outlined"
            startIcon={<ClearIcon />}
            onClick={() => {
              setSearchTerm('');
              setContacts([]);
              setTotalContacts(0);
            }}
            disabled={loading}
            sx={{ 
              borderRadius: 2,
              fontWeight: 600,
              borderColor: '#e2e8f0',
              color: '#64748b',
              '&:hover': {
                borderColor: '#3b82f6',
                color: '#2563eb',
                backgroundColor: 'rgba(59, 130, 246, 0.04)'
              }
            }}
          >
            Suche löschen
          </Button>
        </Box>
      </motion.div>

      {/* Modern Search Status Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Grid container spacing={2} sx={{ mb: 4 }}>
          <Grid item xs={12}>
        <Card sx={{ 
          background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)',
          border: '1px solid #e2e8f0',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
          borderRadius: 3
        }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box sx={{
                      width: 50,
                      height: 50,
                      borderRadius: '50%',
                      background: searchTerm.length >= 1 
                        ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                        : 'linear-gradient(135deg, #64748b 0%, #475569 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: searchTerm.length >= 1 
                        ? '0 4px 12px rgba(16, 185, 129, 0.3)'
                        : '0 4px 12px rgba(100, 116, 139, 0.3)',
                      mr: 3
                    }}>
                      <EmailIcon sx={{ color: 'white', fontSize: 24 }} />
                    </Box>
                    <Box>
                      <Typography variant="h3" sx={{ 
                        fontWeight: 800, 
                        color: '#1e293b',
                        mb: 0.5
                      }}>
                        {searchTerm.length >= 1 ? totalContacts.toLocaleString() : '0'}
                      </Typography>
                      <Typography variant="h6" sx={{ 
                        color: '#64748b',
                        fontWeight: 600,
                        mb: 0.5
                      }}>
                        {searchTerm.length >= 1 
                          ? `Contacts found for "${searchTerm}"`
                          : 'Enter search term to find contacts'
                        }
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#94a3b8' }}>
                        {searchTerm.length >= 1 
                          ? 'Klicken Sie auf einen Kontakt, um dessen Rechnungen anzuzeigen'
                          : 'Nach ID, bNR, E-Mail oder Name suchen'
                        }
                      </Typography>
                    </Box>
                  </Box>
                  {searchTerm.length >= 1 && totalContacts > 0 && (
                    <Box sx={{
                      px: 3,
                      py: 1.5,
                      borderRadius: 2,
                      background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
                      border: '1px solid #10b981'
                    }}>
                      <Typography variant="body2" sx={{ 
                        color: '#065f46',
                        fontWeight: 600
                      }}>
                        {totalContacts} Found
                      </Typography>
                    </Box>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </motion.div>

      {/* Modern Search Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card sx={{ 
          p: 4, 
          mb: 4,
          background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
          border: '1px solid #e2e8f0',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
          borderRadius: 3
        }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Kontakte nach ID, bNR, E-Mail oder Name suchen"
                variant="outlined"
                value={searchTerm}
                onChange={handleSearch}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: '#64748b' }} />
                    </InputAdornment>
                  ),
                  endAdornment: searchTerm && (
                    <IconButton 
                      onClick={() => {
                        setSearchTerm('');
                        setContacts([]);
                        setTotalContacts(0);
                      }} 
                      size="small"
                      sx={{ color: '#64748b' }}
                    >
                      <ClearIcon />
                    </IconButton>
                  ),
                }}
                size="medium"
                placeholder="Enter contact ID, bNR, email, or name to search..."
                helperText="Type ID (1, 12, 123), bNR (ABC123), email (user@example.com), or name to search"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    backgroundColor: 'white',
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#3b82f6',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#2563eb',
                      borderWidth: '2px',
                    },
                  },
                  '& .MuiInputLabel-root': {
                    fontWeight: 600,
                    color: '#374151'
                  },
                  '& .MuiFormHelperText-root': {
                    color: '#64748b',
                    fontWeight: 500
                  }
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary">
                {searchTerm.length >= 1 
                  ? `Found ${filteredContacts.length.toLocaleString()} contacts for "${searchTerm}"`
                  : "Enter contact ID, bNR, email, or name to search"
                }
              </Typography>
            </Grid>
          </Grid>
        </Card>
      </motion.div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        </motion.div>
      )}

      {loading && <CircularProgress sx={{ mb: 3 }} />}

      {/* Contacts Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Box sx={{ 
          width: '100%',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
          gap: 3,
          p: 2
        }}>
          <AnimatePresence>
            {paginatedContacts.map((contact, index) => (
              <motion.div
                key={contact.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: 0.1 * (index % 10) }}
              >
                <Card
                  sx={{
                    cursor: 'pointer',
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                    },
                    border: '1px solid #e2e8f0',
                    borderRadius: 3,
                    overflow: 'hidden'
                  }}
                  onClick={() => handleSelectContact(contact)}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
                      <Avatar sx={{ 
                        bgcolor: 'primary.main', 
                        width: 50, 
                        height: 50,
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                      }}>
                        <PersonIcon sx={{ fontSize: 24 }} />
                      </Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="h6" sx={{ 
                          fontWeight: 700,
                          color: 'text.primary',
                          mb: 1
                        }}>
                          {contact.name}
                        </Typography>
                        
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 1 }}>
                          {contact.email && (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              <EmailIcon sx={{ fontSize: 16, color: 'success.main' }} />
                              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                {contact.email}
                              </Typography>
                            </Box>
                          )}
                          
                          {(contact.telefon || contact.phone) && (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              <PhoneIcon sx={{ fontSize: 16, color: 'info.main' }} />
                              <Typography variant="body2">
                                {contact.telefon || contact.phone}
                              </Typography>
                            </Box>
                          )}
                          
                          {(contact.handy || contact.mobile) && (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              <PhoneIcon sx={{ fontSize: 16, color: 'info.main' }} />
                              <Typography variant="body2">
                                {contact.handy || contact.mobile}
                              </Typography>
                            </Box>
                          )}
                        </Box>
                        
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 1 }}>
                          {(contact.firma || contact.company) && (
                            <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                              Company: {contact.firma || contact.company}
                            </Typography>
                          )}
                          
                          {contact.id && (
                            <Typography variant="body2" sx={{ fontFamily: 'monospace', color: 'text.secondary' }}>
                              ID: {contact.id}
                            </Typography>
                          )}
                          
                          {contact.customerNumber && (
                            <Typography variant="body2" sx={{ fontFamily: 'monospace', fontWeight: 600, color: 'text.secondary' }}>
                              Customer #: {contact.customerNumber}
                            </Typography>
                          )}
                        </Box>
                        
                        {(contact.address || (contact.strasse && contact.ort)) && (
                          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 0.5, mb: 2 }}>
                            <LocationIcon sx={{ fontSize: 16, color: 'warning.main', mt: 0.2 }} />
                            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                              {contact.address || `${contact.strasse || ''}, ${contact.ort || ''}`.replace(/^,\s*/, '').replace(/,\s*$/, '')}
                            </Typography>
                          </Box>
                        )}
                        
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <Box sx={{ display: 'flex', gap: 1 }}>
                            {contact.web || contact.website ? (
                              <Typography 
                                variant="body2" 
                                sx={{ 
                                  color: 'primary.main', 
                                  textDecoration: 'underline',
                                  cursor: 'pointer'
                                }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const websiteUrl = contact.web || contact.website;
                                  window.open(websiteUrl.startsWith('http') ? websiteUrl : `https://${websiteUrl}`, '_blank');
                                }}
                              >
                                Website
                              </Typography>
                            ) : null}
                            
                            {contact.status && (
                              <Box sx={{ 
                                display: 'inline-flex', 
                                alignItems: 'center',
                                px: 1,
                                py: 0.5,
                                borderRadius: 1,
                                bgcolor: contact.status === 'active' ? 'success.light' : 'warning.light',
                                color: contact.status === 'active' ? 'success.dark' : 'warning.dark'
                              }}>
                                <Typography variant="caption" sx={{ fontWeight: 600 }}>
                                  {contact.status}
                                </Typography>
                              </Box>
                            )}
                          </Box>
                          
                          <Tooltip title="View Details">
                            <IconButton 
                              size="small"
                              color="primary"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSelectContact(contact);
                              }}
                            >
                              <ViewIcon />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </Box>

        {/* Pagination */}
        <TablePagination
          rowsPerPageOptions={[25, 50, 100, 200]}
          component="div"
          count={filteredContacts.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Contacts per page:"
          labelDisplayedRows={({ from, to, count }) => 
            `${from}-${to} of ${count !== -1 ? count : `more than ${to}`}`
          }
        />
      </motion.div>

      {/* Invoice Table - Display invoices for selected contact */}

    </Box>
  );
};

export default ContactsTable;

import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Alert,
  Chip,
  Grid,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Download as DownloadIcon,
  Refresh as RefreshIcon,
  TrendingUp as TrendingUpIcon,
  DateRange as DateRangeIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { format } from 'date-fns';
import { OneToolAPI } from '../services/api';

interface TopProduct {
  rank: number;
  productId: string;
  productName: string;
  totalQuantity: number;
  totalOrders: number;
}

interface DateRange {
  startDate: string;
  endDate: string;
}

const TopProducts: React.FC = () => {
  const [products, setProducts] = useState<TopProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<DateRange>({
    startDate: '2025-01-01',
    endDate: format(new Date(), 'yyyy-MM-dd'),
  });

  // Fetch top 10 products
  const fetchTopProducts = async () => {
    setLoading(true);
    setError(null);

    try {
      console.log('📊 Fetching top 10 products...');
      console.log('📅 Date range:', dateRange);

      // Step 1: Get all order items in the date range
      const orderItemsResponse = await fetch(
        `https://my.1tool.com/suite/api/shop/order-items?from=${dateRange.startDate}&to=${dateRange.endDate}&limit=10000`,
        {
          headers: {
            'Authorization': 'Bearer y5AKIyhRoJ1Ndu8x5xJborvBUIlKESvNOloTE0VdmhCsGoRC0ezow2br4DrluBWzkApYNPxkXfSQDfx6MkJiWxnLAsB23Y7tks7Mdr7uhrC7Vh4Y0nAdpZcAdlSvd9FShfe8D4jTwcYVg2ujmnpot9rcUay1MbZOIzqj90f2LT2VLgykQhqvp8dZV7NF9A6vQLxkCBbgFigOTQp7R3bjNb0X6gXnYeEWoZ1Hqt6My7YdvteQ22nxQvadF2zHS87',
            'Accept': 'application/json',
          },
        }
      );

      if (!orderItemsResponse.ok) {
        throw new Error(`Failed to fetch order items: ${orderItemsResponse.status}`);
      }

      const orderItemsData = await orderItemsResponse.json();
      console.log('📦 Order items fetched:', orderItemsData);

      // Step 2: Process order items to get product quantities
      const items = orderItemsData.items || orderItemsData.data || orderItemsData;
      const validItems = items.filter((item: any) => 
        !item.cancelled && !item.deleted && (item.qty || item.quantity)
      );

      // Group by product ID and sum quantities
      const productGroups = validItems.reduce((acc: any, item: any) => {
        const productId = item.product_id || item.product_articles_id || item.product_article_id;
        const quantity = item.qty || item.quantity || 0;
        
        if (!acc[productId]) {
          acc[productId] = {
            productId,
            totalQuantity: 0,
            totalOrders: 0,
          };
        }
        
        acc[productId].totalQuantity += quantity;
        acc[productId].totalOrders += 1;
        
        return acc;
      }, {});

      // Sort by quantity and get top 10
      const sortedProducts = Object.values(productGroups)
        .sort((a: any, b: any) => b.totalQuantity - a.totalQuantity)
        .slice(0, 10);

      console.log('🏆 Top products by quantity:', sortedProducts);

      // Step 3: Fetch product names for each product
      const productsWithNames = await Promise.all(
        sortedProducts.map(async (product: any, index: number) => {
          try {
            const productResponse = await fetch(
              `https://my.1tool.com/suite/api/products/${product.productId}`,
              {
                headers: {
                  'Authorization': 'Bearer y5AKIyhRoJ1Ndu8x5xJborvBUIlKESvNOloTE0VdmhCsGoRC0ezow2br4DrluBWzkApYNPxkXfSQDfx6MkJiWxnLAsB23Y7tks7Mdr7uhrC7Vh4Y0nAdpZcAdlSvd9FShfe8D4jTwcYVg2ujmnpot9rcUay1MbZOIzqj90f2LT2VLgykQhqvp8dZV7NF9A6vQLxkCBbgFigOTQp7R3bjNb0X6gXnYeEWoZ1Hqt6My7YdvteQ22nxQvadF2zHS87',
                  'Accept': 'application/json',
                },
              }
            );

            if (productResponse.ok) {
              const productData = await productResponse.json();
              const productName = productData.data?.bezeichnung || productData.bezeichnung || `Product ${product.productId}`;
              
              return {
                rank: index + 1,
                productId: product.productId,
                productName,
                totalQuantity: product.totalQuantity,
                totalOrders: product.totalOrders,
              };
            } else {
              return {
                rank: index + 1,
                productId: product.productId,
                productName: `Product ${product.productId}`,
                totalQuantity: product.totalQuantity,
                totalOrders: product.totalOrders,
              };
            }
          } catch (err) {
            console.warn(`Failed to fetch product ${product.productId}:`, err);
            return {
              rank: index + 1,
              productId: product.productId,
              productName: `Product ${product.productId}`,
              totalQuantity: product.productId,
              totalOrders: product.totalOrders,
            };
          }
        })
      );

      setProducts(productsWithNames);
      console.log('✅ Top 10 products loaded successfully');
    } catch (err) {
      console.error('❌ Error fetching top products:', err);
      setError('Failed to fetch top products. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  // Load data on component mount
  useEffect(() => {
    fetchTopProducts();
  }, []);

  // Generate PDF report
  const generatePDF = () => {
    const doc = new jsPDF('p', 'mm', 'a4');
    const pageWidth = doc.internal.pageSize.getWidth();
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

    // Header
    addText('HEROSAN Healthcare GmbH', marginLeft, y, 12, 'bold');
    y += 5;
    addText('Top 10 Products Report', marginLeft, y, 10, 'bold');
    y += 5;
    addText(`Period: ${dateRange.startDate} to ${dateRange.endDate}`, marginLeft, y, 9);
    y += 5;
    addText(`Generated: ${format(new Date(), 'dd.MM.yyyy HH:mm')}`, marginLeft, y, 9);
    y += 15;

    // Table data
    const tableData = products.map((product, index) => [
      product.rank.toString(),
      product.productName,
      product.productId,
      product.totalQuantity.toString(),
      product.totalOrders.toString(),
    ]);

    // Create table
    autoTable(doc, {
      startY: y,
      head: [['Rank', 'Product Name', 'Product ID', 'Total Quantity', 'Total Orders']],
      body: tableData,
      styles: {
        fontSize: 8,
        cellPadding: 3,
      },
      headStyles: {
        fillColor: [30, 64, 175],
        textColor: 255,
        fontStyle: 'bold',
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252],
      },
    });

    // Footer
    const finalY = (doc as any).lastAutoTable.finalY + 10;
    addText('HEROSAN Healthcare GmbH', marginLeft, finalY, 9, 'bold');
    addText('Grazer Straße 9, 8434 Tillmitsch', marginLeft, finalY + 4, 8);
    addText('herosan.eu', pageWidth - marginRight, finalY, 9, 'bold', 'right');
    addText('www.herosan.eu', pageWidth - marginRight, finalY + 4, 8, 'normal', 'right');

    const fileName = `top-products-${dateRange.startDate}-to-${dateRange.endDate}.pdf`;
    doc.save(fileName);
  };

  const handleDateChange = (field: 'startDate' | 'endDate') => (event: React.ChangeEvent<HTMLInputElement>) => {
    setDateRange(prev => ({
      ...prev,
      [field]: event.target.value,
    }));
  };

  const handleRefresh = () => {
    fetchTopProducts();
  };

  return (
    <Box p={3}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box display="flex" alignItems="center" gap={2}>
          <Box sx={{
            width: 50,
            height: 50,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
          }}>
            <TrendingUpIcon sx={{ color: 'white', fontSize: 24 }} />
          </Box>
          <Box>
            <Typography variant="h4" fontWeight="bold">
              Top 10 Products
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Best-selling products by quantity
            </Typography>
          </Box>
        </Box>
        <Box display="flex" gap={1}>
          <Tooltip title="Refresh Data">
            <IconButton onClick={handleRefresh} disabled={loading}>
              <RefreshIcon />
            </IconButton>
          </Tooltip>
          <Button
            variant="contained"
            startIcon={<DownloadIcon />}
            onClick={generatePDF}
            disabled={products.length === 0}
            sx={{
              background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #047857 0%, #059669 100%)',
              },
            }}
          >
            Export PDF
          </Button>
        </Box>
      </Box>

      {/* Date Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box display="flex" alignItems="center" gap={2} mb={2}>
            <DateRangeIcon color="primary" />
            <Typography variant="h6" fontWeight="bold">
              Date Range Filter
            </Typography>
          </Box>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Start Date"
                type="date"
                value={dateRange.startDate}
                onChange={handleDateChange('startDate')}
                fullWidth
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="End Date"
                type="date"
                value={dateRange.endDate}
                onChange={handleDateChange('endDate')}
                fullWidth
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
          <Box mt={2}>
            <Button
              variant="outlined"
              onClick={handleRefresh}
              disabled={loading}
              sx={{ mr: 2 }}
            >
              Apply Filter
            </Button>
            <Chip
              label={`${products.length} products found`}
              color="primary"
              variant="outlined"
            />
          </Box>
        </CardContent>
      </Card>

      {/* Error Alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Loading State */}
      {loading && (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
          <CircularProgress />
          <Typography ml={2}>Loading top products...</Typography>
        </Box>
      )}

      {/* Products Table */}
      {!loading && products.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" mb={2}>
                Top 10 Products by Quantity Sold
              </Typography>
              <TableContainer component={Paper} variant="outlined">
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell><strong>Rank</strong></TableCell>
                      <TableCell><strong>Product Name</strong></TableCell>
                      <TableCell><strong>Product ID</strong></TableCell>
                      <TableCell align="right"><strong>Total Quantity</strong></TableCell>
                      <TableCell align="right"><strong>Total Orders</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {products.map((product) => (
                      <TableRow key={product.productId}>
                        <TableCell>
                          <Chip
                            label={`#${product.rank}`}
                            color={product.rank <= 3 ? 'primary' : 'default'}
                            variant={product.rank <= 3 ? 'filled' : 'outlined'}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" fontWeight="medium">
                            {product.productName}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color="text.secondary">
                            {product.productId}
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="body2" fontWeight="bold" color="primary">
                            {product.totalQuantity.toLocaleString()}
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="body2" color="text.secondary">
                            {product.totalOrders.toLocaleString()}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* No Data State */}
      {!loading && products.length === 0 && !error && (
        <Alert severity="info">
          No products found for the selected date range. Try adjusting your filters.
        </Alert>
      )}
    </Box>
  );
};

export default TopProducts;

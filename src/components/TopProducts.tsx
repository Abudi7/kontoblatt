import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Card, CardContent, Button, TextField, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Paper, CircularProgress,
  Alert, Chip, Grid, IconButton, Tooltip,
} from '@mui/material';
import {
  Download as DownloadIcon, Refresh as RefreshIcon,
  TrendingUp as TrendingUpIcon, DateRange as DateRangeIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { format } from 'date-fns';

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

const API_BASE = 'https://my.1tool.com/suite/api';
const TOKEN =
  'y5AKIyhRoJ1Ndu8x5xJborvBUIlKESvNOloTE0VdmhCsGoRC0ezow2br4DrluBWzkApYNPxkXfSQDfx6MkJiWxnLAsB23Y7tks7Mdr7uhrC7Vh4Y0nAdpZcAdlSvd9FShfe8D4jTwcYVg2ujmnpot9rcUay1MbZOIzqj90f2LT2VLgykQhqvp8dZV7NF9A6vQLxkCBbgFigOTQp7R3bjNb0X6gXnYeEWoZ1Hqt6My7YdvteQ22nxQvadF2zHS87';

const TopProducts: React.FC = () => {
  const [products, setProducts] = useState<TopProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<DateRange>({
    startDate: '2025-01-01',
    endDate: format(new Date(), 'yyyy-MM-dd'),
  });

  const authHeaders = {
    Authorization: `Bearer ${TOKEN}`,
    Accept: 'application/json',
  };

  /**
   * Fetches all order items from the 1Tool API with pagination support
   * This function handles the complete data retrieval process for order items
   * within the specified date range, ensuring all pages are fetched
   * 
   * @returns Promise<any[]> - Array of all order items from all pages
   */
  const fetchAllOrderItems = async (): Promise<any[]> => {
    const all: any[] = [];
    let page = 1;
    const limit = 1000; // Maximum items per API request
    const maxPages = 50; // Safety limit to prevent infinite loops

    console.log(`🔍 Fetching order items for period: ${dateRange.startDate} to ${dateRange.endDate}`);

    // Loop through all pages until we reach the end of data
    while (page <= maxPages) {
      const url = `${API_BASE}/shop/order-items?from=${dateRange.startDate}&to=${dateRange.endDate}&limit=${limit}&page=${page}`;
      console.log(`📄 Fetching page ${page}: ${url}`);
      
      const res = await fetch(url, { headers: authHeaders });
      if (!res.ok) {
        console.error(`❌ API Error on page ${page}:`, res.status, res.statusText);
        throw new Error(`order-items failed (page ${page}): ${res.status}`);
      }
      
      const json = await res.json();
      const chunk = (json.items || json.data || json) as any[];
      const arr = Array.isArray(chunk) ? chunk : [];
      
      console.log(`📦 Page ${page}: ${arr.length} items`);
      all.push(...arr);
      
      // Stop if we got fewer items than requested (end of data)
      if (arr.length < limit) {
        console.log(`✅ Reached end of data at page ${page}`);
        break;
      }
      page += 1;
    }

    console.log(`📊 Total items fetched: ${all.length}`);
    return all;
  };

  /**
   * Fetches product names for given product IDs with batch and fallback strategies
   * First attempts to fetch multiple products in a single batch request,
   * then falls back to individual requests for any missing products
   * 
   * @param ids - Array of product IDs to fetch names for
   * @returns Promise<Record<string, string>> - Map of product ID to product name
   */
  const fetchProductsMap = async (ids: string[]): Promise<Record<string, string>> => {
    const uniq = Array.from(new Set(ids.filter(Boolean)));
    const map: Record<string, string> = {};

    if (uniq.length === 0) return map;

    // Strategy 1: Try batch request first (if API supports it)
    try {
      const batchUrl = `${API_BASE}/products?ids=${encodeURIComponent(uniq.join(','))}`;
      const r = await fetch(batchUrl, { headers: authHeaders });
      if (r.ok) {
        const js = await r.json();
        const list: any[] = (js.items || js.data || js) ?? [];
        list.forEach((p: any) => {
          const id = String(p.id ?? p.product_id ?? '');
          if (id) map[id] = p.bezeichnung || p.name || `Product ${id}`;
        });
        // If batch request covered all products, return immediately
        if (Object.keys(map).length === uniq.length) return map;
      }
    } catch (_) {
      // Ignore batch request errors - fallback to individual requests
    }

    // Strategy 2: Fallback to individual product requests
    for (const id of uniq) {
      if (map[id]) continue; // Skip if already fetched via batch
      try {
        const r = await fetch(`${API_BASE}/products/${id}`, { headers: authHeaders });
        if (r.ok) {
          const p = await r.json();
          const data = p.data ?? p;
          map[id] = data.bezeichnung || data.name || `Product ${id}`;
        } else {
          map[id] = `Product ${id}`; // Fallback name if request fails
        }
      } catch {
        map[id] = `Product ${id}`; // Fallback name if request throws
      }
    }

    return map;
  };

  /**
   * Main function to fetch and process top 10 products by quantity sold
   * This function orchestrates the complete data analysis pipeline:
   * 1. Fetches all order items in the date range
   * 2. Filters out invalid items (cancelled, deleted, zero quantity)
   * 3. Groups items by product ID and sums quantities
   * 4. Sorts by total quantity to get top sellers
   * 5. Fetches product names for display
   * 6. Creates final ranked list of top 10 products
   */
  const fetchTopProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log('🚀 Starting top products analysis...');
      const items = await fetchAllOrderItems();

      console.log(`📊 Processing ${items.length} order items...`);

      // Filter valid items (not cancelled/deleted, with positive quantity)
      const valid = items.filter((it: any) => {
        const qty = it.qty ?? it.quantity ?? 0;
        const cancelled = it.cancelled ?? it.is_cancelled ?? false;
        const deleted = it.deleted ?? false;
        const hasQuantity = Number(qty) > 0;
        
        if (!hasQuantity) console.log(`⚠️ Skipping item with zero quantity:`, it);
        if (cancelled) console.log(`⚠️ Skipping cancelled item:`, it);
        if (deleted) console.log(`⚠️ Skipping deleted item:`, it);
        
        return !cancelled && !deleted && hasQuantity;
      });

      console.log(`✅ Valid items after filtering: ${valid.length}`);

      // Extract product ID from various possible fields
      const toPid = (it: any): string | null => {
        const pid = it.product_id ?? it.product_articles_id ?? it.product_article_id ?? '';
        return String(pid) || null;
      };

      // Group by product ID and sum quantities
      const groups = valid.reduce((acc: Record<string, { q: number; c: number }>, it: any) => {
        const pid = toPid(it);
        if (!pid) {
          console.log(`⚠️ Item without product ID:`, it);
          return acc;
        }
        
        const qty = Number(it.qty ?? it.quantity ?? 0);
        if (!acc[pid]) acc[pid] = { q: 0, c: 0 };
        acc[pid].q += qty;
        acc[pid].c += 1;
        
        return acc;
      }, {});

      console.log(`📈 Found ${Object.keys(groups).length} distinct products`);

      // Sort by quantity and get top 10
      const top = Object.keys(groups)
        .map((productId) => {
          const stats = groups[productId];
          return { productId, totalQuantity: stats.q, totalOrders: stats.c };
        })
        .sort((a, b) => b.totalQuantity - a.totalQuantity)
        .slice(0, 10);

      console.log('🏆 Top 10 products by quantity:', top);

      // Fetch product names
      const nameMap = await fetchProductsMap(top.map(t => t.productId));

      // Create final result objects
      const withNames: TopProduct[] = top.map((t, idx) => ({
        rank: idx + 1,
        productId: t.productId,
        productName: nameMap[t.productId] ?? `Product ${t.productId}`,
        totalQuantity: t.totalQuantity,
        totalOrders: t.totalOrders,
      }));

      console.log('✅ Final top products:', withNames);
      setProducts(withNames);
    } catch (e: any) {
      console.error('❌ Error in fetchTopProducts:', e);
      setError(e?.message || 'Fehler beim Laden der Top-Produkte.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTopProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const generatePDF = () => {
    const doc = new jsPDF('p', 'mm', 'a4');
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 15;
    let y = 15;

    const addText = (text: string, x: number, yPos: number, size = 9, style: 'normal' | 'bold' = 'normal', align: 'left' | 'right' | 'center' = 'left') => {
      doc.setFont('helvetica', style);
      doc.setFontSize(size);
      doc.text(text, x, yPos, { align });
    };

    addText('HEROSAN Healthcare GmbH', margin, y, 12, 'bold'); y += 5;
    addText('Top 10 Products Report', margin, y, 10, 'bold'); y += 5;
    addText(`Period: ${dateRange.startDate} to ${dateRange.endDate}`, margin, y); y += 5;
    addText(`Generated: ${format(new Date(), 'dd.MM.yyyy HH:mm')}`, margin, y); y += 10;

    const body = products.map(p => [
      `#${p.rank}`,
      p.productName,
      p.productId,
      p.totalQuantity.toLocaleString(),
      p.totalOrders.toLocaleString(),
    ]);

    autoTable(doc, {
      startY: y,
      head: [['Rank', 'Product Name', 'Product ID', 'Total Quantity', 'Total Orders']],
      body,
      styles: { fontSize: 8, cellPadding: 3 },
      headStyles: { fillColor: [30, 64, 175], textColor: 255, fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [248, 250, 252] },
    });

    const finalY = (doc as any).lastAutoTable.finalY + 10;
    addText('HEROSAN Healthcare GmbH', margin, finalY, 9, 'bold');
    addText('Grazer Straße 9, 8434 Tillmitsch', margin, finalY + 4, 8);
    addText('herosan.eu', pageWidth - margin, finalY, 9, 'bold', 'right');
    addText('www.herosan.eu', pageWidth - margin, finalY + 4, 8, 'normal', 'right');

    doc.save(`top-products-${dateRange.startDate}-to-${dateRange.endDate}.pdf`);
  };

  const handleDateChange = (field: 'startDate' | 'endDate') => (e: React.ChangeEvent<HTMLInputElement>) => {
    setDateRange(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleRefresh = () => fetchTopProducts();

  return (
    <Box p={3}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box display="flex" alignItems="center" gap={2}>
          <Box sx={{
            width: 50, height: 50, borderRadius: '50%',
            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(59,130,246,0.3)'
          }}>
            <TrendingUpIcon sx={{ color: 'white', fontSize: 24 }} />
          </Box>
          <Box>
            <Typography variant="h4" fontWeight="bold">Top 10 Products</Typography>
            <Typography variant="body1" color="text.secondary">Best-selling products by quantity</Typography>
          </Box>
        </Box>
        <Box display="flex" gap={1}>
          <Tooltip title="Refresh Data">
            <IconButton onClick={handleRefresh} disabled={loading}><RefreshIcon /></IconButton>
          </Tooltip>
          <Button
            variant="contained"
            startIcon={<DownloadIcon />}
            onClick={generatePDF}
            disabled={products.length === 0}
            sx={{
              background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
              '&:hover': { background: 'linear-gradient(135deg, #047857 0%, #059669 100%)' },
            }}
          >
            Export PDF
          </Button>
        </Box>
      </Box>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box display="flex" alignItems="center" gap={2} mb={2}>
            <DateRangeIcon color="primary" />
            <Typography variant="h6" fontWeight="bold">Date Range Filter</Typography>
          </Box>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Start Date" type="date" value={dateRange.startDate}
                onChange={handleDateChange('startDate')} fullWidth InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="End Date" type="date" value={dateRange.endDate}
                onChange={handleDateChange('endDate')} fullWidth InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
          <Box mt={2}>
            <Button variant="outlined" onClick={handleRefresh} disabled={loading} sx={{ mr: 2 }}>
              Apply Filter
            </Button>
            <Chip label={`${products.length} products found`} color="primary" variant="outlined" />
          </Box>
        </CardContent>
      </Card>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

      {loading && (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
          <CircularProgress />
          <Typography ml={2}>Loading top products...</Typography>
        </Box>
      )}

      {!loading && products.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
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
                    {products.map(p => (
                      <TableRow key={p.productId}>
                        <TableCell>
                          <Chip
                            label={`#${p.rank}`}
                            color={p.rank <= 3 ? 'primary' : 'default'}
                            variant={p.rank <= 3 ? 'filled' : 'outlined'}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" fontWeight="medium">{p.productName}</Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color="text.secondary">{p.productId}</Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="body2" fontWeight="bold" color="primary">
                            {p.totalQuantity.toLocaleString()}
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="body2" color="text.secondary">
                            {p.totalOrders.toLocaleString()}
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

      {!loading && products.length === 0 && !error && (
        <Alert severity="info">No products found for the selected date range. Try adjusting your filters.</Alert>
      )}
    </Box>
  );
};

export default TopProducts;

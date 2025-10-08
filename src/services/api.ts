import { DemoAPI } from './demoData';

// 1Tool API Configuration
const API_BASE_URL = 'https://my.1tool.com/suite/api';
const API_KEY = 'y5AKIyhRoJ1Ndu8x5xJborvBUIlKESvNOloTE0VdmhCsGoRC0ezow2br4DrluBWzkApYNPxkXfSQDfx6MkJiWxnLAsB23Y7tks7Mdr7uhrC7Vh4Y0nAdpZcAdlSvd9FShfe8D4jTwcYVg2ujmnpot9rcUay1MbZOIzqj90f2LT2VLgykQhqvp8dZV7NF9A6vQLxkCBbgFigOTQp7R3bjNb0X6gXnYeEWoZ1Hqt6My7YdvteQ22nxQvadF2zHS87';

const isDemoMode = false; // Always use real API with provided token

// Helper function to make API requests
const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const method = (options.method || 'GET').toUpperCase();

  const baseHeaders: Record<string, string> = {
    'Authorization': `Bearer ${API_KEY}`,
    'Accept': 'application/json',
  };

  const headers = options.body
    ? { ...baseHeaders, 'Content-Type': 'application/json', ...(options.headers as any) }
    : { ...baseHeaders, ...(options.headers as any) };

  const fetchOptions: RequestInit = {
    method,
    headers,
    mode: 'cors',
    credentials: 'omit',
    cache: 'no-cache',
  };

  if (options.body) fetchOptions.body = options.body;

  const response = await fetch(url, fetchOptions);

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
  }

  return response;
};

// Helper function to extract date from RE-GS prefixed IDs
const extractDateFromId = (id: string): string => {
  // Remove RE-GS- prefix and extract date
  const cleanId = id.replace(/^RE-GS-/, '');
  
  // Try to parse different date formats from the ID
  // Format: YYYYMMDD or YYYYDDD (year + day of year)
  if (cleanId.length >= 8) {
    const year = cleanId.substring(0, 4);
    const monthDay = cleanId.substring(4, 8);
    
    // Try YYYYMMDD format
    if (monthDay.length === 4) {
      const month = monthDay.substring(0, 2);
      const day = monthDay.substring(2, 4);
      
      // Validate month and day
      if (parseInt(month) >= 1 && parseInt(month) <= 12 && 
          parseInt(day) >= 1 && parseInt(day) <= 31) {
        return `${day}.${month}.${year}`;
      }
    }
    
    // Try YYYYDDD format (year + day of year)
    if (cleanId.length >= 7) {
      const dayOfYear = cleanId.substring(4, 7);
      const dayNum = parseInt(dayOfYear);
      
      if (dayNum >= 1 && dayNum <= 366) {
        // Convert day of year to date
        const date = new Date(parseInt(year), 0, dayNum);
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        return `${day}.${month}.${year}`;
      }
    }
  }
  
  // If no valid date found, return original ID
  return id;
};

// Helper function to format parent ID with RE prefix
const formatParentId = (parentId: string): string => {
  if (!parentId) return '';
  
  // If it already starts with RE-, return as is
  if (parentId.startsWith('RE-')) {
    return parentId;
  }
  
  // Add RE- prefix
  return `RE-${parentId}`;
};

// Helper function to determine invoice status
const getInvoiceStatus = (isPaid: boolean, isCancelled: boolean): 'paid' | 'open' | 'cancelled' => {
  if (isCancelled) return 'cancelled';
  return isPaid ? 'paid' : 'open';
};

// Types
export interface Customer {
  id: string;
  name: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  address?: string;
  bnr?: string;
  customerNumber?: string;
  customerEmail?: string;
  // Additional detailed fields
  company?: string;
  street?: string;
  city?: string;
  postalCode?: string;
  country?: string;
  website?: string;
  mobile?: string;
  fax?: string;
  taxNumber?: string;
  uid?: string;
  notes?: string;
  createdDate?: string;
  lastModified?: string;
  status?: string;
  category?: string;
  
  // Complete Contact fields mapping
  accountOfProceeds?: string;
  vatin?: string;
  firma?: string;
  mail?: string;
  mail2?: string;
  titel?: string;
  titleAfter?: string;
  sex?: string;
  strasse?: string;
  plz?: string;
  ort?: string;
  federalState?: string;
  land?: string;
  branche?: string;
  telefon?: string;
  handy?: string;
  web?: string;
  skype?: string;
  twitter?: string;
  facebook?: string;
  job?: string;
  del?: string;
  updated?: string;
  geburtsdatum?: string;
  salutationType?: string;
  smsNl?: string;
  mailNl?: string;
  mailNlIp?: string;
  mailNlDate?: string;
  bounced?: string;
  isfirma?: string;
  iban?: string;
  bic?: string;
  notificationMailAppointment?: string;
  notificationMailDamage?: string;
  billToPost?: string;
  billToEmail?: string;
  salutation?: string;
  longitude?: string;
  latitude?: string;
  isGeocoded?: string;
  maincontact?: string;
  mailAccountId?: string;
  mailAccountDirectory?: string;
  user?: string;
  creationDate?: string;
  lastContactTime?: string;
  reminder?: string;
  hasKss?: string;
  kssPassword?: string;
  kssHash?: string;
  username?: string;
  hashPassword?: string;
  ipAdress?: string;
  salt?: string;
  forgottenPasswordCode?: string;
  forgottenPasswordTimestamp?: string;
  rememberCode?: string;
  lastLogin?: string;
  invoiceName?: string;
  invoiceStrasse?: string;
  invoicePlz?: string;
  invoiceOrt?: string;
  invoiceLand?: string;
  invoiceMail?: string;
  department?: string;
  favorite?: string;
  hasImage?: string;
  view?: string;
  note?: string;
  kssTaskType?: string;
  bonus?: string;
  kssPolicy?: string;
  paymentType?: string;
  paymentDeadline?: string;
  paymentDeadlineId?: string;
  active?: string;
  deviantInvoiceAddress?: string;
  stripeUserId?: string;
  externalIdentifier?: string;
  incotermId?: string;
  languageId?: string;
  companyDescription?: string;
  companyDescriptionTitle?: string;
  invoiceCompany?: string;
  invoiceFirstName?: string;
  invoiceSex?: string;
  countryStateId?: string;
  invoiceCountryStateId?: string;
  district?: string;
  organisationType?: string;
  acronym?: string;
  budget?: string;
  orderCode?: string;
  orderCodeRequired?: string;
  ims?: string;
  skonto?: string;
  skontoPaymentDeadline?: string;
  costUnitId?: string;
  locationId?: string;
  kostenstelleId?: string;
  payOnBill?: string;
  isPaymentInAdvance?: string;
  salesResponsibleUser?: string;
  isWeg?: string;
  overrideContactAdressesForChildContacts?: string;
  externalCustomernumber?: string;
  approvalUser?: string;
  destructedProducts?: string;
  apiToken?: string;
  linkedinUrl?: string;
  leadStageId?: string;
  specificationId?: string;
  invoiceContact?: string;
  contactGroups?: string;
  assignedUsers?: string;
  addressSupplement?: string;
  defaultProjectTypeId?: string;
  productSpecifications?: string;
  noDunningReminder?: string;
  
  raw?: Record<string, any>;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  raw?: Record<string, any>;
}

export interface InvoiceListItem {
  id: string;
  invoicesId: string;
  text: string;
  quantity: number;
  pricePerUnit: number;
  kProdukteId: string;
  discountPerUnit: number;
  tax: number;
  frequency: string;
  periodStart: string;
  periodEnd: string;
  isWeight: string;
  productId: string;
  discountsAllowed: string;
  showDiscount: string;
  storageId: string;
  sortOrder: number;
  packagingUnit: string;
  articleSerialNumber: string;
  taxCode: string;
  accountOfProceeds: string;
  proposalListItemId: string;
  isGoodOrService: string;
  contactId: string;
  chargeId: string;
  group: string;
  parentId: string;
  raw?: Record<string, any>;
}

export interface Invoice {
  id: string;
  customer_number?: string;
  customer_address?: string;
  delivery_address?: string;
  customer_email?: string;
  customer_text?: string;
  customer_text2?: string;
  proposal_text?: string;
  create_timestamp?: string;
  is_paid?: boolean;
  is_sent_dunning?: boolean;
  is_inkasso?: boolean;
  is_sent_by_email?: boolean;
  is_sent_by_letter?: boolean;
  contact_id?: string;
  project_id?: string;
  discount?: number;
  title?: string;
  is_cancelled?: boolean;
  edited_user_id?: string;
  is_edited?: boolean;
  paid_user_id?: string;
  sent_dunning_user_id?: string;
  inkasso_user_id?: string;
  sent_by_letter_user_id?: string;
  sent_by_email_user_id?: string;
  dunning_1_user_id?: string;
  dunning_2_user_id?: string;
  dunning_3_user_id?: string;
  dunning_4_user_id?: string;
  cancelled_user_id?: string;
  create_user_id?: string;
  comment?: string;
  dunning_date_1?: string;
  dunning_date_2?: string;
  dunning_date_3?: string;
  dunning_date_4?: string;
  invoice_option_id?: string;
  paid_amount?: number;
  total?: number;
  total_netto?: number;
  pay_date?: string;
  bank_statement_number?: string;
  proposal_id?: string;
  currency?: string;
  exchange_rate?: number;
  invoice_address_id?: string;
  invoice_send_address_id?: string;
  delivery_address_id?: string;
  is_tax_free?: boolean;
  shop_order_id?: string;
  payment_type?: string;
  parent_invoice_id?: string;
  payment_deadline?: string;
  incoterm?: string;
  delivery_type?: string;
  cancelled_invoice_id?: string;
  income_id?: string;
  is_deposit?: boolean;
  is_partial?: boolean;
  approval_state_id?: string;
  order_code?: string;
  disapproval_text?: string;
  approval_sent_user?: string;
  approval_date?: string;
  dunning_stop?: boolean;
  vatin?: string;
  first_sent_at?: string;
  last_sent_to?: string;
  internal_note?: string;
  payment_confirmation?: string;
  approval_text?: string;
  pending_stripe_charge?: string;
  stripe_invoice_id?: string;
  task_id?: string;
  not_relevant_to_sales?: boolean;
  incoterm_location?: string;
  sepa_export?: boolean;
  sepa_user_id?: string;
  sepa_xml_transaction_id?: string;
  sepa_tx_id?: string;
  buyer_reference?: string;
  
  // Legacy fields for backward compatibility
  invoice_number?: string;
  date?: string;
  amount?: number;
  status?: 'paid' | 'open' | 'cancelled';
  customer_id?: string;
  customer_name?: string;
  description?: string;
  items?: InvoiceItem[];
  raw?: Record<string, any>;
}

export interface CustomerWithStats extends Customer {
  invoiceCount: number;
  paidCount: number;
  unpaidCount: number;
  totalAmount: number;
  lastInvoiceDate?: string;
}

export interface InvoiceFilters {
  customer_id?: string;
  contact_id?: string; // 1Tool: filter[contact_id] for invoice filtering
  customer_number?: string; // 1Tool: filter[customer_number] (bnr)
  date_from?: string;
  date_to?: string;
  status?: 'paid' | 'open' | 'cancelled';
  fields?: string; // comma-separated list of fields to request
  per_page?: string; // override page size if needed
}

// Local storage for caching contacts
class ContactCache {
  private static readonly CACHE_KEY = 'kontoblatt_cached_contacts';
  private static readonly CACHE_EXPIRY = 24 * 60 * 60 * 1000; // 24 hours

  static setContacts(contacts: Customer[]): void {
    try {
      const cacheData = {
        contacts,
        timestamp: Date.now()
      };
      localStorage.setItem(this.CACHE_KEY, JSON.stringify(cacheData));
      console.log(`💾 Cached ${contacts.length} contacts to local storage`);
    } catch (error) {
      console.error('❌ Failed to cache contacts:', error);
    }
  }

  static getContacts(): Customer[] | null {
    try {
      const cached = localStorage.getItem(this.CACHE_KEY);
      if (!cached) return null;

      const cacheData = JSON.parse(cached);
      const isExpired = Date.now() - cacheData.timestamp > this.CACHE_EXPIRY;

      if (isExpired) {
        console.log('⏰ Contact cache expired, clearing...');
        this.clearCache();
        return null;
      }

      console.log(`📂 Retrieved ${cacheData.contacts.length} contacts from cache`);
      return cacheData.contacts;
    } catch (error) {
      console.error('❌ Failed to retrieve cached contacts:', error);
      return null;
    }
  }

  static clearCache(): void {
    try {
      localStorage.removeItem(this.CACHE_KEY);
      console.log('🗑️ Contact cache cleared');
    } catch (error) {
      console.error('❌ Failed to clear contact cache:', error);
    }
  }

  static getCacheInfo(): { count: number; age: string } | null {
    try {
      const cached = localStorage.getItem(this.CACHE_KEY);
      if (!cached) return null;

      const cacheData = JSON.parse(cached);
      const age = Math.floor((Date.now() - cacheData.timestamp) / (1000 * 60)); // minutes
      
      return {
        count: cacheData.contacts.length,
        age: `${age} minutes ago`
      };
    } catch (error) {
      return null;
    }
  }
}

// API Service Class
export class OneToolAPI {
  // Get contacts using 1Tool API - use contacts endpoint
  static async getCustomers(): Promise<Customer[]> {
    if (isDemoMode) return DemoAPI.getCustomers();

    console.log('📞 Fetching contacts from 1Tool API...');
    
    // Use contacts endpoint as the primary source
    const endpoints = [
      '/contacts?per_page=500',
      '/contacts?per_page=500&all=1',
      '/contacts?per_page=500&include_all=1'
    ];

    for (const endpoint of endpoints) {
      try {
        console.log(`🎯 Trying endpoint: ${endpoint}`);
        const response = await apiRequest(endpoint);
        const result = await response.json();

        const customers = Array.isArray(result.data) ? result.data : [];
        console.log(`✅ Fetched ${customers.length} customers from ${endpoint}`);

        if (customers.length > 0) {
          return customers.map((customer: any) => ({
            id: String(customer.id),
            name: customer.firma || customer.name || `${customer.vorname || ''} ${customer.name || ''}`.trim() || 'Unnamed Customer',
            firstName: customer.vorname || customer.firstName || undefined,
            lastName: customer.name || customer.lastName || undefined,
            email: customer.mail || customer.mail2 || customer.email || undefined,
            phone: customer.telefon || customer.handy || customer.phone || undefined,
            address:
              customer.address || (customer.strasse && customer.plz && customer.ort
                ? `${customer.strasse}, ${customer.plz} ${customer.ort}`
                : undefined),
            bnr: customer.bnr || customer.uid || customer.tax_number || customer.number || undefined,
            raw: customer,
          }));
        }
      } catch (error) {
        console.log(`❌ Endpoint ${endpoint} failed:`, error);
        continue;
      }
    }

    console.error('❌ All customer endpoints failed');
    return [];
  }

  // Get invoices using 1Tool API - GET /invoices with filters
  static async getInvoices(filters: InvoiceFilters = {}): Promise<Invoice[]> {
    if (isDemoMode) return DemoAPI.getInvoices(filters);

    console.log('📄 Fetching invoices from 1Tool API - GET /invoices...', filters);
    
    try {
      const params = new URLSearchParams();
      params.append('per_page', filters.per_page || '500'); // Get more invoices per page

      // Map filter parameters to 1Tool API format
      if (filters.customer_id) {
        params.append('customer_id', filters.customer_id);
        params.append('contact_id', filters.customer_id); // Try both formats
      }
      if (filters.contact_id) {
        params.append('filter[contact_id]', filters.contact_id);
        params.append('contact_id', filters.contact_id); // Try both formats
      }
      // Support fetching by customer_number (bnr) using exact filter key per curl spec
      if (filters.customer_number) {
        params.append('filter[customer_number]', String(filters.customer_number));
      }
      if (filters.status) {
        params.append('status', filters.status);
        params.append('is_paid', filters.status === 'paid' ? '1' : '0'); // Try both formats
      }
      if (filters.date_from) {
        params.append('date_from', filters.date_from);
        params.append('from_date', filters.date_from); // Try both formats
      }
      if (filters.date_to) {
        params.append('date_to', filters.date_to);
        params.append('to_date', filters.date_to); // Try both formats
      }
      if (filters.fields) {
        params.append('fields', filters.fields);
      }

      console.log('🔍 API request params:', params.toString());
      const response = await apiRequest(`/invoices?${params.toString()}`);
      const result = await response.json();
      
      console.log('📊 1Tool API invoices response:', {
        status: response.status,
        hasData: !!result.data,
        dataLength: Array.isArray(result.data) ? result.data.length : 'not array',
        response: result
      });

      const invoices = Array.isArray(result.data) ? result.data : [];
      const invoicesToProcess = invoices; // Do not filter to RE-; return all rows from API
      console.log(`🔍 Using all ${invoicesToProcess.length} invoices from API (no RE- filtering).`);

      return invoicesToProcess.map((inv: any) => {
        // Determine if this is a RE- invoice based on ID or parent_invoice_id
        // const isReInvoice = /^RE-\d+/.test(inv.id) || /^RE-\d+/.test(inv.parent_invoice_id);
        
        // Extract date from ID if it has RE-GS- prefix
        let extractedDate = '';
        if (inv.id && inv.id.includes('RE-GS-')) {
          extractedDate = extractDateFromId(inv.id);
        }
        
        // Format parent ID with RE prefix
        const formattedParentId = formatParentId(inv.parent_invoice_id || '');
        
        // Determine status: paid, open (unpaid), or cancelled
        const status = getInvoiceStatus(!!inv.is_paid, !!inv.is_cancelled);
        
        return {
          id: inv.id, // Keep original ID
          invoice_number: inv.customer_number || inv.id, // Invoice number
          date: extractedDate || String(inv.create_timestamp || ''), // Use extracted date or timestamp
          amount: Number(inv.total || 0), // Using total from schema
          status: status, // Using new status logic: paid/open/cancelled
          customer_id: String(inv.contact_id || ''), // Using contact_id from schema
          customer_name: inv.customer_text || undefined, // Using customer_text from schema
          description: inv.title || inv.comment || undefined, // Using title/comment from schema
          parent_invoice_id: formattedParentId, // Format parent ID with RE prefix
          is_paid: !!inv.is_paid, // Boolean for paid status
          total: Number(inv.total || 0), // Total amount
          total_netto: Number(inv.total_netto || 0), // Net total
          create_timestamp: inv.create_timestamp, // Creation timestamp
          raw: inv,
        };
      });
    } catch (error) {
      console.error('❌ Error fetching invoices from 1Tool API:', error);
      return [];
    }
  }

  // Convenience: fetch invoices by customer_number (bNR)
  static async getInvoicesByCustomerNumber(customerNumber: string, fields?: string): Promise<Invoice[]> {
    console.log(`📄 Fetching invoices by customer_number (bNR): ${customerNumber}`);
    return OneToolAPI.getInvoices({ customer_number: customerNumber, fields });
  }

  // Minimal, focused helper set for the new flow
  // 1) Fetch a single contact by ID
  static async getContactById(contactId: string): Promise<Customer | null> {
    if (isDemoMode) {
      const list = await DemoAPI.getCustomers();
      return list.find((c: any) => String(c.id) === String(contactId)) || null;
    }
    try {
      // Try direct contact endpoint
      const response = await apiRequest(`/contacts/${contactId}`);
      const result = await response.json();
      const c = result?.data;
      if (!c) return null;
      return {
        id: String(c.id),
        name: c.firma || c.name || `${c.vorname || ''} ${c.name || ''}`.trim() || 'Unnamed Customer',
        firstName: c.vorname || undefined,
        lastName: c.name || undefined,
        email: c.mail || c.mail2 || c.email || undefined,
        phone: c.telefon || c.handy || c.phone || undefined,
        address:
          c.address || (c.strasse && c.plz && c.ort ? `${c.strasse}, ${c.plz} ${c.ort}` : undefined),
        bnr: c.bnr || c.uid || c.tax_number || c.number || undefined,
        raw: c,
      };
    } catch (e) {
      console.error('❌ getContactById failed, trying list as fallback', e);
      try {
        const list = await OneToolAPI.getCustomers();
        return list.find((c: any) => String(c.id) === String(contactId)) || null;
      } catch {
        return null;
      }
    }
  }

  // 2) Find contact by bNR (customer_number) by scanning contacts list
  static async findContactByBNR(bnr: string): Promise<Customer | null> {
    const list = await OneToolAPI.getCustomers();
    return list.find((c: any) => String(c.bnr || '') === String(bnr)) || null;
  }

  // 3) Single call to resolve contact from search input, then fetch invoices via bNR
  static async getCustomerAndInvoicesBySearchId(idOrBnr: string, fields?: string): Promise<{ customer: Customer | null; invoices: Invoice[]; }>{
    // If user typed digits, it might be a bNR; try bNR first
    const isDigits = /^\d+$/.test(idOrBnr);
    let customer: Customer | null = null;
    if (isDigits) {
      customer = await OneToolAPI.findContactByBNR(idOrBnr);
      if (!customer) {
        customer = await OneToolAPI.getContactById(idOrBnr);
      }
    } else {
      customer = await OneToolAPI.getContactById(idOrBnr);
    }

    if (!customer || !customer.bnr) {
      return { customer: customer || null, invoices: [] };
    }

    const invoices = await OneToolAPI.getInvoicesByCustomerNumber(customer.bnr, fields);
    return { customer, invoices };
  }

  // 4) Enhanced method specifically for PDF generation - uses contact_id
  static async getCustomerInvoicesForPDF(customer: Customer, fields?: string): Promise<Invoice[]> {
    if (!customer.id) {
      console.warn('⚠️ Customer has no ID, cannot fetch invoices');
      return [];
    }

    console.log(`📄 Fetching invoices for PDF using customer contact_id: ${customer.id}`);
    const defaultFields = 'id,customer_number,total,create_timestamp,is_paid,title,contact_id,pay_date,total_netto,comment';
    return OneToolAPI.getInvoices({ contact_id: customer.id, fields: fields || defaultFields });
  }

  // 5) Get customer by ID for search functionality
  static async getCustomerById(customerId: string): Promise<Customer | null> {
    console.log(`🔍 Searching for customer with ID: ${customerId}`);
    
    if (isDemoMode) {
      const customers = await DemoAPI.getCustomers();
      return customers.find(c => String(c.id) === String(customerId)) || null;
    }

    try {
      // Try to get customer by ID
      const customer = await OneToolAPI.getContactById(customerId);
      if (customer) {
        console.log(`✅ Found customer: ${customer.name} (ID: ${customer.id})`);
        return customer;
      }
      
      // If not found by ID, try searching in the contacts list
      const allCustomers = await OneToolAPI.getCustomers();
      const foundCustomer = allCustomers.find(c => String(c.id) === String(customerId));
      
      if (foundCustomer) {
        console.log(`✅ Found customer in list: ${foundCustomer.name} (ID: ${foundCustomer.id})`);
        return foundCustomer;
      }
      
      console.log(`❌ Customer with ID ${customerId} not found`);
      return null;
    } catch (error) {
      console.error('❌ Error fetching customer by ID:', error);
      return null;
    }
  }

  // Test API connection with a specific contact ID
  static async testApiConnection(contactId: string): Promise<boolean> {
    try {
      console.log(`🧪 Testing API connection for contact ID: ${contactId}`);
      const endpoint = `/invoices?filter[contact_id]=${contactId}`;
      const response = await apiRequest(endpoint);
      const result = await response.json();
      
      console.log(`✅ API Test successful:`, {
        status: response.status,
        hasData: !!result.data,
        dataLength: Array.isArray(result.data) ? result.data.length : 'not array'
      });
      
      return response.ok;
    } catch (error) {
      console.error(`❌ API Test failed:`, error);
      return false;
    }
  }

  // Test API with fields parameter to get just invoice IDs
  static async testApiWithFields(contactId: string, fields: string = 'id'): Promise<string[]> {
    try {
      console.log(`🧪 Testing API with fields parameter for contact ID: ${contactId}`);
      const endpoint = `/invoices?filter[contact_id]=${contactId}&fields=${fields}`;
      const response = await apiRequest(endpoint);
      const result = await response.json();
      
      console.log(`✅ API Test with fields successful:`, {
        status: response.status,
        hasData: !!result.data,
        dataLength: Array.isArray(result.data) ? result.data.length : 'not array',
        sampleData: Array.isArray(result.data) && result.data.length > 0 ? result.data[0] : null
      });
      
      // Extract just the IDs if fields=id
      if (fields === 'id' && Array.isArray(result.data)) {
        const ids = result.data.map((item: any) => item.id).filter(Boolean);
        console.log(`📋 Invoice IDs found:`, ids);
        return ids;
      }
      
      return Array.isArray(result.data) ? result.data : [];
    } catch (error) {
      console.error(`❌ API Test with fields failed:`, error);
      return [];
    }
  }

  // Test the specific contact ID 44293 as mentioned in the user's request
  static async testContact44293(): Promise<void> {
    const contactId = '44293';
    console.log(`🧪 Testing API for contact ID: ${contactId}`);
    
    // Test with fields=id parameter
    const ids = await OneToolAPI.testApiWithFields(contactId, 'id');
    console.log(`📋 Invoice IDs for contact ${contactId}:`, ids);
    
    // Show the exact curl command
    const curlCommand = OneToolAPI.generateCurlCommandWithFields(contactId, 'id');
    console.log(`📋 Exact curl command to test:`);
    console.log(curlCommand);
  }

  // Generate the exact curl command for testing
  static generateCurlCommand(contactId: string): string {
    return `curl -X GET "https://my.1tool.com/suite/api/invoices?filter[contact_id]=${contactId}" \\
  -H "Authorization: Bearer ${API_KEY}" \\
  -H "Accept: application/json"`;
  }

  // Generate curl command by customer_number (bnr)
  static generateCurlCommandByCustomerNumber(customerNumber: string): string {
    return `curl -X GET "https://my.1tool.com/suite/api/invoices?filter[customer_number]=${customerNumber}" \\
  -H "Authorization: Bearer ${API_KEY}" \\
  -H "Accept: application/json"`;
  }

  // Generate curl command with fields parameter for testing
  static generateCurlCommandWithFields(contactId: string, fields: string = 'id'): string {
    return `curl -s -X GET "https://my.1tool.com/suite/api/invoices?filter[contact_id]=${contactId}&fields=${fields}" \\
  -H "Authorization: Bearer ${API_KEY}" \\
  -H "Accept: application/json" | jq '.data[].id'`;
  }

  // Generate curl for customer_number with fields
  static generateCurlByCustomerNumberWithFields(customerNumber: string, fields: string): string {
    return `curl -X GET "https://my.1tool.com/suite/api/invoices?filter[customer_number]=${customerNumber}&fields=${fields}" \\
  -H "Authorization: Bearer ${API_KEY}" \\
  -H "Accept: application/json"`;
  }

  // Get all invoices with items for a specific contact - using exact curl format
  static async getContactInvoicesWithItems(contactId: string, customerNumber?: string, customerEmail?: string): Promise<Invoice[]> {
    if (isDemoMode) return DemoAPI.getInvoices({ customer_id: contactId });

    try {
      console.log(`📄 Fetching invoices for customer ID: ${contactId}`);
      if (customerNumber) {
        console.log(`🎯 Using customer_number (bnr) filter: /invoices?filter[customer_number]=${customerNumber}`);
      } else {
        console.log(`🎯 Using contact_id filter: /invoices?filter[contact_id]=${contactId}`);
      }
      console.log(`🔑 Using API Key: ${API_KEY.substring(0, 20)}...`);
      
      // Prefer customer_number filter if provided, else fallback to contact_id
      const endpoint = customerNumber
        ? `/invoices?filter[customer_number]=${customerNumber}`
        : `/invoices?filter[contact_id]=${contactId}`;
      console.log(`🔗 Full API URL: ${API_BASE_URL}${endpoint}`);
      console.log(`📋 Request will be made with headers:`, {
        'Authorization': `Bearer ${API_KEY.substring(0, 20)}...`,
        'Accept': 'application/json'
      });
      
      // This is equivalent to the curl command:
      const curlCommand = customerNumber
        ? OneToolAPI.generateCurlCommandByCustomerNumber(customerNumber)
        : OneToolAPI.generateCurlCommand(contactId);
      console.log(`📋 Equivalent curl command:`);
      console.log(curlCommand);
      
      // Also show the curl command with fields parameter for testing
      const curlCommandWithFields = OneToolAPI.generateCurlCommandWithFields(contactId, 'id');
      console.log(`📋 Test curl command with fields=id:`);
      console.log(curlCommandWithFields);
      
      const response = await apiRequest(endpoint);
      const result = await response.json();
      
      console.log(`📊 API Response:`, {
        status: response.status,
        hasData: !!result.data,
        dataLength: Array.isArray(result.data) ? result.data.length : 'not array',
        sampleData: Array.isArray(result.data) && result.data.length > 0 ? result.data[0] : null
      });

      const invoices = Array.isArray(result.data) ? result.data : [];
      
      if (invoices.length === 0) {
        console.log(`❌ No invoices found for customer ID: ${contactId}`);
        return [];
      }

      console.log(`✅ Found ${invoices.length} invoices for customer ID: ${contactId}`);

      // Show sample of what we got from API
      if (invoices.length > 0) {
        console.log(`📋 Sample invoice data:`, {
          id: invoices[0].id,
          contact_id: invoices[0].contact_id,
          is_paid: invoices[0].is_paid,
          total: invoices[0].total,
          create_timestamp: invoices[0].create_timestamp
        });
      }

      // Filter invoices to only include those for the correct contact
      const contactFilteredInvoices = invoices.filter((inv: any) => {
        const invContactId = String(inv.contact_id || '');
        const matchesContactId = invContactId === String(contactId);
        
        if (!matchesContactId) {
          console.log(`❌ Invoice ${inv.id} does not belong to requested customer: contact_id=${invContactId}`);
        }
        
        return matchesContactId;
      });
      
      console.log(`🔍 Filtering results: ${contactFilteredInvoices.length} invoices belong to customer ${contactId} out of ${invoices.length} total invoices`);
      
      // If no invoices match the contact_id, try alternative filtering
      if (contactFilteredInvoices.length === 0 && invoices.length > 0) {
        console.log(`⚠️ No invoices match contact_id=${contactId}, trying alternative filtering...`);
        
        // Try filtering by customer_email if available
        if (customerEmail) {
          const emailFilteredInvoices = invoices.filter((inv: any) => {
            const invCustomerEmail = String(inv.customer_email || '');
            const matchesEmail = invCustomerEmail === String(customerEmail);
            
            if (matchesEmail) {
              console.log(`✅ Invoice ${inv.id} matches customer email: ${invCustomerEmail}`);
            }
            
            return matchesEmail;
          });
          
          if (emailFilteredInvoices.length > 0) {
            console.log(`📧 Found ${emailFilteredInvoices.length} invoices by email filter`);
            contactFilteredInvoices.push(...emailFilteredInvoices);
          }
        }
        
        // If still no results, show all invoices for debugging
        if (contactFilteredInvoices.length === 0) {
          console.log(`⚠️ No invoices found for customer ${contactId}, showing all invoices for debugging`);
          contactFilteredInvoices.push(...invoices.slice(0, 10)); // Show first 10 for debugging
        }
      }
      
      // Remove duplicates based on invoice ID
      const uniqueInvoices = contactFilteredInvoices.filter((invoice, index, self) => 
        index === self.findIndex(inv => inv.id === invoice.id)
      );
      
      console.log(`🔍 Deduplication: ${contactFilteredInvoices.length} invoices before, ${uniqueInvoices.length} invoices after removing duplicates`);
      
      if (contactFilteredInvoices.length !== uniqueInvoices.length) {
        console.log(`⚠️ Found ${contactFilteredInvoices.length - uniqueInvoices.length} duplicate invoices, removed them`);
      }

      // Process invoices - simplified approach
      const processedInvoices: Invoice[] = uniqueInvoices.map((invoice: any) => {
        // Extract date from ID if it has RE-GS- prefix
        let extractedDate = '';
        if (invoice.id && invoice.id.includes('RE-GS-')) {
          extractedDate = extractDateFromId(invoice.id);
        }
        
        // Determine status: paid, open (unpaid), or cancelled
        const status = getInvoiceStatus(!!invoice.is_paid, !!invoice.is_cancelled);
        
        console.log(`🔍 Processing invoice ${invoice.id}: is_paid=${invoice.is_paid}, status=${status}`);
        
        return {
          // Core fields
          id: invoice.id,
          contact_id: String(invoice.contact_id || ''),
          customer_number: invoice.customer_number,
          customer_email: invoice.customer_email,
          customer_text: invoice.customer_text,
          create_timestamp: invoice.create_timestamp,
          is_paid: !!invoice.is_paid,
          is_cancelled: !!invoice.is_cancelled,
          total: Number(invoice.total || 0),
          total_netto: Number(invoice.total_netto || 0),
          pay_date: invoice.pay_date,
          parent_invoice_id: invoice.parent_invoice_id,
          title: invoice.title,
          comment: invoice.comment,
          
          // Legacy fields for backward compatibility
          invoice_number: invoice.customer_number || invoice.id,
          date: extractedDate || String(invoice.create_timestamp || invoice.pay_date || ''),
          amount: Number(invoice.total || invoice.total_netto || 0),
          status: status,
          customer_id: String(invoice.contact_id || ''),
          customer_name: invoice.customer_text || undefined,
          description: invoice.title || invoice.comment || undefined,
          items: [],
          raw: invoice,
        };
      });

      console.log(`✅ Processed ${processedInvoices.length} invoices for customer ${contactId}`);
      
      // Show breakdown of paid vs unpaid invoices
      const paidInvoices = processedInvoices.filter(inv => inv.status === 'paid');
      const unpaidInvoices = processedInvoices.filter(inv => inv.status === 'open');
      
      console.log(`📊 Invoice breakdown:`);
      console.log(`  💰 Paid invoices: ${paidInvoices.length}`);
      console.log(`  💸 Unpaid invoices: ${unpaidInvoices.length}`);
      console.log(`  📄 Total invoices: ${processedInvoices.length}`);
      
      return processedInvoices;

    } catch (error) {
      console.error(`❌ 1Tool API error fetching invoices for contact ${contactId}:`, error);
      return [];
    }
  }

  // Get invoice items for a specific invoice
  static async getInvoiceItems(invoiceId: string): Promise<InvoiceItem[]> {
    try {
      console.log(`📋 Fetching invoice items for invoice: ${invoiceId}`);
      
      // Try different endpoints for invoice items using invoices_id field
      const itemEndpoints = [
        `/invoice_items?invoices_id=${invoiceId}`,
        `/invoice-items?invoices_id=${invoiceId}`,
        `/invoices/${invoiceId}/items`,
        `/invoices/${invoiceId}/invoice_items`
      ];

      for (const endpoint of itemEndpoints) {
        try {
          console.log(`🎯 Trying invoice items endpoint: ${endpoint}`);
          const response = await apiRequest(endpoint);
          const result = await response.json();
          
          const items = Array.isArray(result.data) ? result.data : [];
          
          if (items.length > 0) {
            console.log(`✅ Found ${items.length} invoice items with endpoint: ${endpoint}`);
            return items.map((item: any) => ({
              id: String(item.id),
              description: item.text || item.description || 'No description',
              quantity: Number(item.quantity || 1),
              unit_price: Number(item.price_per_unit || 0),
              total_price: Number((item.quantity || 1) * (item.price_per_unit || 0)),
              raw: item,
            }));
          }
        } catch (error) {
          console.log(`❌ Invoice items endpoint failed: ${endpoint}`, error);
          continue;
        }
      }

      console.log(`❌ No invoice items found for invoice: ${invoiceId}`);
      return [];
    } catch (error) {
      console.error(`❌ Error fetching invoice items for ${invoiceId}:`, error);
      return [];
    }
  }

  // Get all invoices (rechnungen) for a specific customer - correct 1Tool API implementation
  static async getCustomerInvoices(customerId: string): Promise<Invoice[]> {
    if (isDemoMode) return DemoAPI.getInvoices({ customer_id: customerId });

    try {
      console.log(`📄 1Tool API: Fetching invoices (rechnungen) for customer ID: ${customerId}`);

      const allInvoices: any[] = [];
      let page = 1;
      let hasMorePages = true;

      while (hasMorePages) {
        try {
          console.log(`📄 1Tool API: Fetching invoices page ${page} for customer ${customerId}...`);
          
          // Try different 1Tool API endpoints for invoices
          const invoiceEndpoints = [
            `/invoices?contact_id=${customerId}&page=${page}&per_page=200`,
            `/invoices?contact=${customerId}&page=${page}&per_page=200`,
            `/invoices?customer_id=${customerId}&page=${page}&per_page=200`,
            `/invoices?customer=${customerId}&page=${page}&per_page=200`
          ];

          let invoices: any[] = [];
          let successfulEndpoint = '';

          for (const endpoint of invoiceEndpoints) {
            try {
              console.log(`🎯 1Tool API invoice request: ${endpoint}`);
              const response = await apiRequest(endpoint);
              const result = await response.json();

              console.log(`📊 1Tool API Invoice Response from ${endpoint}:`, {
                status: response.status,
                hasData: !!result.data,
                dataLength: Array.isArray(result.data) ? result.data.length : 'not array',
                response: result
              });

              const foundInvoices = Array.isArray(result.data) ? result.data : [];
              
              if (foundInvoices.length > 0) {
                invoices = foundInvoices;
                successfulEndpoint = endpoint;
                console.log(`✅ 1Tool API: Found ${invoices.length} invoices with endpoint: ${endpoint}`);
                break;
              }
            } catch (error) {
              console.log(`❌ 1Tool API invoice endpoint failed: ${endpoint}`, error);
              continue;
            }
          }

          allInvoices.push(...invoices);

          console.log(`✅ Page ${page}: ${invoices.length} invoices found using ${successfulEndpoint}`);

          // Check pagination - use the meta from the last successful response
          let meta: any = {};
          try {
            // Try to get meta from the last successful response
            const response = await apiRequest(successfulEndpoint);
            const resultForMeta = await response.json();
            meta = resultForMeta?.meta || {};
          } catch (e) {
            meta = {};
          }
          const currentPage = meta.current_page || page;
          const lastPage = meta.last_page || 1;

          if (currentPage >= lastPage || invoices.length === 0) {
            hasMorePages = false;
            console.log(`🏁 Reached end of invoices for customer ${customerId}`);
          } else {
            page++;
          }

          // Safety break
          if (page > 100) {
            console.warn('⚠️ Safety break: Reached page 100 for invoices');
            hasMorePages = false;
          }

        } catch (pageError) {
          console.error(`❌ Error fetching invoices page ${page} for customer ${customerId}:`, pageError);
          page++;
          if (page > 5) {
            console.error('❌ Too many invoice page errors, stopping');
            hasMorePages = false;
          }
        }
      }

      console.log(`🎉 1Tool API: Total invoices found for customer ${customerId}: ${allInvoices.length}`);

      // Filter invoices to only include those that begin with "RE-" followed by digits
      // Check both the main ID and parent_invoice_id fields
      const reInvoices = allInvoices.filter((inv: any) => {
        const invoiceId = inv.id || '';
        const parentInvoiceId = inv.parent_invoice_id || '';
        const rePattern = /^RE-\d+/; // Pattern: RE- followed by one or more digits
        
        const idMatches = rePattern.test(invoiceId);
        const parentMatches = rePattern.test(parentInvoiceId);
        const matches = idMatches || parentMatches;
        
        if (matches) {
          console.log(`✅ RE- invoice found for customer ${customerId}: id=${invoiceId}, parent_invoice_id=${parentInvoiceId}`);
        }
        
        return matches;
      });

      console.log(`🔍 Filtered ${reInvoices.length} RE- invoices from ${allInvoices.length} total invoices for customer ${customerId}`);

      return reInvoices.map((inv: any) => {
        const invoiceId = inv.id || '';
        const parentInvoiceId = inv.parent_invoice_id || '';
        const rePattern = /^RE-\d+/;
        
        const isReInvoice = rePattern.test(invoiceId) || rePattern.test(parentInvoiceId);
        const prefix = isReInvoice ? '' : '';
        
        return {
          id: `${prefix}${inv.id}`, // Invoice ID with  - prefix if it's a RE- invoice
          invoice_number: `${prefix}${inv.customer_number || inv.id}`, // Invoice number with prefix
          date: String(inv.create_timestamp || inv.date || ''),
          amount: Number(inv.total || inv.total_netto || inv.amount || 0),
          status: getInvoiceStatus(!!inv.is_paid, !!inv.is_cancelled),
          customer_id: String(inv.contact_id || inv.customer_id || ''),
          customer_name: inv.customer_name || inv.customer_text || undefined,
          description: inv.title || inv.description || inv.comment || undefined,
          parent_invoice_id: inv.parent_invoice_id || undefined,
          is_paid: !!inv.is_paid,
          total: Number(inv.total || 0),
          total_netto: Number(inv.total_netto || 0),
          create_timestamp: inv.create_timestamp,
          raw: inv,
        };
      });

    } catch (error) {
      console.error(`❌ 1Tool API error fetching invoices for customer ${customerId}:`, error);
      return [];
    }
  }

  // Fetch all customers paginated
  static async getAllCustomersPaginated(): Promise<Customer[]> {
    if (isDemoMode) return DemoAPI.getCustomers();

    const allContacts: any[] = [];
    let page = 1;
    let hasMorePages = true;
    let totalFetched = 0;

    console.log('🔄 Starting to fetch all customers with pagination...');

    while (hasMorePages) {
      try {
        console.log(`📄 Fetching page ${page}...`);
        
        // Try different API endpoints to ensure we get all contacts
        const endpoints = [
          `/contacts?page=${page}&per_page=200`,
          `/contacts?page=${page}&per_page=200&all=1`,
          `/contacts?page=${page}&per_page=200&include_all=1`
        ];

        let contacts: any[] = [];
        let success = false;

        for (const endpoint of endpoints) {
          try {
            const response = await apiRequest(endpoint);
            const result = await response.json();

            console.log(`📊 Page ${page} response from ${endpoint}:`, {
              dataLength: Array.isArray(result.data) ? result.data.length : 0,
              meta: result.meta,
              hasData: !!result.data
            });

            const pageContacts = Array.isArray(result.data) ? result.data : [];
            
            if (pageContacts.length > 0) {
              contacts = pageContacts;
              success = true;
              console.log(`✅ Using endpoint: ${endpoint}`);
              break;
            }
          } catch (error) {
            console.log(`❌ Endpoint failed: ${endpoint}`, error);
            continue;
          }
        }

        if (!success) {
          console.error(`❌ All endpoints failed for page ${page}`);
          page++;
          if (page > 10) {
            console.error('❌ Too many page errors, stopping pagination');
            hasMorePages = false;
          }
          continue;
        }

        allContacts.push(...contacts);
        totalFetched += contacts.length;

        // Check if we have more pages
        try {
          const response = await apiRequest(`/contacts?page=${page}&per_page=200`);
          const result = await response.json();
          const meta = result.meta || {};
          const currentPage = meta.current_page || page;
          const lastPage = meta.last_page || 1;
          const total = meta.total || 0;

          console.log(`✅ Page ${page} completed: ${contacts.length} contacts (Total so far: ${totalFetched}/${total})`);

          // Break if we've reached the last page or if no more data
          if (currentPage >= lastPage || contacts.length === 0) {
            hasMorePages = false;
            console.log(`🏁 Reached end of pagination at page ${page}`);
          } else {
            page++;
          }
        } catch (metaError) {
          console.log('⚠️ Could not get pagination meta, continuing to next page');
          page++;
        }

        // Safety break to prevent infinite loops
        if (page > 1000) {
          console.warn('⚠️ Safety break: Reached page 1000, stopping pagination');
          hasMorePages = false;
        }

      } catch (error) {
        console.error(`❌ Error fetching page ${page}:`, error);
        page++;
        if (page > 10) {
          console.error('❌ Too many errors, stopping pagination');
          hasMorePages = false;
        }
      }
    }

    console.log(`🎉 Pagination completed! Total customers fetched: ${allContacts.length}`);

    return allContacts.map((contact: any) => ({
      id: String(contact.id),
      name: contact.firma || `${contact.vorname || ''} ${contact.name || ''}`.trim() || 'Unnamed Contact',
      firstName: contact.vorname || undefined,
      lastName: contact.name || undefined,
      email: contact.mail || contact.mail2 || undefined,
      phone: contact.telefon || contact.handy || undefined,
      address:
        contact.strasse && contact.plz && contact.ort
          ? `${contact.strasse}, ${contact.plz} ${contact.ort}`
          : undefined,
      bnr: contact.bnr || contact.uid || contact.tax_number || undefined,
      raw: contact,
    }));
  }

  // Fetch all invoices paginated
  static async getAllInvoicesPaginated(): Promise<Invoice[]> {
    if (isDemoMode) return DemoAPI.getInvoices();

    const allInvoices: any[] = [];
    let page = 1;
    let lastPage = 1;

    do {
      const response = await apiRequest(`/invoices?page=${page}&per_page=50`);
      const result = await response.json();

      const invoices = Array.isArray(result.data) ? result.data : [];
      allInvoices.push(...invoices);

      lastPage = result.meta?.last_page || 1;
      page++;
      
      // Add delay to prevent rate limiting (429 errors)
      if (page <= lastPage) {
        console.log('⏳ Adding delay to prevent rate limiting for invoices...');
        await new Promise(resolve => setTimeout(resolve, 500)); // 0.5 second delay
      }
    } while (page <= lastPage);

    // Filter invoices to only include those that begin with "RE-" followed by digits
    const reInvoices = allInvoices.filter((inv: any) => {
      const invoiceNumber = inv.invoice_number || inv.number || inv.id || '';
      const rePattern = /^RE-\d+/; // Pattern: RE- followed by one or more digits
      const matches = rePattern.test(invoiceNumber);
      
      if (matches) {
        console.log(`✅ RE- invoice found: ${invoiceNumber}`);
      }
      
      return matches;
    });

    console.log(`🔍 Filtered ${reInvoices.length} RE- invoices from ${allInvoices.length} total invoices`);

    return reInvoices.map((inv: any) => ({
      id: ` ${inv.id}`, // Invoice ID starts with  -
      invoice_number: `${inv.customer_number || inv.id}`, // Invoice number also starts with  -
      date: String(inv.create_timestamp || ''),
      amount: Number(inv.total || inv.total_netto || 0),
      status: getInvoiceStatus(!!inv.is_paid, !!inv.is_cancelled),
      customer_id: String(inv.contact_id || ''),
      customer_name: inv.customer_text || undefined,
      description: inv.title || inv.comment || undefined,
      raw: inv,
    }));
  }

  // Get ALL customers with their invoice statistics
  static async getAllCustomersWithInvoiceStats(): Promise<CustomerWithStats[]> {
    if (isDemoMode) return DemoAPI.getCustomersWithInvoices();

    try {
      console.log('🌐 Fetching all customers and invoices...');

      // Fetch all customers and all invoices in parallel
      const [allCustomers, allInvoices] = await Promise.all([
        this.getAllCustomersPaginated(),
        this.getAllInvoicesPaginated(),
      ]);

      console.log(`📊 Processing ${allCustomers.length} customers and ${allInvoices.length} invoices...`);

      // Create a map of customer_id -> invoice stats
      const customerStatsMap = new Map<
        string,
        {
          invoiceCount: number;
          paidCount: number;
          unpaidCount: number;
          totalAmount: number;
          lastInvoiceDate?: string;
        }
      >();

      // Aggregate invoice data by customer
      allInvoices.forEach((invoice) => {
        const customerId = invoice.customer_id;
        if (!customerStatsMap.has(customerId)) {
          customerStatsMap.set(customerId, {
            invoiceCount: 0,
            paidCount: 0,
            unpaidCount: 0,
            totalAmount: 0,
            lastInvoiceDate: undefined,
          });
        }

        const stats = customerStatsMap.get(customerId)!;
        stats.invoiceCount++;
        if (invoice.status === 'paid') {
          stats.paidCount++;
        } else {
          stats.unpaidCount++;
        }
        stats.totalAmount += invoice.amount || 0;

        if (!stats.lastInvoiceDate || new Date(invoice.date) > new Date(stats.lastInvoiceDate)) {
          stats.lastInvoiceDate = invoice.date;
        }
      });

      // Combine customers with their stats
      const customersWithStats: CustomerWithStats[] = allCustomers.map((customer) => {
        const stats = customerStatsMap.get(customer.id) || {
          invoiceCount: 0,
          paidCount: 0,
          unpaidCount: 0,
          totalAmount: 0,
          lastInvoiceDate: undefined,
        };

        return {
          ...customer,
          ...stats,
        };
      });

      // Filter to only customers with invoices
      const customersWithInvoices = customersWithStats.filter((c) => c.invoiceCount > 0);

      console.log(`✅ Processed ${customersWithInvoices.length} customers with invoices`);
      return customersWithInvoices;
    } catch (error) {
      console.error('❌ Error fetching customers with invoice stats:', error);
      return DemoAPI.getCustomersWithInvoices();
    }
  }

  // Get customers that have invoices (alias for getAllCustomersWithInvoiceStats)
  static async getCustomersWithInvoices(): Promise<CustomerWithStats[]> {
    return this.getAllCustomersWithInvoiceStats();
  }

  // Get ALL customers - simple method that fetches everything
  static async getAllCustomers(): Promise<Customer[]> {
    if (isDemoMode) return DemoAPI.getCustomers();
    
    console.log('🌐 Fetching ALL customers from 1Tool API...');
    return await this.getAllCustomersPaginated();
  }

  // Fetch ALL contacts without any filtering or contact groups
  static async fetchAllContactsUnfiltered(): Promise<Customer[]> {
    if (isDemoMode) return DemoAPI.getCustomers();
    
    console.log('🌐 Fetching ALL contacts without any filtering...');
    
    const allContacts: any[] = [];
    let page = 1;
    let hasMorePages = true;
    let totalFetched = 0;

    try {
      while (hasMorePages) {
        console.log(`📄 Fetching page ${page}...`);
        
        // Try different API endpoints to get all contacts (reduced page size to prevent rate limiting)
        const endpoints = [
          `/contacts?page=${page}&per_page=50`,
          `/contacts?page=${page}&per_page=50&all=1`,
          `/contacts?page=${page}&per_page=50&include_all=1`,
          `/contacts?page=${page}&per_page=50&no_filter=1`
        ];

        let pageContacts: any[] = [];
        let success = false;

        for (const endpoint of endpoints) {
          try {
            console.log(`🎯 Trying endpoint: ${endpoint}`);
            const response = await apiRequest(endpoint);
            const result = await response.json();

            const contacts = Array.isArray(result.data) ? result.data : [];
            
            if (contacts.length > 0) {
              console.log(`✅ Found ${contacts.length} contacts with endpoint: ${endpoint}`);
              pageContacts = contacts;
              success = true;
              break;
            }
          } catch (error: any) {
            console.log(`❌ Endpoint failed: ${endpoint}`, error);
            
            // Handle rate limiting specifically
            if (error.message && error.message.includes('429')) {
              console.log('🚫 Rate limit hit, waiting longer before retry...');
              await new Promise(resolve => setTimeout(resolve, 5000)); // 5 second delay for rate limit
            }
            continue;
          }
        }

        if (!success || pageContacts.length === 0) {
          console.log(`⚠️ No contacts found on page ${page}, stopping pagination`);
          hasMorePages = false;
          break;
        }

        allContacts.push(...pageContacts);
        totalFetched += pageContacts.length;

        console.log(`✅ Page ${page} completed: ${pageContacts.length} contacts (Total so far: ${totalFetched})`);

        // Add delay to prevent rate limiting (429 errors)
        console.log('⏳ Adding delay to prevent rate limiting...');
        await new Promise(resolve => setTimeout(resolve, 1000)); // 1 second delay

        // Check pagination info
        try {
          const response = await apiRequest(`/contacts?page=${page}&per_page=50`);
          const result = await response.json();
          const meta = result.meta || {};
          const currentPage = meta.current_page || page;
          const lastPage = meta.last_page || 1;

          if (currentPage >= lastPage) {
            console.log(`🏁 Reached last page (${lastPage}), stopping pagination`);
            hasMorePages = false;
          } else {
            page++;
          }
        } catch (error) {
          console.log('⚠️ Could not get pagination info, continuing to next page');
          page++;
        }

        // Safety break
        if (page > 1000) {
          console.warn('⚠️ Safety break: Reached page 1000, stopping pagination');
          hasMorePages = false;
        }
      }

      console.log(`🎉 Successfully fetched ${allContacts.length} contacts total`);

      // Convert to Customer format
      const customers: Customer[] = allContacts.map((contact: any) => ({
        id: String(contact.id),
        name: contact.firma || `${contact.vorname || ''} ${contact.name || ''}`.trim() || 'Unnamed Contact',
        firstName: contact.vorname || undefined,
        lastName: contact.name || undefined,
        email: contact.mail || contact.mail2 || undefined,
        phone: contact.telefon || contact.handy || undefined,
        address:
          contact.strasse && contact.plz && contact.ort
            ? `${contact.strasse}, ${contact.plz} ${contact.ort}`
            : undefined,
        bnr: contact.bnr || contact.uid || contact.tax_number || undefined,
        raw: contact,
      }));

      console.log(`✅ Converted to ${customers.length} customer objects`);
      
      // Cache the contacts for local searching
      ContactCache.setContacts(customers);
      
      return customers;

    } catch (error) {
      console.error('❌ Error fetching all contacts:', error);
      throw error;
    }
  }

  // Search customers by specific field (name, email, etc.)
  static async searchCustomersByField(field: 'name' | 'email' | 'phone' | 'bnr' | 'id' | 'firstName' | 'lastName', value: string): Promise<Customer[]> {
    if (isDemoMode) return DemoAPI.searchCustomers(value);

    try {
      console.log(`🔍 Searching customers by ${field}: "${value}"`);
      
      if (!value || value.length < 2) {
        console.log('📋 Search value too short');
        return [];
      }

      // Map field names to multiple possible customer table field names
      const fieldMapping: Record<string, string[]> = {
        'name': ['firma', 'vorname', 'name', 'firstName', 'lastName', 'customerName'], // Multiple name fields
        'firstName': ['vorname', 'firstName'], // First name fields
        'lastName': ['name', 'lastName'], // Last name fields
        'email': ['mail', 'mail2', 'email'], // Email fields
        'phone': ['telefon', 'handy', 'phone'], // Phone fields
        'bnr': ['bnr', 'uid', 'tax_number', 'number', 'customerNumber'], // BNR/number fields
        'id': ['id'] // ID field
      };

      const searchFields = fieldMapping[field] || [field];
      let allResults: Customer[] = [];

      // Try searching with each field name
      for (const searchField of searchFields) {
        try {
          console.log(`🎯 Searching customers by field: ${searchField}`);
          
          // Try multiple endpoints for customer search
          const searchEndpoints = [
            `/customers?${searchField}=${encodeURIComponent(value)}&per_page=500`,
            `/kunden?${searchField}=${encodeURIComponent(value)}&per_page=500`,
            `/contacts?${searchField}=${encodeURIComponent(value)}&per_page=500`,
            `/clients?${searchField}=${encodeURIComponent(value)}&per_page=500`
          ];

          for (const searchEndpoint of searchEndpoints) {
            try {
              console.log(`🔍 Trying search endpoint: ${searchEndpoint}`);
              const response = await apiRequest(searchEndpoint);
              const result = await response.json();
              const customers = Array.isArray(result.data) ? result.data : [];
              
              if (customers.length > 0) {
                console.log(`✅ Found ${customers.length} customers with field ${searchField} from ${searchEndpoint}`);
                
                const mappedCustomers: Customer[] = customers.map((customer: any) => ({
                  id: String(customer.id),
                  name: customer.firma || customer.name || `${customer.vorname || ''} ${customer.name || ''}`.trim() || 'Unnamed Customer',
                  firstName: customer.vorname || customer.firstName || undefined,
                  lastName: customer.name || customer.lastName || undefined,
                  email: customer.mail || customer.mail2 || customer.email || undefined,
                  phone: customer.telefon || customer.handy || customer.phone || undefined,
                  address:
                    customer.address || (customer.strasse && customer.plz && customer.ort
                      ? `${customer.strasse}, ${customer.plz} ${customer.ort}`
                      : undefined),
                  bnr: customer.bnr || customer.uid || customer.tax_number || customer.number || undefined,
                  raw: customer,
                }));

                allResults.push(...mappedCustomers);
                break; // Stop trying other endpoints once we find results
              }
            } catch (endpointError) {
              console.log(`❌ Search endpoint failed: ${searchEndpoint}`, endpointError);
              continue;
            }
          }
        } catch (searchError) {
          console.log(`❌ Search failed for field ${searchField}:`, searchError);
          continue;
        }
      }

      // Remove duplicates based on ID
      const uniqueResults = allResults.filter((customer, index, self) => 
        index === self.findIndex(c => c.id === customer.id)
      );

      console.log(`✅ Field search completed: ${uniqueResults.length} unique results for ${field}="${value}"`);
      return uniqueResults;
    } catch (error) {
      console.error(`❌ Error searching customers by ${field}:`, error);
      return [];
    }
  }

  // Comprehensive search method for all fields (name, firstname, email, phone, BNR, ID)
  static async searchCustomersComprehensive(query: string): Promise<Customer[]> {
    if (isDemoMode) return DemoAPI.searchCustomers(query);

    try {
      console.log(`🔍 Comprehensive search for: "${query}"`);
      
      if (!query || query.length < 2) {
        console.log('📋 Search query too short');
        return [];
      }

      // First try to search in cached contacts
      const cachedContacts = ContactCache.getContacts();
      if (cachedContacts && cachedContacts.length > 0) {
        console.log(`📂 Searching in ${cachedContacts.length} cached contacts`);
        return this.searchInCachedContacts(cachedContacts, query);
      }

      // If no cache, try API search
      console.log('⚠️ No cached contacts found, trying API search...');
      const searchFields: Array<'name' | 'email' | 'phone' | 'bnr' | 'id' | 'firstName' | 'lastName'> = [
        'name', 'firstName', 'lastName', 'email', 'phone', 'bnr', 'id'
      ];

      const searchPromises = searchFields.map(field => 
        this.searchCustomersByField(field, query).catch(error => {
          console.log(`❌ Search failed for field ${field}:`, error);
          return [];
        })
      );

      const searchResults = await Promise.all(searchPromises);
      const allResults: Customer[] = [];

      searchResults.forEach((results, index) => {
        const field = searchFields[index];
        console.log(`📊 ${field} search found ${results.length} results`);
        allResults.push(...results);
      });

      // Remove duplicates based on ID
      const uniqueResults = allResults.filter((customer, index, self) => 
        index === self.findIndex(c => c.id === customer.id)
      );

      console.log(`🎉 Comprehensive search completed: ${uniqueResults.length} unique results for "${query}"`);
      return uniqueResults;
    } catch (error) {
      console.error('❌ Comprehensive search failed:', error);
      return [];
    }
  }

  // Search in cached contacts locally
  static searchInCachedContacts(contacts: Customer[], query: string): Customer[] {
    console.log(`🔍 Searching locally in ${contacts.length} cached contacts for: "${query}"`);
    
    const searchTerms = query.toLowerCase().split(' ').filter(Boolean);
    
    const results = contacts.filter(customer => {
      // Create searchable text from all fields
      const searchableText = [
        customer.name || '',
        customer.firstName || '',
        customer.lastName || '',
        customer.email || '',
        customer.phone || '',
        customer.id || '',
        customer.bnr || '',
        customer.address || ''
      ].join(' ').toLowerCase();
      
      // Check if any search term matches
      return searchTerms.some(term => searchableText.includes(term));
    });

    console.log(`✅ Local search found ${results.length} matching contacts`);
    return results;
  }

  // Get cached contacts count and info
  static getCachedContactsInfo(): { count: number; age: string } | null {
    return ContactCache.getCacheInfo();
  }

  // Clear cached contacts
  static clearCachedContacts(): void {
    ContactCache.clearCache();
  }

  // Test search functionality with cached data
  static testCachedSearch(testQuery: string = 'mark.griesson'): Promise<{
    hasCache: boolean;
    cacheCount: number;
    searchResults: number;
    sampleResults: Customer[];
  }> {
    return new Promise((resolve) => {
      try {
        const cachedContacts = ContactCache.getContacts();
        const hasCache = cachedContacts !== null;
        const cacheCount = cachedContacts?.length || 0;
        
        let searchResults: Customer[] = [];
        if (hasCache && cachedContacts) {
          searchResults = this.searchInCachedContacts(cachedContacts, testQuery);
        }
        
        resolve({
          hasCache,
          cacheCount,
          searchResults: searchResults.length,
          sampleResults: searchResults.slice(0, 3)
        });
      } catch (error) {
        console.error('❌ Test cached search failed:', error);
        resolve({
          hasCache: false,
          cacheCount: 0,
          searchResults: 0,
          sampleResults: []
        });
      }
    });
  }

  // Test search with 73,000 contacts
  static async testSearchWithAllContacts(): Promise<{
    totalContacts: number;
    searchResults: number;
    sampleResults: Customer[];
  }> {
    try {
      console.log('🧪 Testing search with all 73,000 contacts...');
      
      // First fetch all contacts to cache them
      const allContacts = await this.fetchAllContactsUnfiltered();
      console.log(`📊 Fetched ${allContacts.length} total contacts`);
      
      // Test search with a common query
      const searchResults = await this.searchCustomersByAPIQuery('mark.griesson');
      console.log(`🔍 Search results: ${searchResults.length} contacts found`);
      
      return {
        totalContacts: allContacts.length,
        searchResults: searchResults.length,
        sampleResults: searchResults.slice(0, 3)
      };
    } catch (error) {
      console.error('❌ Test failed:', error);
      return {
        totalContacts: 0,
        searchResults: 0,
        sampleResults: []
      };
    }
  }

  // SQL-like search: SELECT * FROM Contact WHERE email = "email"
  static async selectContactsByEmail(email: string): Promise<Customer[]> {
    if (isDemoMode) return DemoAPI.searchCustomers(email);

    try {
      console.log(`🗃️ SQL Query: SELECT * FROM Contact WHERE email = "${email}"`);
      console.log(`📧 Executing email search for: "${email}"`);
      
      if (!email || email.length < 3) {
        console.log('📋 Email too short for SQL query');
        return [];
      }

      // SQL-like API search - try different WHERE clause equivalents
      const sqlEndpoints = [
        `/contacts?mail=${encodeURIComponent(email)}&per_page=500`,
        `/contacts?email=${encodeURIComponent(email)}&per_page=500`,
        `/contacts?mail2=${encodeURIComponent(email)}&per_page=500`,
        `/contacts?search=${encodeURIComponent(email)}&per_page=500`,
        `/contacts?filter[mail]=${encodeURIComponent(email)}&per_page=500`,
        `/contacts?filter[email]=${encodeURIComponent(email)}&per_page=500`,
        `/contacts?where[mail]=${encodeURIComponent(email)}&per_page=500`,
        `/contacts?where[email]=${encodeURIComponent(email)}&per_page=500`
      ];

      let foundContacts: any[] = [];

      for (const endpoint of sqlEndpoints) {
        try {
          console.log(`🎯 Executing SQL endpoint: ${endpoint}`);
          const response = await apiRequest(endpoint);
          const result = await response.json();
          
          console.log(`📊 SQL Query Result from ${endpoint}:`, {
            status: response.status,
            hasData: !!result.data,
            dataLength: Array.isArray(result.data) ? result.data.length : 'not array',
            fullResponse: result
          });

          const contacts = Array.isArray(result.data) ? result.data : [];
          
          if (contacts.length > 0) {
            console.log(`✅ SQL Query found ${contacts.length} contacts with endpoint: ${endpoint}`);
            foundContacts = contacts;
            break;
          }
        } catch (error) {
          console.log(`❌ SQL endpoint failed: ${endpoint}`, error);
          continue;
        }
      }

      if (foundContacts.length === 0) {
        console.log('❌ SQL Query: No contacts found WHERE email = "' + email + '"');
        return [];
      }

      // Convert API response to Customer format (SELECT * results)
      const customers: Customer[] = foundContacts.map((contact: any) => {
        console.log(`📋 SELECT * result:`, {
          id: contact.id,
          email: contact.mail || contact.mail2,
          name: contact.firma || `${contact.vorname || ''} ${contact.name || ''}`.trim(),
          allFields: contact
        });
        
        return {
          id: String(contact.id),
          name: contact.firma || `${contact.vorname || ''} ${contact.name || ''}`.trim() || 'Unnamed Contact',
          firstName: contact.vorname || undefined,
          lastName: contact.name || undefined,
          email: contact.mail || contact.mail2 || undefined,
          phone: contact.telefon || contact.handy || undefined,
          address:
            contact.strasse && contact.plz && contact.ort
              ? `${contact.strasse}, ${contact.plz} ${contact.ort}`
              : undefined,
          bnr: contact.bnr || contact.uid || contact.tax_number || undefined,
          raw: contact, // All fields from SELECT *
        };
      });

      console.log(`🎉 SQL Query completed: SELECT * FROM Contact WHERE email = "${email}" returned ${customers.length} records`);
      return customers;

    } catch (error) {
      console.error('❌ SQL Query error:', error);
      return [];
    }
  }

  // SQL-like search: SELECT * FROM Contact WHERE id = "id"
  static async selectContactById(id: string): Promise<Customer[]> {
    if (isDemoMode) return DemoAPI.searchCustomers(id);

    try {
      console.log(`🗃️ SQL Query: SELECT * FROM Contact WHERE id = "${id}"`);
      console.log(`🆔 Executing ID search for: "${id}"`);
      
      if (!id || id.length < 1) {
        console.log('📋 ID too short for SQL query');
        return [];
      }

      // SQL-like API search - try different WHERE clause equivalents for ID
      const sqlEndpoints = [
        `/contacts/${id}`,
        `/contacts?id=${encodeURIComponent(id)}&per_page=500`,
        `/contacts?contact_id=${encodeURIComponent(id)}&per_page=500`,
        `/contacts?filter[id]=${encodeURIComponent(id)}&per_page=500`,
        `/contacts?where[id]=${encodeURIComponent(id)}&per_page=500`,
        `/contacts?search=${encodeURIComponent(id)}&per_page=500`
      ];

      let foundContacts: any[] = [];

      for (const endpoint of sqlEndpoints) {
        try {
          console.log(`🎯 Executing SQL endpoint: ${endpoint}`);
          const response = await apiRequest(endpoint);
          const result = await response.json();
          
          console.log(`📊 SQL Query Result from ${endpoint}:`, {
            status: response.status,
            hasData: !!result.data,
            dataLength: Array.isArray(result.data) ? result.data.length : 'not array',
            fullResponse: result
          });

          // Handle different response formats
          let contacts: any[] = [];
          
          if (Array.isArray(result.data)) {
            contacts = result.data;
          } else if (result.data && typeof result.data === 'object') {
            // Single contact object
            contacts = [result.data];
          } else if (result && typeof result === 'object' && result.id) {
            // Direct contact object
            contacts = [result];
          }
          
          if (contacts.length > 0) {
            console.log(`✅ SQL Query found ${contacts.length} contacts with endpoint: ${endpoint}`);
            foundContacts = contacts;
            break;
          }
        } catch (error) {
          console.log(`❌ SQL endpoint failed: ${endpoint}`, error);
          continue;
        }
      }

      if (foundContacts.length === 0) {
        console.log('❌ SQL Query: No contacts found WHERE id = "' + id + '"');
        return [];
      }

      // Convert API response to Customer format (SELECT * results)
      const customers: Customer[] = foundContacts.map((contact: any) => {
        console.log(`📋 SELECT * result for ID ${id}:`, {
          id: contact.id,
          email: contact.mail || contact.mail2,
          name: contact.firma || `${contact.vorname || ''} ${contact.name || ''}`.trim(),
          allFields: contact
        });
        
        return {
          id: String(contact.id),
          name: contact.firma || `${contact.vorname || ''} ${contact.name || ''}`.trim() || 'Unnamed Contact',
          firstName: contact.vorname || undefined,
          lastName: contact.name || undefined,
          email: contact.mail || contact.mail2 || undefined,
          phone: contact.telefon || contact.handy || undefined,
          address:
            contact.strasse && contact.plz && contact.ort
              ? `${contact.strasse}, ${contact.plz} ${contact.ort}`
              : undefined,
          bnr: contact.bnr || contact.uid || contact.tax_number || undefined,
          raw: contact, // All fields from SELECT *
        };
      });

      console.log(`🎉 SQL Query completed: SELECT * FROM Contact WHERE id = "${id}" returned ${customers.length} records`);
      return customers;

    } catch (error) {
      console.error('❌ SQL Query error:', error);
      return [];
    }
  }

  // Direct 1Tool API search by email - correct implementation
  static async findContactsByEmail(email: string): Promise<Customer[]> {
    if (isDemoMode) return DemoAPI.searchCustomers(email);

    try {
      console.log(`📧 1Tool API: Searching contacts by email: "${email}"`);
      
      if (!email || email.length < 3) {
        console.log('📋 Email too short');
        return [];
      }

      // Try multiple endpoints for email search to find the right customer table
      const apiEndpoints = [
        `/customers?mail=${encodeURIComponent(email)}`,
        `/customers?email=${encodeURIComponent(email)}`,
        `/kunden?mail=${encodeURIComponent(email)}`,
        `/kunden?email=${encodeURIComponent(email)}`,
        `/contacts?mail=${encodeURIComponent(email)}`,
        `/contacts?mail2=${encodeURIComponent(email)}`,
        `/clients?mail=${encodeURIComponent(email)}`,
        `/clients?email=${encodeURIComponent(email)}`,
        `/customers?search=${encodeURIComponent(email)}`,
        `/kunden?search=${encodeURIComponent(email)}`,
        `/contacts?search=${encodeURIComponent(email)}`
      ];

      let foundContacts: any[] = [];
      let successfulEndpoint = '';

      for (const endpoint of apiEndpoints) {
        try {
          console.log(`🎯 1Tool API request: ${endpoint}`);
          const response = await apiRequest(endpoint);
          const result = await response.json();
          
          console.log(`📊 1Tool API Response from ${endpoint}:`, {
            status: response.status,
            hasData: !!result.data,
            dataLength: Array.isArray(result.data) ? result.data.length : 'not array',
            response: result
          });

          const contacts = Array.isArray(result.data) ? result.data : [];
          
          if (contacts.length > 0) {
            console.log(`✅ 1Tool API found ${contacts.length} contacts with endpoint: ${endpoint}`);
            foundContacts = contacts;
            successfulEndpoint = endpoint;
            break;
          }
        } catch (error) {
          console.log(`❌ 1Tool API endpoint failed: ${endpoint}`, error);
          continue;
        }
      }

      if (foundContacts.length === 0) {
        console.log(`❌ 1Tool API: No contacts found for email "${email}"`);
        return [];
      }

      // Convert 1Tool API response to Customer format using Contact schema
      const customers: Customer[] = foundContacts.map((contact: any) => {
        console.log(`📋 1Tool Contact Data:`, {
          id: contact.id,
          email: contact.mail || contact.mail2,
          name: contact.firma || `${contact.vorname || ''} ${contact.name || ''}`.trim(),
          allFields: contact
        });
        
        return {
          id: String(contact.id),
          name: contact.firma || `${contact.vorname || ''} ${contact.name || ''}`.trim() || 'Unnamed Contact',
          firstName: contact.vorname || undefined,
          lastName: contact.name || undefined,
          email: contact.mail || contact.mail2 || undefined,
          phone: contact.telefon || contact.handy || undefined,
          address:
            contact.strasse && contact.plz && contact.ort
              ? `${contact.strasse}, ${contact.plz} ${contact.ort}`
              : undefined,
          bnr: contact.bnr || contact.uid || contact.tax_number || undefined,
          raw: contact,
        };
      });

      console.log(`🎉 1Tool API: Found ${customers.length} contacts for email "${email}" using ${successfulEndpoint}`);
      return customers;

    } catch (error) {
      console.error('❌ 1Tool API email search error:', error);
      return [];
    }
  }

  // Search customers by email - direct API call for specific email
  static async searchCustomersByEmail(email: string): Promise<Customer[]> {
    // Use the correct 1Tool API method
    return this.findContactsByEmail(email);
  }

  // Simple search customers by query - searches in cached data first, then API
  static async searchCustomersByAPIQuery(query: string): Promise<Customer[]> {
    if (isDemoMode) return DemoAPI.searchCustomers(query);

    try {
      console.log(`🔍 Searching for: "${query}"`);
      
      if (!query || query.length < 1) {
        console.log('📋 Query too short');
        return [];
      }

      // Check if query looks like an email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailRegex.test(query)) {
        console.log('📧 Query is an email, using email-specific search');
        return await this.searchCustomersByEmail(query);
      }

      // Check if query looks like an ID (numeric)
      const idRegex = /^\d+$/;
      if (idRegex.test(query)) {
        console.log('🆔 Query is an ID, using ID-specific search');
        return await this.selectContactById(query);
      }

      // First try to search in cached contacts (if available)
      const cachedContacts = ContactCache.getContacts();
      if (cachedContacts && cachedContacts.length > 0) {
        console.log(`📂 Searching in ${cachedContacts.length} cached contacts`);
        const cachedResults = this.searchInCachedContacts(cachedContacts, query);
        if (cachedResults.length > 0) {
          console.log(`✅ Found ${cachedResults.length} contacts in cache`);
          return cachedResults;
        }
      }

      // If no cached results, try API search with simple parameters
      console.log('🌐 No cached results, trying API search...');
      
      // Simple API search - just try basic search parameter
      try {
        const response = await apiRequest(`/contacts?search=${encodeURIComponent(query)}&per_page=500`);
        const result = await response.json();
        
        console.log(`📊 API Response:`, {
          status: response.status,
          hasData: !!result.data,
          dataLength: Array.isArray(result.data) ? result.data.length : 'not array',
          fullResponse: result
        });

        const contacts = Array.isArray(result.data) ? result.data : [];
        
        if (contacts.length > 0) {
          console.log(`✅ API found ${contacts.length} contacts`);
          
          // Convert to Customer format
          const customers: Customer[] = contacts.map((contact: any) => ({
            id: String(contact.id),
            name: contact.firma || `${contact.vorname || ''} ${contact.name || ''}`.trim() || 'Unnamed Contact',
            firstName: contact.vorname || undefined,
            lastName: contact.name || undefined,
            email: contact.mail || contact.mail2 || undefined,
            phone: contact.telefon || contact.handy || undefined,
            address:
              contact.strasse && contact.plz && contact.ort
                ? `${contact.strasse}, ${contact.plz} ${contact.ort}`
                : undefined,
            bnr: contact.bnr || contact.uid || contact.tax_number || undefined,
            raw: contact,
          }));

          return customers;
        }
      } catch (apiError) {
        console.log('❌ API search failed:', apiError);
      }

      console.log('❌ No contacts found');
      return [];

    } catch (error) {
      console.error('❌ Search error:', error);
      return [];
    }
  }

  // Search customers and return with their invoice data - optimized for ID search
  static async searchCustomers(query: string): Promise<Customer[]> {
    if (isDemoMode) return DemoAPI.searchCustomers(query);

    try {
      console.log(`🔍 Searching customers: "${query}"`);
      
      // If query is empty, return empty array
      if (query.length === 0) {
        console.log('📋 Query is empty, returning empty results...');
        return [];
      }

      let searchResults: Customer[] = [];

      // Check if query looks like an ID (numeric) - PRIORITY 1
      if (/^\d+$/.test(query)) {
        console.log('🆔 Searching by numeric ID...');
        searchResults = await this.searchContactsById(query);
      }
      // Check if query looks like an email - PRIORITY 2
      else if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(query)) {
        console.log('📧 Searching by email...');
        searchResults = await this.searchContactsByEmail(query);
      }
      // Check if query looks like a bNR (alphanumeric with specific pattern) - PRIORITY 3
      else if (/^[A-Za-z0-9\-_]+$/.test(query) && query.length >= 3) {
        console.log('🏢 Searching by business number...');
        searchResults = await this.searchContactsByBNR(query);
      }
      // Otherwise search by name - PRIORITY 4
      else {
        console.log('👤 Searching by name...');
        searchResults = await this.searchContactsByName(query);
      }

      console.log(`✅ Found ${searchResults.length} customers for query "${query}"`);
      return searchResults;

    } catch (error) {
      console.error('❌ Error searching customers:', error);
      return [];
    }
  }

  // Search contacts by email in the contact table
  static async searchContactsByEmail(email: string): Promise<Customer[]> {
    console.log(`📧 Searching contacts by email: "${email}"`);
    
    try {
      // Direct email search - should return only matching contacts
      const endpoint = `/contacts?mail=${encodeURIComponent(email)}`;
      
      console.log(`🎯 Making direct email request to: ${endpoint}`);
      const response = await apiRequest(endpoint);
      const result = await response.json();
      const contacts = Array.isArray(result.data) ? result.data : [];
      
      if (contacts.length > 0) {
        console.log(`✅ Found ${contacts.length} contact(s) with exact email match`);
        console.log(`📊 Contact data:`, contacts.map(c => ({ 
          id: c.id, 
          mail: c.mail, 
          mail2: c.mail2,
          firma: c.firma 
        })));
        
        return this.mapContactsToCustomers(contacts);
      }

      console.log(`❌ No contacts found for email: "${email}"`);
      return [];
    } catch (error) {
      console.error('❌ Email search error:', error);
      return [];
    }
  }

  // Search contacts by ID in the contact table - Direct ID lookup (optimized)
  static async searchContactsById(id: string): Promise<Customer[]> {
    console.log(`🆔 Direct contact ID lookup: "${id}"`);
    
    try {
      // Direct contact ID lookup - equivalent to SELECT * FROM contact WHERE id = ?
      const endpoint = `/contacts/${id}`;
      
      console.log(`🎯 Making direct ID request: ${endpoint}`);
      
      const response = await apiRequest(endpoint);
      const result = await response.json();
      
      console.log(`📊 API response for ID ${id}:`, {
        status: response.status,
        hasData: !!result.data,
        dataType: typeof result.data,
        isArray: Array.isArray(result.data)
      });
      
      // Handle different response formats
      let contacts: any[] = [];
      if (Array.isArray(result.data)) {
        contacts = result.data;
      } else if (result.data && typeof result.data === 'object') {
        contacts = [result.data];
      } else if (result && typeof result === 'object' && result.id) {
        contacts = [result];
      }
      
      if (contacts.length > 0) {
        console.log(`✅ Found customer with ID: ${id}`);
        console.log(`📊 Customer data:`, { 
          id: contacts[0].id, 
          name: contacts[0].firma || `${contacts[0].vorname || ''} ${contacts[0].name || ''}`.trim(),
          email: contacts[0].mail || contacts[0].mail2
        });
        
        const mappedContacts = this.mapContactsToCustomers(contacts);
        console.log(`🎯 Returning ${mappedContacts.length} customer(s)`);
        return mappedContacts;
      }

      console.log(`❌ No customer found with ID: "${id}"`);
      return [];
    } catch (error) {
      console.error('❌ ID search error:', error);
      return [];
    }
  }

  // Search contacts by bNR in the contact table
  static async searchContactsByBNR(bnr: string): Promise<Customer[]> {
    console.log(`🏢 Searching contacts by bNR: "${bnr}"`);
    
    try {
      // Direct bNR search - equivalent to SELECT * FROM contact WHERE bNR = ?
      const endpoint = `/contacts?bNR=${encodeURIComponent(bnr)}`;
      
      console.log(`🎯 Making direct bNR request to: ${endpoint}`);
      const response = await apiRequest(endpoint);
          const result = await response.json();
      const contacts = Array.isArray(result.data) ? result.data : [];
      
      if (contacts.length > 0) {
        console.log(`✅ Found ${contacts.length} contact(s) with exact bNR match`);
        console.log(`📊 Contact data:`, contacts.map(c => ({ 
          id: c.id, 
          bNR: c.bNR,
          firma: c.firma,
          mail: c.mail
        })));
        
        return this.mapContactsToCustomers(contacts);
      }

      console.log(`❌ No contacts found for bNR: "${bnr}"`);
      return [];
    } catch (error) {
      console.error('❌ bNR search error:', error);
      return [];
    }
  }

  // Search contacts by name in the contact table
  static async searchContactsByName(name: string): Promise<Customer[]> {
    console.log(`👤 Searching contacts by name: "${name}"`);
    
    try {
      // Direct name search - try firma field first (company name)
      const endpoint = `/contacts?firma=${encodeURIComponent(name)}`;
      
      console.log(`🎯 Making direct name request to: ${endpoint}`);
      const response = await apiRequest(endpoint);
      const result = await response.json();
      const contacts = Array.isArray(result.data) ? result.data : [];
      
      if (contacts.length > 0) {
        console.log(`✅ Found ${contacts.length} contact(s) with exact name match`);
        console.log(`📊 Contact data:`, contacts.map(c => ({ 
          id: c.id, 
          firma: c.firma,
          vorname: c.vorname,
          name: c.name
        })));
        
        return this.mapContactsToCustomers(contacts);
      }

      console.log(`❌ No contacts found for name: "${name}"`);
      return [];
    } catch (error) {
      console.error('❌ Name search error:', error);
      return [];
    }
  }

  // Helper method to map contact data to Customer format with detailed information
  static mapContactsToCustomers(contacts: any[]): Customer[] {
    return contacts.map((contact: any) => {
      const email = contact.mail || contact.mail2 || undefined;
      const emailSource = contact.mail ? 'mail' : (contact.mail2 ? 'mail2' : 'none');
      
      if (email) {
        console.log(`📧 Contact ${contact.id} email from ${emailSource}: ${email}`);
      }
      
    console.log(`📊 Mapping detailed contact data for ID ${contact.id}:`, {
      firma: contact.firma,
      vorname: contact.vorname,
      name: contact.name,
      strasse: contact.strasse,
      plz: contact.plz,
      ort: contact.ort,
      telefon: contact.telefon,
      handy: contact.handy,
      bnr: contact.bnr,
      uid: contact.uid,
      website: contact.website,
      fax: contact.fax,
      notizen: contact.notizen,
      status: contact.status,
      kategorie: contact.kategorie,
      // Debug: Check for customer_number or similar in raw contact
      rawContactKeys: Object.keys(contact),
      rawContactCustomerNumber: contact.customer_number || contact.kunden_nummer || undefined,
    });
      
      return {
        id: String(contact.id),
        name: contact.firma || `${contact.vorname || ''} ${contact.name || ''}`.trim() || 'Unnamed Contact',
        firstName: contact.vorname || undefined,
        lastName: contact.name || undefined,
        email: email,
        phone: contact.telefon || contact.handy || undefined,
        address:
          contact.strasse && contact.plz && contact.ort
            ? `${contact.strasse}, ${contact.plz} ${contact.ort}`
            : undefined,
        bnr: contact.bnr || contact.uid || contact.tax_number || undefined,
        customerNumber: contact.customer_number || contact.kunden_nummer || undefined,
        customerEmail: contact.mail || contact.mail2 || undefined,
        
        // Complete Contact fields mapping
        accountOfProceeds: contact.account_of_proceeds,
        vatin: contact.vatin,
        firma: contact.firma,
        mail: contact.mail,
        mail2: contact.mail2,
        titel: contact.titel,
        titleAfter: contact.title_after,
        sex: contact.sex,
        strasse: contact.strasse,
        plz: contact.plz,
        ort: contact.ort,
        federalState: contact.federal_state,
        land: contact.land,
        branche: contact.branche,
        telefon: contact.telefon,
        handy: contact.handy,
        web: contact.web,
        skype: contact.skype,
        twitter: contact.twitter,
        facebook: contact.facebook,
        job: contact.job,
        del: contact.del,
        updated: contact.updated,
        geburtsdatum: contact.geburtsdatum,
        salutationType: contact.salutation_type,
        smsNl: contact.sms_nl,
        mailNl: contact.mail_nl,
        mailNlIp: contact.mail_nl_ip,
        mailNlDate: contact.mail_nl_date,
        bounced: contact.bounced,
        isfirma: contact.isfirma,
        iban: contact.iban,
        bic: contact.bic,
        notificationMailAppointment: contact.notification_mail_appointment,
        notificationMailDamage: contact.notification_mail_damage,
        billToPost: contact.bill_to_post,
        billToEmail: contact.bill_to_email,
        salutation: contact.salutation,
        longitude: contact.longitude,
        latitude: contact.latitude,
        isGeocoded: contact.is_geocoded,
        maincontact: contact.maincontact,
        mailAccountId: contact.mail_account_id,
        mailAccountDirectory: contact.mail_account_directory,
        user: contact.user,
        creationDate: contact.creation_date,
        lastContactTime: contact.last_contact_time,
        reminder: contact.reminder,
        hasKss: contact.has_kss,
        kssPassword: contact.kss_password,
        kssHash: contact.kss_hash,
        username: contact.username,
        hashPassword: contact.hash_password,
        ipAdress: contact.ip_adress,
        salt: contact.salt,
        forgottenPasswordCode: contact.forgotten_password_code,
        forgottenPasswordTimestamp: contact.forgotten_password_timestamp,
        rememberCode: contact.remember_code,
        lastLogin: contact.last_login,
        invoiceName: contact.invoice_name,
        invoiceStrasse: contact.invoice_strasse,
        invoicePlz: contact.invoice_plz,
        invoiceOrt: contact.invoice_ort,
        invoiceLand: contact.invoice_land,
        invoiceMail: contact.invoice_mail,
        department: contact.department,
        favorite: contact.favorite,
        hasImage: contact.has_image,
        view: contact.view,
        note: contact.note,
        kssTaskType: contact.kss_task_type,
        bonus: contact.bonus,
        kssPolicy: contact.kss_policy,
        paymentType: contact.payment_type,
        paymentDeadline: contact.payment_deadline,
        paymentDeadlineId: contact.payment_deadline_id,
        active: contact.active,
        deviantInvoiceAddress: contact.deviant_invoice_address,
        stripeUserId: contact.stripe_user_id,
        externalIdentifier: contact.external_identifier,
        incotermId: contact.incoterm_id,
        languageId: contact.language_id,
        companyDescription: contact.company_description,
        companyDescriptionTitle: contact.company_description_title,
        invoiceCompany: contact.invoice_company,
        invoiceFirstName: contact.invoice_first_name,
        invoiceSex: contact.invoice_sex,
        countryStateId: contact.country_state_id,
        invoiceCountryStateId: contact.invoice_country_state_id,
        district: contact.district,
        organisationType: contact.organisation_type,
        acronym: contact.acronym,
        budget: contact.budget,
        orderCode: contact.order_code,
        orderCodeRequired: contact.order_code_required,
        ims: contact.ims,
        skonto: contact.skonto,
        skontoPaymentDeadline: contact.skonto_payment_deadline,
        costUnitId: contact.cost_unit_id,
        locationId: contact.location_id,
        kostenstelleId: contact.kostenstelle_id,
        payOnBill: contact.pay_on_bill,
        isPaymentInAdvance: contact.is_payment_in_advance,
        salesResponsibleUser: contact.sales_responsible_user,
        isWeg: contact.is_weg,
        overrideContactAdressesForChildContacts: contact.override_contact_adresses_for_child_contacts,
        externalCustomernumber: contact.external_customernumber,
        approvalUser: contact.approval_user,
        destructedProducts: contact.destructed_products,
        apiToken: contact.api_token,
        linkedinUrl: contact.linkedin_url,
        leadStageId: contact.lead_stage_id,
        specificationId: contact.specification_id,
        invoiceContact: contact.invoice_contact,
        contactGroups: contact.contactGroups,
        assignedUsers: contact.assignedUsers,
        addressSupplement: contact.address_supplement,
        defaultProjectTypeId: contact.default_project_type_id,
        productSpecifications: contact.product_specifications,
        noDunningReminder: contact.no_dunning_reminder,
        
        // Legacy fields for backward compatibility
        company: contact.firma || undefined,
        street: contact.strasse || undefined,
        city: contact.ort || undefined,
        postalCode: contact.plz || undefined,
        country: contact.land || contact.country || undefined,
        website: contact.website || contact.homepage || undefined,
        mobile: contact.handy || contact.mobile || undefined,
        fax: contact.fax || undefined,
        taxNumber: contact.bnr || contact.uid || contact.tax_number || undefined,
        uid: contact.uid || undefined,
        notes: contact.notizen || contact.notes || contact.comment || undefined,
        createdDate: contact.create_timestamp || contact.created_at || undefined,
        lastModified: contact.update_timestamp || contact.updated_at || undefined,
        status: contact.status || contact.active || undefined,
        category: contact.kategorie || contact.category || undefined,
        raw: contact,
      };
    });
  }

  // Client-side search method as fallback
  static async clientSideSearch(query: string): Promise<Customer[]> {
    try {
      console.log(`🔍 Starting client-side search for: "${query}"`);
      
      const allSearchResults: Customer[] = [];
      let page = 1;
      let hasMorePages = true;
      let maxPages = 20; // Search more pages for better results
      let totalSearched = 0;
      
      while (hasMorePages && page <= maxPages) {
        try {
          console.log(`🔍 Searching page ${page} for client-side filtering...`);
          const response = await apiRequest(`/contacts?page=${page}&per_page=200`);
          const result = await response.json();
          const pageContacts = Array.isArray(result.data) ? result.data : [];
          
          if (pageContacts.length === 0) {
            hasMorePages = false;
            break;
          }

          totalSearched += pageContacts.length;

          // Convert to Customer format and filter
          const pageCustomers: Customer[] = pageContacts.map((contact: any) => ({
            id: String(contact.id),
            name: contact.firma || `${contact.vorname || ''} ${contact.name || ''}`.trim() || 'Unnamed Contact',
            firstName: contact.vorname || undefined,
            lastName: contact.name || undefined,
            email: contact.mail || contact.mail2 || undefined,
            phone: contact.telefon || contact.handy || undefined,
            address:
              contact.strasse && contact.plz && contact.ort
                ? `${contact.strasse}, ${contact.plz} ${contact.ort}`
                : undefined,
            bnr: contact.bnr || contact.uid || contact.tax_number || undefined,
            raw: contact,
          }));

          // More flexible filtering - search in all fields
          const terms = query.toLowerCase().split(' ').filter(Boolean);
          const filteredPageCustomers = pageCustomers.filter((c) => {
            const searchableText = [
              c.name || '',
              c.firstName || '',
              c.lastName || '',
              c.email || '',
              c.phone || '',
              c.id || '',
              c.bnr || '',
              c.address || ''
            ].join(' ').toLowerCase();
            
            // Check if any search term is found in the searchable text
            return terms.some((term) => searchableText.includes(term));
          });

          allSearchResults.push(...filteredPageCustomers);
          
          console.log(`📄 Page ${page}: ${filteredPageCustomers.length} matches found (${allSearchResults.length} total)`);
          
          // If we found results and have enough, we can stop
          if (allSearchResults.length >= 100) {
            console.log(`✅ Found enough results (${allSearchResults.length}), stopping search`);
            break;
          }

          // Check if there are more pages
          const meta = result.meta || {};
          if (page >= (meta.last_page || 1)) {
            hasMorePages = false;
          } else {
            page++;
          }

        } catch (pageError) {
          console.error(`❌ Error searching page ${page}:`, pageError);
          page++;
          if (page > 10) {
            console.log('⚠️ Too many page errors, stopping search');
            break;
          }
        }
      }

      console.log(`🎉 Client-side search completed: ${allSearchResults.length} results from ${totalSearched} contacts searched for "${query}"`);
      return allSearchResults;
    } catch (error) {
      console.error('❌ Client-side search failed:', error);
      return DemoAPI.searchCustomers(query);
    }
  }

  // Search customers WITH their invoices - for PDF generation
  static async searchCustomersWithInvoices(query: string): Promise<CustomerWithStats[]> {
    if (isDemoMode) return DemoAPI.getCustomersWithInvoices();

    try {
      console.log('🔍 Searching customers with invoices:', query);

      // Get all customers with invoice stats
      const allCustomersWithInvoices = await this.getAllCustomersWithInvoiceStats();

      // Filter by search query
      const terms = query.toLowerCase().split(' ').filter(Boolean);
      const filtered = allCustomersWithInvoices.filter((c) =>
        terms.every((t) =>
          [c.name, c.email || '', c.phone || '', c.id || '', c.address || '']
            .join(' ')
            .toLowerCase()
            .includes(t)
        )
      );

      console.log(`✅ Found ${filtered.length} customers with invoices matching "${query}"`);
      return filtered;
    } catch (error) {
      console.error('❌ Error searching customers with invoices:', error);
      return DemoAPI.getCustomersWithInvoices();
    }
  }

  // Get invoice PDF using 1Tool API - GET /invoices/{id}/pdf
  static async getInvoicePDF(invoiceId: string): Promise<Blob> {
    if (isDemoMode) return DemoAPI.getInvoicePDF(invoiceId);

    // Remove  - prefix if present to get the original ID for API call
    const originalId = invoiceId.startsWith(' -') ? invoiceId.substring(6) : 
                      invoiceId.startsWith('RE-') ? invoiceId.substring(3) : invoiceId;
    
    console.log(`📄 Fetching PDF for invoice ${invoiceId} (original ID: ${originalId}) from 1Tool API...`);
    
    try {
      const response = await apiRequest(`/invoices/${originalId}/pdf`);
      console.log(`✅ PDF fetched successfully for invoice ${invoiceId}`);
      return await response.blob();
    } catch (error) {
      console.error(`❌ Error fetching PDF for invoice ${invoiceId}:`, error);
      throw new Error(`Failed to fetch PDF for invoice ${invoiceId}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Get customer statistics
  static async getCustomerStats(customerId: string): Promise<{
    totalInvoices: number;
    totalAmount: number;
    paidAmount: number;
    unpaidAmount: number;
    lastInvoiceDate?: string;
  }> {
    if (isDemoMode) return DemoAPI.getCustomerStats(customerId);

    const response = await apiRequest(`/customers/${customerId}/stats`);
    return await response.json();
  }

  // Get dashboard statistics
  static async getDashboardStats(): Promise<{
    totalCustomers: number;
    totalInvoices: number;
    totalAmount: number;
    paidInvoices: number;
    unpaidInvoices: number;
    monthlyRevenue: number;
    growthRate: number;
  }> {
    if (isDemoMode) return DemoAPI.getDashboardStats();

    const response = await apiRequest('/dashboard/stats');
    return await response.json();
  }

  // Export data in various formats
  static async exportData(format: 'csv' | 'excel' | 'pdf', filters: InvoiceFilters = {}): Promise<Blob> {
    if (isDemoMode) return DemoAPI.exportData(format, filters);

    const params = new URLSearchParams();
    params.append('format', format);

    if (filters.customer_id) params.append('customer_id', filters.customer_id);
    if (filters.date_from) params.append('date_from', filters.date_from);
    if (filters.date_to) params.append('date_to', filters.date_to);
    if (filters.status) params.append('status', filters.status);

    const response = await apiRequest(`/export?${params.toString()}`);
    return await response.blob();
  }

  // Debug method to understand API response structure
  static async debugAPIResponse(): Promise<void> {
    if (isDemoMode) {
      console.log('🧪 Demo mode - skipping debug');
      return;
    }

    console.log('🔍 DEBUG: Analyzing 1Tool API response structure...');
    
    try {
      // Test 1: Basic fetch to see data structure
      console.log('📞 Step 1: Fetching basic customers...');
      const response = await apiRequest('/contacts?per_page=5');
      const result = await response.json();
      
      console.log('📋 FULL API RESPONSE:', {
        status: response.status,
        statusText: response.statusText,
        headers: Object.fromEntries(response.headers.entries()),
        resultStructure: {
          keys: Object.keys(result),
          dataType: typeof result.data,
          dataIsArray: Array.isArray(result.data),
          dataLength: Array.isArray(result.data) ? result.data.length : 'N/A',
          hasMeta: !!result.meta,
          metaKeys: result.meta ? Object.keys(result.meta) : 'N/A'
        },
        fullResult: result
      });

      if (Array.isArray(result.data) && result.data.length > 0) {
        console.log('📋 SAMPLE CONTACT STRUCTURE:', result.data[0]);
        console.log('📋 ALL CONTACT FIELDS:', Object.keys(result.data[0]));
      }

      // Test 2: Try different search approaches for Markus
      console.log('🔍 Step 2: Testing search approaches...');
      const searchTests = [
        { param: 'search', value: 'Markus' },
        { param: 'search', value: 'Griesangerl' },
        { param: 'search', value: 'Markus Griesangerl' },
        { param: 'firma', value: 'Markus' },
        { param: 'vorname', value: 'Markus' },
        { param: 'name', value: 'Griesangerl' },
        { param: 'mail', value: 'mark.griesson' },
        { param: 'q', value: 'Markus' },
        { param: 'filter', value: 'Markus' }
      ];

      for (const test of searchTests) {
        try {
          console.log(`🎯 Testing: ${test.param}=${test.value}`);
          const searchResponse = await apiRequest(`/contacts?${test.param}=${encodeURIComponent(test.value)}&per_page=10`);
          const searchResult = await searchResponse.json();
          
          console.log(`📊 Search result for ${test.param}=${test.value}:`, {
            status: searchResponse.status,
            hasData: !!searchResult.data,
            dataLength: Array.isArray(searchResult.data) ? searchResult.data.length : 'N/A',
            foundResults: Array.isArray(searchResult.data) && searchResult.data.length > 0
          });

          if (Array.isArray(searchResult.data) && searchResult.data.length > 0) {
            console.log(`✅ SUCCESS with ${test.param}=${test.value}! Found ${searchResult.data.length} results`);
            console.log('📋 First result:', searchResult.data[0]);
          }
        } catch (error) {
          console.log(`❌ Failed ${test.param}=${test.value}:`, error);
        }
      }

      console.log('🎉 Debug analysis completed. Check logs above for API structure.');

    } catch (error) {
      console.error('❌ Debug failed:', error);
    }
  }

  // Test search for Markus Griesangerl specifically
  static async testMarkusSearch(): Promise<{
    found: boolean;
    endpoint: string;
    results: any[];
  }> {
    console.log('🧪 Testing search for Markus Griesangerl...');
    
    const testEndpoints = [
      '/customers?search=Markus Griesangerl',
      '/customers?name=Markus Griesangerl',
      '/customers?firma=Markus Griesangerl',
      '/kunden?search=Markus Griesangerl',
      '/kunden?name=Markus Griesangerl',
      '/kunden?firma=Markus Griesangerl',
      '/contacts?search=Markus Griesangerl',
      '/contacts?name=Markus Griesangerl',
      '/contacts?firma=Markus Griesangerl',
      '/clients?search=Markus Griesangerl'
    ];

    for (const endpoint of testEndpoints) {
      try {
        console.log(`🔍 Testing endpoint: ${endpoint}`);
        const response = await apiRequest(endpoint);
        const result = await response.json();
        const data = Array.isArray(result.data) ? result.data : [];
        
        console.log(`📊 Response from ${endpoint}:`, {
          status: response.status,
          dataLength: data.length,
          data: data
        });
        
        if (data.length > 0) {
          console.log(`✅ Found Markus Griesangerl in ${endpoint}!`);
          return {
            found: true,
            endpoint: endpoint,
            results: data
          };
        }
      } catch (error) {
        console.log(`❌ Endpoint ${endpoint} failed:`, error);
        continue;
      }
    }

    console.log('❌ Markus Griesangerl not found in any endpoint');
    return {
      found: false,
      endpoint: '',
      results: []
    };
  }

  // Test direct curl format for invoices
  static async testDirectCurlFormat(contactId: string): Promise<{
    success: boolean;
    endpoint: string;
    invoiceCount: number;
    sampleInvoices: any[];
  }> {
    try {
      console.log(`🧪 Testing direct curl format for contact_id: ${contactId}`);
      
      const endpoint = `/invoices?contact_id=${contactId}`;
      console.log(`🔗 Testing endpoint: ${endpoint}`);
      
      const response = await apiRequest(endpoint);
      const result = await response.json();
      
      console.log(`📊 Direct curl test response:`, {
        status: response.status,
        hasData: !!result.data,
        dataLength: Array.isArray(result.data) ? result.data.length : 'not array',
        sampleData: Array.isArray(result.data) && result.data.length > 0 ? result.data[0] : null
      });

      const invoices = Array.isArray(result.data) ? result.data : [];
      
      // Check if invoices actually belong to the contact
      const matchingInvoices = invoices.filter((inv: any) => {
        const invContactId = String(inv.contact_id || '');
        return invContactId === String(contactId);
      });
      
      console.log(`🔍 Matching invoices: ${matchingInvoices.length} out of ${invoices.length} total`);
      
      return {
        success: matchingInvoices.length > 0,
        endpoint: endpoint,
        invoiceCount: matchingInvoices.length,
        sampleInvoices: matchingInvoices.slice(0, 3)
      };
      
    } catch (error) {
      console.error('❌ Direct curl test failed:', error);
      return {
        success: false,
        endpoint: `/invoices?contact_id=${contactId}`,
        invoiceCount: 0,
        sampleInvoices: []
      };
    }
  }

  // Test all search functionality
  static async testSearchFunctionality(): Promise<{
    basicSearch: boolean;
    fieldSearch: boolean;
    pagination: boolean;
    totalCustomers: number;
    searchResults: {
      name: number;
      email: number;
      phone: number;
    };
  }> {
    if (isDemoMode) {
      return {
        basicSearch: true,
        fieldSearch: true,
        pagination: true,
        totalCustomers: 10,
        searchResults: { name: 5, email: 3, phone: 2 }
      };
    }

    const results = {
      basicSearch: false,
      fieldSearch: false,
      pagination: false,
      totalCustomers: 0,
      searchResults: { name: 0, email: 0, phone: 0 }
    };

    try {
      console.log('🧪 Testing search functionality...');

      // Test 1: Basic customer fetch
      try {
        const basicCustomers = await this.getCustomers();
        results.totalCustomers = basicCustomers.length;
        results.basicSearch = true;
        console.log(`✅ Basic search test passed: ${basicCustomers.length} customers`);
      } catch (error) {
        console.error('❌ Basic search test failed:', error);
      }

      // Test 2: Pagination
      try {
        const allCustomers = await this.getAllCustomers();
        results.pagination = true;
        console.log(`✅ Pagination test passed: ${allCustomers.length} total customers`);
      } catch (error) {
        console.error('❌ Pagination test failed:', error);
      }

      // Test 3: Unfiltered fetch
      try {
        const unfilteredContacts = await this.fetchAllContactsUnfiltered();
        console.log(`✅ Unfiltered fetch test passed: ${unfilteredContacts.length} total contacts`);
      } catch (error) {
        console.error('❌ Unfiltered fetch test failed:', error);
      }

      // Test 3: Field-specific searches (only if we have customers)
      if (results.totalCustomers > 0) {
        const testCustomers = await this.getCustomers();
        if (testCustomers.length > 0) {
          const testCustomer = testCustomers[0];
          
          // Test name search
          if (testCustomer.name) {
            try {
              const nameResults = await this.searchCustomersByField('name', testCustomer.name.substring(0, 3));
              results.searchResults.name = nameResults.length;
              console.log(`✅ Name search test: ${nameResults.length} results for "${testCustomer.name.substring(0, 3)}"`);
            } catch (error) {
              console.error('❌ Name search test failed:', error);
            }
          }

          // Test email search
          if (testCustomer.email) {
            try {
              const emailResults = await this.searchCustomersByField('email', testCustomer.email.substring(0, 3));
              results.searchResults.email = emailResults.length;
              console.log(`✅ Email search test: ${emailResults.length} results for "${testCustomer.email.substring(0, 3)}"`);
            } catch (error) {
              console.error('❌ Email search test failed:', error);
            }
          }

          // Test phone search
          if (testCustomer.phone) {
            try {
              const phoneResults = await this.searchCustomersByField('phone', testCustomer.phone.substring(0, 3));
              results.searchResults.phone = phoneResults.length;
              console.log(`✅ Phone search test: ${phoneResults.length} results for "${testCustomer.phone.substring(0, 3)}"`);
            } catch (error) {
              console.error('❌ Phone search test failed:', error);
            }
          }

          results.fieldSearch = results.searchResults.name > 0 || results.searchResults.email > 0 || results.searchResults.phone > 0;
        }
      }

      console.log('🎉 Search functionality test completed:', results);
      return results;
    } catch (error) {
      console.error('❌ Search functionality test failed:', error);
      return results;
    }
  }
}

export default OneToolAPI;

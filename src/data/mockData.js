// Mock static data for Nexgile-Test Automotive Retail Portal

export const vehicles = [
  { id: 'VH001', stock: 'STK-4821', year: 2024, make: 'Ford', model: 'F-150 XLT', trim: 'SuperCrew', color: 'Oxford White', vin: '1FTFW1E55NKD12345', status: 'Available', type: 'New', msrp: 52400, days: 12, location: 'Lot A', profit: 3200 },
  { id: 'VH002', stock: 'STK-4822', year: 2024, make: 'Chevrolet', model: 'Silverado 1500', trim: 'LTZ', color: 'Black', vin: '1GCUYDED5NZ234567', status: 'In-Transit', type: 'New', msrp: 58900, days: 0, location: 'Factory', profit: 4100 },
  { id: 'VH003', stock: 'STK-3310', year: 2022, make: 'Toyota', model: 'Camry', trim: 'XSE', color: 'Midnight Black', vin: '4T1G11AK3NU056789', status: 'Reconditioning', type: 'Used', msrp: 28750, days: 45, location: 'Service Bay', profit: 2800, kbbVal: 26500 },
  { id: 'VH004', stock: 'STK-4823', year: 2024, make: 'Honda', model: 'CR-V', trim: 'Sport Hybrid', color: 'Sonic Gray', vin: '7FART6H82RE345678', status: 'Available', type: 'New', msrp: 38200, days: 8, location: 'Showroom', profit: 2900 },
  { id: 'VH005', stock: 'STK-3311', year: 2021, make: 'BMW', model: '3 Series', trim: '330i xDrive', color: 'Alpine White', vin: 'WBA5R7C04MFH12345', status: 'Available', type: 'CPO', msrp: 34900, days: 22, location: 'Lot B', profit: 3600, kbbVal: 33200 },
  { id: 'VH006', stock: 'STK-4824', year: 2025, make: 'Tesla', model: 'Model Y', trim: 'Long Range AWD', color: 'Deep Blue', vin: '5YJYGDEE7NF456789', status: 'Factory Order', type: 'New', msrp: 52999, days: 0, location: 'Ordered', profit: 0 },
  { id: 'VH007', stock: 'STK-3312', year: 2023, make: 'Ram', model: '1500 Classic', trim: 'Bighorn', color: 'Bright White', vin: '1C6RR7FTXNS567890', status: 'Available', type: 'Used', msrp: 39500, days: 30, location: 'Lot A', profit: 4200, kbbVal: 37800 },
  { id: 'VH008', stock: 'STK-4825', year: 2024, make: 'Hyundai', model: 'Tucson', trim: 'N Line AWD', color: 'Shimmering Silver', vin: '5NMP5DH27RH678901', status: 'Available', type: 'New', msrp: 34100, days: 15, location: 'Lot B', profit: 2200 },
];

export const leads = [
  { id: 'LD-2841', customer: 'Michael Torres', email: 'mtorres@email.com', phone: '(512) 555-0142', source: 'Autotrader', interest: '2024 Ford F-150', status: 'Hot', assignedTo: 'Sarah Chen', lastContact: '2h ago', score: 92 },
  { id: 'LD-2842', customer: 'Jennifer Walsh', email: 'jwalsh@email.com', phone: '(713) 555-0198', source: 'Website', interest: '2024 Honda CR-V', status: 'Warm', assignedTo: 'Marcus Reid', lastContact: '1d ago', score: 74 },
  { id: 'LD-2843', customer: 'David Patel', email: 'dpatel@email.com', phone: '(214) 555-0237', source: 'Phone', interest: 'CPO BMW 3 Series', status: 'Hot', assignedTo: 'Sarah Chen', lastContact: '45m ago', score: 88 },
  { id: 'LD-2844', customer: 'Lisa Nguyen', email: 'lnguyen@email.com', phone: '(469) 555-0311', source: 'Cars.com', interest: '2024 Chevy Silverado', status: 'Warm', assignedTo: 'James Park', lastContact: '3h ago', score: 68 },
  { id: 'LD-2845', customer: 'Robert Kim', email: 'rkim@email.com', phone: '(972) 555-0429', source: 'Web Chat', interest: '2025 Tesla Model Y', status: 'Cold', assignedTo: 'Marcus Reid', lastContact: '5d ago', score: 41 },
  { id: 'LD-2846', customer: 'Amanda Foster', email: 'afoster@email.com', phone: '(817) 555-0517', source: 'TrueCar', interest: '2021 Ram 1500', status: 'Hot', assignedTo: 'James Park', lastContact: '30m ago', score: 95 },
];

export const serviceOrders = [
  { id: 'RO-9912', customer: 'Thomas Baker', vehicle: '2022 Toyota Camry', advisor: 'Ryan Adams', tech: 'Mike Johnson', type: 'Maintenance', status: 'In Progress', arrived: '8:30 AM', promised: '12:00 PM', labor: 285, parts: 142, total: 427 },
  { id: 'RO-9913', customer: 'Patricia Evans', vehicle: '2020 Ford Explorer', advisor: 'Kelly Park', tech: 'Sam Lee', type: 'Repair', status: 'Waiting Parts', arrived: '9:15 AM', promised: '5:00 PM', labor: 640, parts: 890, total: 1530 },
  { id: 'RO-9914', customer: 'Steven Harris', vehicle: '2023 BMW X5', advisor: 'Ryan Adams', tech: 'Alex Turner', type: 'Warranty', status: 'Completed', arrived: '7:45 AM', promised: '11:00 AM', labor: 0, parts: 0, total: 0 },
  { id: 'RO-9915', customer: 'Michelle Clark', vehicle: '2021 Honda Pilot', advisor: 'Kelly Park', tech: 'Mike Johnson', type: 'MPI', status: 'Pending Approval', arrived: '10:00 AM', promised: '2:00 PM', labor: 189, parts: 310, total: 499 },
  { id: 'RO-9916', customer: 'Kevin Wilson', vehicle: '2019 Chevy Equinox', advisor: 'Ryan Adams', tech: 'Sam Lee', type: 'Repair', status: 'In Progress', arrived: '11:30 AM', promised: '4:30 PM', labor: 420, parts: 255, total: 675 },
];

export const deals = [
  { id: 'DL-5501', customer: 'Susan Martinez', vehicle: '2024 Ford F-150', type: 'Finance', salesperson: 'Derek Moss', amount: 51900, fiProducts: ['Gap', 'Ext Warranty'], stage: 'Contracting', gross: 4200, fiGross: 2100, tradeIn: '2019 F-150 / $24,500' },
  { id: 'DL-5502', customer: 'Brian Thompson', vehicle: '2022 Toyota Camry', type: 'Lease', salesperson: 'Priya Shah', amount: 28750, fiProducts: ['Maintenance Plan'], stage: 'Signing', gross: 2800, fiGross: 800, tradeIn: 'None' },
  { id: 'DL-5503', customer: 'Carol Johnson', vehicle: 'CPO BMW 3 Series', type: 'Cash', salesperson: 'Derek Moss', amount: 34900, fiProducts: [], stage: 'Funded', gross: 3600, fiGross: 0, tradeIn: '2021 Mercedes C300 / $28,000' },
  { id: 'DL-5504', customer: 'Roger Davis', vehicle: '2024 Honda CR-V', type: 'Finance', salesperson: 'Priya Shah', amount: 37800, fiProducts: ['Gap', 'PPM', 'Theft'], stage: 'F&I', gross: 2900, fiGross: 1950, tradeIn: '2020 Civic / $14,200' },
  { id: 'DL-5505', customer: 'Natalie White', vehicle: '2021 Ram 1500', type: 'Finance', salesperson: 'Tom Bradley', amount: 39500, fiProducts: ['Ext Warranty', 'Tire & Wheel'], stage: 'Desking', gross: 4200, fiGross: 2400, tradeIn: 'None' },
];

export const parts = [
  { partNo: 'BRK-2241', description: 'Front Brake Pad Set - OEM', category: 'Brakes', onHand: 8, reorderPoint: 5, cost: 42, retail: 89, supplier: 'Ford Motorcraft', status: 'In Stock' },
  { partNo: 'FLT-0912', description: 'Engine Oil Filter - Premium', category: 'Filters', onHand: 2, reorderPoint: 10, cost: 8, retail: 18, supplier: 'WIX', status: 'Low Stock' },
  { partNo: 'TRM-5501', description: 'Transmission Fluid ATF', category: 'Fluids', onHand: 24, reorderPoint: 12, cost: 15, retail: 32, supplier: 'Valvoline', status: 'In Stock' },
  { partNo: 'SHK-7720', description: 'Front Strut Assembly RH', category: 'Suspension', onHand: 0, reorderPoint: 3, cost: 189, retail: 380, supplier: 'KYB', status: 'On Order' },
  { partNo: 'BAT-4210', description: 'AGM Battery 700CCA', category: 'Electrical', onHand: 6, reorderPoint: 5, cost: 98, retail: 214, supplier: 'ACDelco', status: 'In Stock' },
  { partNo: 'AIR-3315', description: 'Cabin Air Filter Set', category: 'Filters', onHand: 1, reorderPoint: 8, cost: 22, retail: 48, supplier: 'Mann Filter', status: 'Low Stock' },
];

export const kpiMetrics = {
  operationalEfficiency: {
    manualEntryReduction: 73,
    transactionSpeed: 4.2,
    transactionSpeedTarget: 6.0,
    automationRate: 81,
    dataAccuracy: 98.4,
    cycleTimeImprovement: 44,
    monthlyTrend: [58, 63, 67, 69, 73, 78, 81, 73],
  },
  revenueGrowth: {
    fiPenetration: 68,
    fiPenetrationTarget: 75,
    salesConversion: 24.3,
    salesConversionTarget: 30,
    totalRevenueMTD: 2840000,
    grossProfitMTD: 412000,
    fiProductRevenue: 187000,
    unitsSoldMTD: 62,
    monthlyTrend: [2.1, 2.3, 2.5, 2.6, 2.8, 2.9, 3.0, 2.84],
  },
  customerSatisfaction: {
    csiScore: 94.2,
    npsScore: 72,
    avgWaitReduction: 38,
    digitalSelfService: 61,
    serviceRetention: 78.5,
    monthlyTrend: [88, 89, 91, 90, 93, 93, 94, 94.2],
    topIssues: [
      { issue: 'Wait time at delivery', reduction: 42 },
      { issue: 'Service scheduling friction', reduction: 38 },
      { issue: 'F&I process length', reduction: 51 },
      { issue: 'Follow-up consistency', reduction: 29 },
    ],
  },
};

export const chartColors = {
  blue: '#3b82f6',
  indigo: '#6366f1',
  green: '#10b981',
  gold: '#f59e0b',
  orange: '#f97316',
  red: '#ef4444',
  purple: '#a855f7',
  teal: '#14b8a6',
};

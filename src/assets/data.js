const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;
export const propertyImages = [
  img('photo-1600596542815-ffad4c1539a9'), img('photo-1600585154340-be6161a56a0c'),
  img('photo-1512917774080-9991f1c4c750'), img('photo-1600607687939-ce8a6c25118c'),
  img('photo-1600566753086-00f18fb6b3ea'), img('photo-1560448204-e02f11c3d0e2'),
  img('photo-1486406146926-c627a92ad1ab'), img('photo-1497366216548-37526070297c'),
  img('photo-1500382017468-9049fed747ef'), img('photo-1600210492486-724fe5c67fb0'),
  img('photo-1556912167-f556f1f39fdf'), img('photo-1616594039964-ae9021a400a0'),
];
export const peopleImages = [
  img('photo-1560250097-0b93528c311a'), img('photo-1573496359142-b8d87734a5a2'),
  img('photo-1507003211169-0a1dd7228f2d'), img('photo-1580489944761-15a19d654956'),
  img('photo-1472099645785-5658abf4ff4e'), img('photo-1438761681033-6461ffad8d80'),
];
export const seed = {
  properties: [
    { id: 'p1', name: 'Emerald Court Duplex', type: 'Duplex', location: 'Lekki Phase 1, Lagos', address: '12 Admiralty Way', description: 'Modern 5 bedroom duplex with fitted kitchen, family lounge and ample parking in a serviced estate.', price: 4500000, bedrooms: 5, bathrooms: 6, size: 480, status: 'Available', owner: 'Chief Emeka Obi', agent: 'Adaeze Nwosu', images: [propertyImages[0], propertyImages[3], propertyImages[10]] },
    { id: 'p2', name: 'Palm Heights Apartments', type: 'Apartment', location: 'Wuse 2, Abuja', address: '4 Aminu Kano Crescent', description: 'Bright 3 bedroom apartment with balcony, elevator access and 24 hour power.', price: 2800000, bedrooms: 3, bathrooms: 4, size: 210, status: 'Occupied', owner: 'Mrs Funke Adeyemi', agent: 'Tunde Bello', images: [propertyImages[5], propertyImages[9], propertyImages[11]] },
    { id: 'p3', name: 'Royal Gardens Villa', type: 'Villa', location: 'Ikoyi, Lagos', address: '8 Bourdillon Road', description: 'Luxury villa with private pool, cinema room, smart home controls and staff quarters.', price: 15000000, bedrooms: 6, bathrooms: 7, size: 920, status: 'Available', owner: 'Alhaji Musa Danjuma', agent: 'Adaeze Nwosu', images: [propertyImages[2], propertyImages[4], propertyImages[3]] },
    { id: 'p4', name: 'City Centre Office Suites', type: 'Commercial', location: 'Victoria Island, Lagos', address: '21 Adeola Odeku Street', description: 'Grade A office suites with boardrooms, fibre internet and dedicated parking.', price: 8500000, bedrooms: 0, bathrooms: 4, size: 650, status: 'Occupied', owner: 'Sterling Properties Ltd', agent: 'Chiamaka Eze', images: [propertyImages[6], propertyImages[7]] },
    { id: 'p5', name: 'Greenfield Estate Plots', type: 'Land', location: 'Ibeju-Lekki, Lagos', address: 'Km 42 Lekki-Epe Expressway', description: 'Dry, titled plots in a fast developing estate close to the free trade zone.', price: 12000000, bedrooms: 0, bathrooms: 0, size: 600, status: 'Available', owner: 'Greenfield Developers', agent: 'Tunde Bello', images: [propertyImages[8]] },
    { id: 'p6', name: 'Harmony Terrace Homes', type: 'Terrace', location: 'GRA, Port Harcourt', address: '3 Forces Avenue', description: 'Contemporary 4 bedroom terraces with rooftop sit-out and fitted wardrobes.', price: 3200000, bedrooms: 4, bathrooms: 5, size: 320, status: 'Maintenance', owner: 'Dr Ngozi Hart', agent: 'Chiamaka Eze', images: [propertyImages[1], propertyImages[10], propertyImages[11]] },
  ],
  tenants: [
    { id: 't1', name: 'Ibrahim Sule', email: 'ibrahim@example.com', phone: '+234 803 555 0101', property: 'Palm Heights Apartments', leaseStart: '2026-01-15', leaseEnd: '2027-01-14', rent: 2800000, status: 'Active', avatar: peopleImages[2] },
    { id: 't2', name: 'Blessing Okafor', email: 'blessing@example.com', phone: '+234 806 555 0102', property: 'City Centre Office Suites', leaseStart: '2025-07-01', leaseEnd: '2027-06-30', rent: 8500000, status: 'Active', avatar: peopleImages[5] },
    { id: 't3', name: 'Segun Adebayo', email: 'segun@example.com', phone: '+234 809 555 0103', property: 'Harmony Terrace Homes', leaseStart: '2026-03-01', leaseEnd: '2027-02-28', rent: 3200000, status: 'Notice given', avatar: peopleImages[4] },
  ],
  agents: [
    { id: 'a1', name: 'Adaeze Nwosu', email: 'adaeze@danielsrealestate.com', phone: '+234 803 555 0201', area: 'Lekki & Ikoyi', listings: 14, sales: 9, avatar: peopleImages[1] },
    { id: 'a2', name: 'Tunde Bello', email: 'tunde@danielsrealestate.com', phone: '+234 806 555 0202', area: 'Abuja & Ibeju-Lekki', listings: 11, sales: 7, avatar: peopleImages[0] },
    { id: 'a3', name: 'Chiamaka Eze', email: 'chiamaka@danielsrealestate.com', phone: '+234 809 555 0203', area: 'Victoria Island & PH', listings: 9, sales: 6, avatar: peopleImages[3] },
  ],
  payments: [
    { id: 'pay1', tenant: 'Ibrahim Sule', property: 'Palm Heights Apartments', amount: 2800000, due: '2027-01-15', status: 'Pending', method: 'Bank transfer' },
    { id: 'pay2', tenant: 'Blessing Okafor', property: 'City Centre Office Suites', amount: 8500000, due: '2026-07-01', status: 'Paid', method: 'Bank transfer' },
    { id: 'pay3', tenant: 'Segun Adebayo', property: 'Harmony Terrace Homes', amount: 800000, due: '2026-12-01', status: 'Overdue', method: 'Card' },
    { id: 'pay4', tenant: 'Ibrahim Sule', property: 'Palm Heights Apartments', amount: 2800000, due: '2026-01-15', status: 'Paid', method: 'Bank transfer' },
  ],
  maintenance: [
    { id: 'm1', title: 'Water heater replacement', property: 'Harmony Terrace Homes', tenant: 'Segun Adebayo', priority: 'High', status: 'In progress', cost: 185000, assignee: 'Plumbing team', date: '2026-12-28' },
    { id: 'm2', title: 'Generator servicing', property: 'Palm Heights Apartments', tenant: 'Ibrahim Sule', priority: 'Medium', status: 'Open', cost: 95000, assignee: 'Facilities', date: '2026-12-29' },
    { id: 'm3', title: 'Lobby repainting', property: 'City Centre Office Suites', tenant: 'Blessing Okafor', priority: 'Low', status: 'Completed', cost: 420000, assignee: 'Painters Ltd', date: '2026-12-18' },
  ],
  documents: [
    { id: 'd1', name: 'Tenancy Agreement - Ibrahim Sule.pdf', category: 'Tenancy agreement', property: 'Palm Heights Apartments', tenant: 'Ibrahim Sule', date: '2026-01-15' },
    { id: 'd2', name: 'C of O - Emerald Court.pdf', category: 'Ownership document', property: 'Emerald Court Duplex', tenant: '-', date: '2025-11-02' },
    { id: 'd3', name: 'Inspection Report - Royal Gardens.pdf', category: 'Inspection report', property: 'Royal Gardens Villa', tenant: '-', date: '2026-12-10' },
    { id: 'd4', name: 'Rent Receipt - Blessing Okafor.pdf', category: 'Payment receipt', property: 'City Centre Office Suites', tenant: 'Blessing Okafor', date: '2026-07-01' },
  ],
  notifications: [
    { id: 'n1', title: 'Rent overdue', body: 'Segun Adebayo has an overdue balance for Harmony Terrace Homes.', type: 'Overdue payment', read: false, date: '2026-12-30' },
    { id: 'n2', title: 'Lease expiring soon', body: 'Ibrahim Sule lease ends 14 Jan 2027. Send a renewal reminder.', type: 'Lease expiration', read: false, date: '2026-12-29' },
    { id: 'n3', title: 'Maintenance update', body: 'Water heater replacement is now in progress.', type: 'Maintenance update', read: true, date: '2026-12-28' },
    { id: 'n4', title: 'New tenant registered', body: 'Blessing Okafor completed registration.', type: 'New tenant', read: true, date: '2026-12-20' },
  ],
};
export const revenue = [
  { month: 'Jul', value: 62 }, { month: 'Aug', value: 74 }, { month: 'Sep', value: 68 },
  { month: 'Oct', value: 88 }, { month: 'Nov', value: 95 }, { month: 'Dec', value: 112 },
];

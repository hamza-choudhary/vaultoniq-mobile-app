export const JOB_LIST_DUMMY_DATA = [
  {
    ro_number: 1231,
    tasks: [{step: {department: 'Mechanical'}, severity: 'good'}],
    car: {year: 2018, brand: {name: 'Honda'}, model: 'Civic'},
  },
  {
    ro_number: 1232,
    tasks: [{step: {department: 'Electrical'}, severity: 'warning'}],
    car: {year: 2020, brand: {name: 'Toyota'}, model: 'Corolla'},
  },
  {
    ro_number: 1233,
    tasks: [{step: {department: 'Engine'}, severity: 'overtime'}],
    car: {year: 2015, brand: {name: 'Ford'}, model: 'Fusion'},
  },
  {
    ro_number: 1234,
    tasks: [{step: {department: 'Transmission'}, severity: 'good'}],
    car: {year: 2019, brand: {name: 'Chevrolet'}, model: 'Malibu'},
  },
  {
    ro_number: 1235,
    tasks: [{step: {department: 'Suspension'}, severity: 'warning'}],
    car: {year: 2017, brand: {name: 'Nissan'}, model: 'Altima'},
  },
  {
    ro_number: 1236,
    tasks: [{step: {department: 'Brakes'}, severity: 'overtime'}],
    car: {year: 2016, brand: {name: 'Hyundai'}, model: 'Elantra'},
  },
  {
    ro_number: 1237,
    tasks: [{step: {department: 'Mechanical'}, severity: 'good'}],
    car: {year: 2018, brand: {name: 'Kia'}, model: 'Optima'},
  },
  {
    ro_number: 1238,
    tasks: [{step: {department: 'Electrical'}, severity: 'warning'}],
    car: {year: 2021, brand: {name: 'Volkswagen'}, model: 'Jetta'},
  },
  {
    ro_number: 1239,
    tasks: [{step: {department: 'Engine'}, severity: 'overtime'}],
    car: {year: 2013, brand: {name: 'BMW'}, model: '3 Series'},
  },
  {
    ro_number: 1240,
    tasks: [{step: {department: 'Transmission'}, severity: 'good'}],
    car: {year: 2014, brand: {name: 'Audi'}, model: 'A4'},
  },
  {
    ro_number: 1241,
    tasks: [{step: {department: 'Suspension'}, severity: 'warning'}],
    car: {year: 2019, brand: {name: 'Subaru'}, model: 'Impreza'},
  },
  {
    ro_number: 1242,
    tasks: [{step: {department: 'Brakes'}, severity: 'overtime'}],
    car: {year: 2015, brand: {name: 'Mazda'}, model: 'Mazda3'},
  },
  {
    ro_number: 1243,
    tasks: [{step: {department: 'Mechanical'}, severity: 'good'}],
    car: {year: 2017, brand: {name: 'Lexus'}, model: 'IS'},
  },
  {
    ro_number: 1244,
    tasks: [{step: {department: 'Electrical'}, severity: 'warning'}],
    car: {year: 2018, brand: {name: 'Acura'}, model: 'TLX'},
  },
  {
    ro_number: 1245,
    tasks: [{step: {department: 'Engine'}, severity: 'overtime'}],
    car: {year: 2020, brand: {name: 'Tesla'}, model: 'Model 3'},
  },
];

export const PARTS_DUMMY_DATA = [
  {
    partNo: 'B-239844',
    name: 'Brake Pads',
    quantity: 2,
    category: 'maintenance',
    status: 'on the rack',
  },
  {
    partNo: 'T-589211',
    name: 'Tire Pressure Gauge',
    quantity: 3,
    category: 'tools',
    status: 'on bay 9',
  },
  {
    partNo: 'F-765432',
    name: 'Fuel Filter',
    quantity: 5,
    category: 'maintenance',
    status: 'at bay 7',
  },
  {
    partNo: 'L-123456',
    name: 'LED Headlights',
    quantity: 2,
    category: 'lighting',
    status: 'need to order',
  },
  {
    partNo: 'R-987654',
    name: 'Radiator Hose',
    quantity: 1,
    category: 'cooling',
    status: 'arrive at Nov 13',
  },
  {
    partNo: 'S-456789',
    name: 'Spark Plugs',
    quantity: 4,
    category: 'ignition',
    status: 'backordered',
  },
  {
    partNo: 'W-111222',
    name: 'Windshield Wipers',
    quantity: 2,
    category: 'wipers',
    status: 'on bay 5',
  },
  {
    partNo: 'E-333444',
    name: 'Engine Oil',
    quantity: 10,
    category: 'fluids',
    status: 'on the rack',
  },
  {
    partNo: 'P-555666',
    name: 'Power Steering Pump',
    quantity: 1,
    category: 'steering',
    status: 'backordered',
  },
  {
    partNo: 'C-777888',
    name: 'Cabin Air Filter',
    quantity: 3,
    category: 'air filters',
    status: 'on bay 3',
  },
];

export const DROPDOWN_DUMMY_DATA = [
  {label: 'Item 1', value: '1'},
  {label: 'Item 2', value: '2'},
  {label: 'Item 3', value: '3'},
  {label: 'Item 4', value: '4'},
  {label: 'Item 5', value: '5'},
  {label: 'Item 6', value: '6'},
  {label: 'Item 7', value: '7'},
  {label: 'Item 8', value: '8'},
];

export const ANALYTICS_MANUFACTURERS = [
  {
    name: 'Acura',
    value: 165,
  },
  {
    name: 'Alfa Romeo',
    value: 291,
  },
  {
    name: 'Audi',
    value: 235,
  },
  {
    name: 'BMW',
    value: 142,
  },
  {
    name: 'Buick',
    value: 368,
  },
  {
    name: 'Cadillac',
    value: 292,
  },
  {
    name: 'Chevrolet',
    value: 145,
  },
  {
    name: 'Chrysler',
    value: 178,
  },
  {
    name: 'Dodge',
    value: 436,
  },
  {
    name: 'Fiat',
    value: 216,
  },
  {
    name: 'Ford',
    value: 465,
  },
  {
    name: 'Genesis',
    value: 91,
  },
  {
    name: 'GMC',
    value: 165,
  },
  {
    name: 'Honda',
    value: 291,
  },
  {
    name: 'Hyundai',
    value: 235,
  },
  {
    name: 'Infiniti',
    value: 142,
  },
  {
    name: 'Jaguar',
    value: 368,
  },
  {
    name: 'Jeep',
    value: 292,
  },
  {
    name: 'Kia',
    value: 145,
  },
  {
    name: 'Land Rover',
    value: 178,
  },
  {
    name: 'Lexus',
    value: 436,
  },
  {
    name: 'Lincoln',
    value: 216,
  },
  {
    name: 'Mazda',
    value: 465,
  },
  {
    name: 'Mercedez-Benz',
    value: 165,
  },
  {
    name: 'Mini',
    value: 291,
  },
  {
    name: 'Mitsubishi',
    value: 235,
  },
  {
    name: 'Nissan',
    value: 142,
  },
  {
    name: 'Ram',
    value: 368,
  },
  {
    name: 'Subaru',
    value: 292,
  },
  {
    name: 'Tesla',
    value: 145,
  },
];

export const ANALYTICS_MONTHS = [
  {
    name: 'January',
    value: 165,
  },
  {
    name: 'February',
    value: 291,
  },
  {
    name: 'March',
    value: 235,
  },
  {
    name: 'April',
    value: 79,
  },
  {
    name: 'May',
    value: 368,
  },
  {
    name: 'June',
    value: 292,
  },
  {
    name: 'July',
    value: 145,
  },
  {
    name: 'August',
    value: 178,
  },
  {
    name: 'September',
    value: 436,
  },
  {
    name: 'October',
    value: 216,
  },
  {
    name: 'November',
    value: 465,
  },
  {
    name: 'December',
    value: 216,
  },
];

export const ANALYTICS_DAYS = [
  {
    name: 'Monday',
    value: 165,
  },
  {
    name: 'Tuesday',
    value: 291,
  },
  {
    name: 'Wednesday',
    value: 235,
  },
  {
    name: 'Thursday',
    value: 142,
  },
  {
    name: 'Friday',
    value: 368,
  },
  {
    name: 'Saturday',
    value: 292,
  },
  {
    name: 'Sunday',
    value: 145,
  },
];

export const DUMMY_DROPDOWN_INTERIOR = [
  {label: 'Dashboard', value: 'dasboard'},
  {label: 'Steering Weel1', value: 'steeringWeel1'},
  {label: 'Dashboard1', value: 'dasboard2'},
  {label: 'Steering Weel2', value: 'steeringWeel3'},
  {label: 'Dashboard2', value: 'dasboard4'},
  {label: 'Steering Weel4', value: 'steeringWeel4'},
  {label: 'Dashboard5', value: 'dasboard5'},
  {label: 'Steering Weel6', value: 'steeringWeel6'},
  {label: 'Dashboard7', value: 'dasboard'},
  {label: 'Steering Weel8', value: 'steeringWeel7'},
  {label: 'Dashboard9', value: 'dasboard'},
  {label: 'Steering Weel74', value: 'steeringWeel7'},
];

export const DUMMY_DROPDOWN_EXTERIOR = [
  {label: 'Bumper', value: 'Bumper'},
  {label: 'Head Light', value: 'headLight'},
];

const http = require('http');

let carsData = [
  {
    id: 1,
    title: "Lamborghini Huracán",
    brand: "Lamborghini",
    model: "Huracán EVO",
    year: 2022,
    category: "Sports",
    type: "Coupe",
    condition: "New",
    fuelType: "Petrol",
    transmission: "Automatic",
    mileage: 1200,
    price: 620000,
    rating: 4.9,
    imageUrl: "/images/lambo.jpg",
    description: "The Lamborghini Huracán EVO is a masterpiece of Italian super sports car design and engineering, combining maximum performance with intuitive driving dynamics.",
    specs: {
      power: "630 HP",
      engine: "V10 Naturally Aspirated",
      seats: 2
    },
    features: [
      "All-Wheel Drive",
      "Carbon Ceramic Brakes",
      "Touchscreen Infotainment",
      "Sport Seats"
    ]
  },
  {
    id: 2,
    title: "Ferrari 488 GTB",
    brand: "Ferrari",
    model: "488 GTB",
    year: 2021,
    category: "Sports",
    type: "Coupe",
    condition: "Pre-Owned",
    fuelType: "Petrol",
    transmission: "Automatic",
    mileage: 5000,
    price: 550000,
    rating: 5.0,
    imageUrl: "/images/Ferrari.jpg",
    description: "The Ferrari 488 GTB sets the benchmark for sports cars, featuring a powerful V8 turbo engine and razor-sharp handling suitable for track and road use.",
    specs: {
      power: "660 HP",
      engine: "V8 Twin-Turbo",
      seats: 2
    },
    features: [
      "Rear-Wheel Drive",
      "Launch Control",
      "Adaptive Suspension",
      "LED Headlights"
    ]
  },
  {
    id: 3,
    title: "Range Rover Sport",
    brand: "Land Rover",
    model: "Range Rover Sport",
    year: 2023,
    category: "SUV",
    type: "Luxury SUV",
    condition: "New",
    fuelType: "Diesel",
    transmission: "Automatic",
    mileage: 800,
    price: 180000,
    rating: 4.8,
    imageUrl: "/images/RR.webp",
    description: "The Range Rover Sport redefines sporting luxury, providing an assertive stance and exhilarating performance both on and off the road.",
    specs: {
      power: "300 HP",
      engine: "3.0L Diesel Engine",
      seats: 5
    },
    features: [
      "Panoramic Sunroof",
      "Air Suspension",
      "Heated Seats",
      "Off-road Modes"
    ]
  },
  {
    id: 4,
    title: "Toyota Fortuner",
    brand: "Toyota",
    model: "Fortuner GR",
    year: 2020,
    category: "SUV",
    type: "Off-road SUV",
    condition: "Used",
    fuelType: "Diesel",
    transmission: "Automatic",
    mileage: 25000,
    price: 75000,
    rating: 4.3,
    imageUrl: "/images/Fortuner.webp",
    description: "Built for true versatility, the Toyota Fortuner GR provides robust toughness while maintaining premium comfort for the whole family.",
    specs: {
      power: "201 HP",
      engine: "2.8L Turbodiesel",
      seats: 7
    },
    features: [
      "4WD System",
      "Touchscreen Display",
      "Rear AC Vents",
      "Alloy Wheels"
    ]
  },
  {
    id: 5,
    title: "Daihatsu Copen",
    brand: "Daihatsu",
    model: "Copen",
    year: 2019,
    category: "Sports",
    type: "Convertible",
    condition: "Used",
    fuelType: "Petrol",
    transmission: "Manual",
    mileage: 15000,
    price: 25000,
    rating: 4.6,
    imageUrl: "/images/Copen.webp",
    description: "A lightweight, nimble, and fun convertible that delivers an exciting driving experience on scenic roads.",
    specs: {
      power: "64 HP",
      engine: "0.66L Turbo I3",
      seats: 2
    },
    features: [
      "Retractable Hardtop",
      "Sport Exhaust",
      "Lightweight Chassis",
      "Compact Dimensions"
    ]
  },
  {
    id: 6,
    title: "Daihatsu Copen",
    brand: "Daihatsu",
    model: "Copen",
    year: 2019,
    category: "Sports",
    type: "Convertible",
    condition: "Used",
    fuelType: "Petrol",
    transmission: "Manual",
    mileage: 15000,
    price: 25000,
    rating: 4.6,
    imageUrl: "/images/Copen.webp",
    description: "A lightweight, nimble, and fun convertible that delivers an exciting driving experience on scenic roads.",
    specs: {
      power: "64 HP",
      engine: "0.66L Turbo I3",
      seats: 2
    },
    features: [
      "Retractable Hardtop",
      "Sport Exhaust",
      "Lightweight Chassis",
      "Compact Dimensions"
    ]
  },
  {
    id: 7,
    title: "Honda Civic",
    brand: "Honda",
    model: "Civic RS",
    year: 2022,
    category: "Sedan",
    type: "Family",
    condition: "New",
    fuelType: "Petrol",
    transmission: "Automatic",
    mileage: 0,
    price: 40000,
    rating: 4.7,
    imageUrl: "/images/civic.jpg",
    description: "The Honda Civic RS blends a sleek, sporty look with excellent everyday fuel efficiency and high-end family comfort.",
    specs: {
      power: "178 HP",
      engine: "1.5L Turbo I4",
      seats: 5
    },
    features: [
      "Honda Sensing",
      "Sunroof",
      "Apple CarPlay",
      "Push Start"
    ]
  },
  {
    id: 8,
    title: "Daihatsu Copen",
    brand: "Daihatsu",
    model: "Copen",
    year: 2019,
    category: "Sports",
    type: "Convertible",
    condition: "Used",
    fuelType: "Petrol",
    transmission: "Manual",
    mileage: 15000,
    price: 25000,
    rating: 4.6,
    imageUrl: "/images/Copen.webp",
    description: "A lightweight, nimble, and fun convertible that delivers an exciting driving experience on scenic roads.",
    specs: {
      power: "64 HP",
      engine: "0.66L Turbo I3",
      seats: 2
    },
    features: [
      "Retractable Hardtop",
      "Sport Exhaust",
      "Lightweight Chassis",
      "Compact Dimensions"
    ]
  },
  {
    id: 9,
    title: "Honda Civic",
    brand: "Honda",
    model: "Civic RS",
    year: 2022,
    category: "Sedan",
    type: "Family",
    condition: "New",
    fuelType: "Petrol",
    transmission: "Automatic",
    mileage: 0,
    price: 40000,
    rating: 4.7,
    imageUrl: "/images/civic.jpg",
    description: "The Honda Civic RS blends a sleek, sporty look with excellent everyday fuel efficiency and high-end family comfort.",
    specs: {
      power: "178 HP",
      engine: "1.5L Turbo I4",
      seats: 5
    },
    features: [
      "Honda Sensing",
      "Sunroof",
      "Apple CarPlay",
      "Push Start"
    ]
  },
  {
    id: 10,
    title: "Honda Civic",
    brand: "Honda",
    model: "Civic RS",
    year: 2022,
    category: "Sedan",
    type: "Family",
    condition: "New",
    fuelType: "Petrol",
    transmission: "Automatic",
    mileage: 0,
    price: 40000,
    rating: 4.7,
    imageUrl: "/images/civic.jpg",
    description: "The Honda Civic RS blends a sleek, sporty look with excellent everyday fuel efficiency and high-end family comfort.",
    specs: {
      power: "178 HP",
      engine: "1.5L Turbo I4",
      seats: 5
    },
    features: [
      "Honda Sensing",
      "Sunroof",
      "Apple CarPlay",
      "Push Start"
    ]
  }
];

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // GET all cars
  if (req.url === '/api/cars' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(carsData));
  }

  // GET single car by ID
  else if (req.url.startsWith('/api/cars/') && req.method === 'GET') {
    const id = parseInt(req.url.split('/')[3]);
    const car = carsData.find(c => c.id === id);

    if (car) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(car));
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: "Car not found" }));
    }
  }

  // ADD new car
  else if (req.url === '/api/cars' && req.method === 'POST') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const newCar = JSON.parse(body);
        newCar.id = carsData.length + 1;
        carsData.push(newCar);

        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          message: "Car added successfully",
          car: newCar
        }));
      } catch (error) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: "Invalid JSON data" }));
      }
    });
  }

  // DELETE car
  else if (req.url.startsWith('/api/cars/') && req.method === 'DELETE') {
    const id = parseInt(req.url.split('/')[3]);
    carsData = carsData.filter(c => c.id !== id);

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: "Car deleted successfully" }));
  }

  // UPDATE car
  else if (req.url.startsWith('/api/cars/') && req.method === 'PUT') {
    const id = parseInt(req.url.split('/')[3]);
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const updatedData = JSON.parse(body);
        const index = carsData.findIndex(c => c.id === id);

        if (index !== -1) {
          carsData[index] = { ...carsData[index], ...updatedData };

          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            message: "Car updated successfully",
            car: carsData[index]
          }));
        } else {
          res.writeHead(404, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ message: "Car not found" }));
        }
      } catch (error) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: "Invalid JSON" }));
      }
    });
  }

  // Fallback
  else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Route not found' }));
  }
});

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
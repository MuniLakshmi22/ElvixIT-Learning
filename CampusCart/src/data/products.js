const products = [
  {
    id: 1,
    name: "College Backpack",
    category: "Hostel Essentials",
    price: 899,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    description:
      "Durable college backpack with multiple compartments for books, laptop and daily essentials.",
  },

  {
    id: 2,
    name: "Notebook Set",
    category: "Stationery",
    price: 299,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=80",
    description:
      "Set of premium notebooks suitable for lectures, assignments and personal notes.",
  },

  {
    id: 3,
    name: "Stainless Steel Water Bottle",
    category: "Hostel Essentials",
    price: 449,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",
    description:
      "Reusable stainless steel bottle designed to keep your drinks fresh throughout the day.",
  },

  {
    id: 4,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 599,
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80",
    description:
      "Comfortable wireless mouse suitable for laptops, coding and everyday college work.",
  },

  {
    id: 5,
    name: "Study Lamp",
    category: "Hostel Essentials",
    price: 749,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    description:
      "Compact LED study lamp with an adjustable design for comfortable night-time studying.",
  },

  {
    id: 6,
    name: "Gel Pen Pack",
    category: "Stationery",
    price: 149,
    rating: 4.2,
    image:
      "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=800&q=80",
    description:
      "Smooth-writing gel pens for assignments, notes and examinations.",
  },

  {
    id: 7,
    name: "Laptop Stand",
    category: "Electronics",
    price: 699,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=800&q=80",
    description:
      "Ergonomic laptop stand that improves viewing height and desk organization.",
  },

  {
    id: 8,
    name: "Scientific Calculator",
    category: "Study Materials",
    price: 799,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=800&q=80",
    description:
      "Scientific calculator designed for engineering and science students.",
  },

  {
    id: 9,
    name: "USB Flash Drive 64GB",
    category: "Electronics",
    price: 549,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1624823183493-ed5832f48f18?auto=format&fit=crop&w=800&q=80",
    description:
      "Portable 64GB USB flash drive for storing assignments, projects and documents.",
  },

  {
    id: 10,
    name: "Desk Organizer",
    category: "Stationery",
    price: 349,
    rating: 4.1,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    description:
      "Simple desk organizer for keeping stationery and study materials arranged.",
  },

  {
    id: 11,
    name: "College Hoodie",
    category: "Fashion",
    price: 999,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
    description:
      "Comfortable casual hoodie suitable for college and everyday wear.",
  },

  {
    id: 12,
    name: "Earphones",
    category: "Electronics",
    price: 699,
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
    description:
      "Lightweight earphones for music, online classes and entertainment.",
  },
  
  {
  id: 13,
  name: "College T-Shirt",
  category: "Fashion",
  price: 499,
  rating: 4.4,
  image:
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
  description:
    "Comfortable cotton college T-shirt suitable for everyday campus wear.",
},

{
  id: 14,
  name: "Casual Sneakers",
  category: "Fashion",
  price: 1299,
  rating: 4.5,
  image:
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
  description:
    "Stylish and comfortable casual sneakers designed for everyday college use.",
},

{
  id: 15,
  name: "College Cap",
  category: "Fashion",
  price: 299,
  rating: 4.2,
  image:
    "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=800&q=80",
  description:
    "Trendy adjustable college cap that adds a casual style to your everyday outfit.",
},

{
  id: 16,
  name: "Engineering Drawing Kit",
  category: "Study Materials",
  price: 599,
  rating: 4.6,
  image:
    "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80",
  description:
    "Complete drawing kit with essential tools for engineering drawing and technical subjects.",
},

{
  id: 17,
  name: "Study Planner",
  category: "Study Materials",
  price: 249,
  rating: 4.4,
  image:
    "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80",
  description:
    "Weekly and monthly study planner to organize classes, assignments, exams and goals.",
},

{
  id: 18,
  name: "Sticky Notes Set",
  category: "Study Materials",
  price: 199,
  rating: 4.3,
  image:
    "https://images.unsplash.com/photo-1586282391129-76a6df230234?auto=format&fit=crop&w=800&q=80",
  description:
    "Colorful sticky notes for marking important topics, reminders and study notes.",
},
];

export default products;
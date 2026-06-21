import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

// Complete 16 Services catalog
const INITIAL_SERVICES = [
  {
    id: 1,
    name: 'General Cleaning',
    category: 'residential',
    subcategory: 'Essential',
    price: 79,
    priceRange: '$79-$150',
    duration: '2-3 hours',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4502f548ffef2a418e9aabb0071055b0-XNTagz2ihvE8qw5Mlk2CMi6iwWrAIs.jpg',
    description: 'Professional home cleaning service with cleaning supplies',
    benefits: ['Sparkling clean home', 'Professional equipment', 'Eco-friendly products', 'Flexible scheduling'],
    procedures: ['Dusting', 'Vacuuming', 'Mopping', 'Kitchen cleaning', 'Bathroom sanitization'],
    targetCustomers: 'Busy professionals and families',
  },
  {
    id: 2,
    name: 'Floor Cleaning',
    category: 'commercial',
    subcategory: 'Professional',
    price: 99,
    priceRange: '$99-$200',
    duration: '2-3 hours',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/c241134e94ed57d613c8bbc5ea0bd8d4-9QsqPGpQQcrqm6HMmN6B0u8DVP4OWA.jpg',
    description: 'Professional floor cleaning and polishing service',
    benefits: ['Professional appearance', 'Increased productivity', 'Healthy workspace', 'Customizable schedule'],
    procedures: ['Floor cleaning', 'Polishing', 'Scrubbing', 'Waxing', 'Common area maintenance'],
    targetCustomers: 'Homes and commercial spaces',
  },
  {
    id: 3,
    name: 'Commercial Cleaning',
    category: 'commercial',
    subcategory: 'Premium',
    price: 129,
    priceRange: '$129-$300',
    duration: '2-4 hours',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/850753cb39daa47c83f046557e1a64c1-nPKQUuLyDIdahctUWlyKlN7f7d0gQh.jpg',
    description: 'Expert cleaning for offices and commercial facilities',
    benefits: ['Ultra-clean results', 'Reaches hidden areas', 'Allergen removal', 'Sanitized surfaces'],
    procedures: ['Behind appliances', 'Inside cabinets', 'Wall washing', 'Floor treatment', 'Baseboard cleaning'],
    targetCustomers: 'Office buildings and facilities',
  },
  {
    id: 4,
    name: 'Office Cleaning',
    category: 'residential',
    subcategory: 'Specialized',
    price: 89,
    priceRange: '$89-$180',
    duration: '1-2 hours',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/41df1d25cd9d6b931b40af70c6f863b3-D7TEDtzbm88G6SC0kC2v7wIQ475F7K.jpg',
    description: 'Specialized office cleaning with professional team',
    benefits: ['Extends carpet life', 'Stain removal', 'Odor elimination', 'Fast drying'],
    procedures: ['Desk sanitization', 'Floor cleaning', 'Window cleaning', 'Waste removal', 'Surface disinfection'],
    targetCustomers: 'Corporate offices and businesses',
  },
  {
    id: 5,
    name: 'Disinfection Service',
    category: 'commercial',
    subcategory: 'Enterprise',
    price: 119,
    priceRange: '$119-$250',
    duration: '1-2 hours',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5767cfb40ec86d14e8004eca22c3677a-ilXvAPYBstWmdXnBIHOxUBD9Qg8uDt.jpg',
    description: 'Professional disinfection and sanitization service',
    benefits: ['Professional results', 'Health-focused', 'Flexible timing', 'Compliant with standards'],
    procedures: ['Surface disinfection', 'Air sanitization', 'Deep spray', 'Waste management', 'Safety protocols'],
    targetCustomers: 'Healthcare and high-traffic spaces',
  },
  {
    id: 6,
    name: 'Surface Sanitization',
    category: 'residential',
    subcategory: 'Specialized',
    price: 109,
    priceRange: '$109-$220',
    duration: '1.5-2 hours',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6bd8c7912a1a9c2edce0986067f502a0-BLMQd2nPJBKSyd491CdUITtTl2UKpJ.jpg',
    description: 'Deep sanitization of all surfaces with eco-friendly products',
    benefits: ['Streak-free shine', 'Safety assured', 'Frame cleaning', 'Weather protection'],
    procedures: ['Interior sanitization', 'Exterior sanitization', 'High-touch surfaces', 'Disinfectant application'],
    targetCustomers: 'Homeowners and offices',
  },
  {
    id: 7,
    name: 'Detail Cleaning',
    category: 'residential',
    subcategory: 'Specialized',
    price: 99,
    priceRange: '$99-$200',
    duration: '1-2 hours',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/db4a3960af2b353891eabb1b207dcaab-7QpHpO5LAxXHpPAbdvY6DNaN6vWBBa.jpg',
    description: 'Thorough detail cleaning of high-touch surfaces',
    benefits: ['Comprehensive coverage', 'Detailed approach', 'Professional care', 'Quality assurance'],
    procedures: ['Window cleaning', 'Detail wiping', 'Spot treatment', 'Protective coating'],
    targetCustomers: 'Detail-oriented homeowners',
  },
  {
    id: 8,
    name: 'Antimicrobial Treatment',
    category: 'commercial',
    subcategory: 'Enterprise',
    price: 139,
    priceRange: '$139-$300',
    duration: '2-3 hours',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6e99d733b6b0524f3594b93e176be64d-iefeZdImlJoLwMGwVIx2kKCiqj0qq0.jpg',
    description: 'Advanced antimicrobial coating and treatment services',
    benefits: ['Fresh start', 'All-inclusive', 'Customizable scope', 'Quick turnaround'],
    procedures: ['Deep clean all areas', 'Kitchen deep clean', 'Bathroom sanitization', 'Floor treatment'],
    targetCustomers: 'New homeowners and renters',
  },
  {
    id: 8,
    name: 'Move-Out Cleaning',
    category: 'residential',
    subcategory: 'Specialized',
    price: 280,
    priceRange: '$280-$450',
    duration: '3-4 hours',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4502f548ffef2a418e9aabb0071055b0-Ru95jpFLhqksYXjzKXglP6D4ILbqtE.jpg',
    description: 'Professional move-out cleaning for security deposits',
    benefits: ['Deposit protection', 'Thorough coverage', 'Landlord approved', 'Professional finish'],
    procedures: ['Complete deep clean', 'Appliance cleaning', 'Wall spot removal', 'Final walkthrough'],
    targetCustomers: 'Renters and movers',
  },
  {
    id: 9,
    name: 'Event Cleaning',
    category: 'commercial',
    subcategory: 'Specialized',
    price: 350,
    priceRange: '$350-$600',
    duration: '3-4 hours',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6bd8c7912a1a9c2edce0986067f502a0-hYbWfw31W3ZI3S5L0dIkBx5G7nf1KI.jpg',
    description: 'Professional cleaning for events before and after',
    benefits: ['Event ready', 'Quick turnaround', 'Post-event cleanup', 'Premium finish'],
    procedures: ['Venue preparation', 'Setup cleaning', 'Post-event cleanup', 'Trash removal'],
    targetCustomers: 'Event venues and organizers',
  },
  {
    id: 10,
    name: 'Hotel Cleaning',
    category: 'commercial',
    subcategory: 'Enterprise',
    price: 450,
    priceRange: '$450-$800',
    duration: '4-6 hours',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6bd8c7912a1a9c2edce0986067f502a0-hYbWfw31W3ZI3S5L0dIkBx5G7nf1KI.jpg',
    description: 'Commercial-grade hotel room and facility cleaning',
    benefits: ['Guest satisfaction', 'Hygiene standards', 'Daily service', 'Quality assurance'],
    procedures: ['Room cleaning', 'Linen change', 'Facility maintenance', 'Inspection protocols'],
    targetCustomers: 'Hotels and hospitality businesses',
  },
  {
    id: 11,
    name: 'Hospital Cleaning',
    category: 'commercial',
    subcategory: 'Enterprise',
    price: 500,
    priceRange: '$500-$900',
    duration: '4-6 hours',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6bd8c7912a1a9c2edce0986067f502a0-hYbWfw31W3ZI3S5L0dIkBx5G7nf1KI.jpg',
    description: 'Medical-grade hospital and healthcare facility cleaning',
    benefits: ['Infection control', 'Safety certified', 'Compliant products', 'Specialized training'],
    procedures: ['Sterilization', 'Biohazard handling', 'Surface disinfection', 'Equipment cleaning'],
    targetCustomers: 'Hospitals and healthcare facilities',
  },
  {
    id: 12,
    name: 'School Cleaning',
    category: 'commercial',
    subcategory: 'Professional',
    price: 380,
    priceRange: '$380-$650',
    duration: '4-5 hours',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6bd8c7912a1a9c2edce0986067f502a0-hYbWfw31W3ZI3S5L0dIkBx5G7nf1KI.jpg',
    description: 'Educational facility cleaning tailored for schools',
    benefits: ['Student safety', 'Allergen reduction', 'After-hours service', 'Customizable schedule'],
    procedures: ['Classroom cleaning', 'Hallway sanitization', 'Restroom cleaning', 'Common area maintenance'],
    targetCustomers: 'Schools and educational institutions',
  },
  {
    id: 13,
    name: 'Industrial Cleaning',
    category: 'commercial',
    subcategory: 'Enterprise',
    price: 600,
    priceRange: '$600-$1200',
    duration: '5-8 hours',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/c241134e94ed57d613c8bbc5ea0bd8d4-4nM1pAccBMzvzGhJ19UhdYOp5lyMAP.jpg',
    description: 'Heavy-duty industrial facility cleaning',
    benefits: ['Equipment maintenance', 'Safety compliance', 'Workplace efficiency', 'Professional handling'],
    procedures: ['Machine cleaning', 'Floor treatment', 'Waste management', 'Safety protocols'],
    targetCustomers: 'Manufacturing and industrial plants',
  },
  {
    id: 14,
    name: 'Sanitization Services',
    category: 'commercial',
    subcategory: 'Professional',
    price: 280,
    priceRange: '$280-$500',
    duration: '2-3 hours',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6bd8c7912a1a9c2edce0986067f502a0-hYbWfw31W3ZI3S5L0dIkBx5G7nf1KI.jpg',
    description: 'Professional sanitization and disinfection services',
    benefits: ['Germ elimination', 'Health protection', 'Eco-friendly options', 'Fast service'],
    procedures: ['Surface disinfection', 'Air treatment', 'Equipment sanitization', 'Protective measures'],
    targetCustomers: 'Businesses and healthcare facilities',
  },
  {
    id: 15,
    name: 'Post-Construction Cleaning',
    category: 'commercial',
    subcategory: 'Specialized',
    price: 450,
    priceRange: '$450-$800',
    duration: '4-6 hours',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/c241134e94ed57d613c8bbc5ea0bd8d4-4nM1pAccBMzvzGhJ19UhdYOp5lyMAP.jpg',
    description: 'Complete post-construction cleanup and debris removal',
    benefits: ['Move-in ready', 'Debris removal', 'Surface finishing', 'Quality inspection'],
    procedures: ['Debris removal', 'Dust elimination', 'Polish surfaces', 'Final inspection'],
    targetCustomers: 'Contractors and property developers',
  },
  {
    id: 16,
    name: 'Eco-Friendly Cleaning',
    category: 'residential',
    subcategory: 'Premium',
    price: 200,
    priceRange: '$200-$350',
    duration: '2-3 hours',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4502f548ffef2a418e9aabb0071055b0-Ru95jpFLhqksYXjzKXglP6D4ILbqtE.jpg',
    description: 'Sustainable and environmentally friendly cleaning',
    benefits: ['Zero harmful chemicals', 'Pet safe', 'Kids safe', 'Environment friendly'],
    procedures: ['Organic cleaning agents', 'Plant-based products', 'Sustainable practices', 'Green disposal'],
    targetCustomers: 'Eco-conscious homeowners',
  },
]

// Enhanced gallery with 20+ items
const INITIAL_GALLERY = [
  { id: 1, image: 'https://images.unsplash.com/photo-1584622181563-430f63602d4b?w=800&h=600&fit=crop', category: 'home', title: 'Elegant Home Living Room', before: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4502f548ffef2a418e9aabb0071055b0-Ru95jpFLhqksYXjzKXglP6D4ILbqtE.jpg', description: 'Professional home cleaning transformation' },
  { id: 2, image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&h=600&fit=crop', category: 'office', title: 'Corporate Office Workspace', before: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6bd8c7912a1a9c2edce0986067f502a0-hYbWfw31W3ZI3S5L0dIkBx5G7nf1KI.jpg', description: 'Clean and organized office environment' },
  { id: 3, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop', category: 'carpet', title: 'Pristine Carpet After Cleaning', before: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6bd8c7912a1a9c2edce0986067f502a0-hYbWfw31W3ZI3S5L0dIkBx5G7nf1KI.jpg', description: 'Carpet restoration and deep cleaning' },
  { id: 4, image: 'https://images.unsplash.com/photo-1581578731548-c64695c952952?w=800&h=600&fit=crop', category: 'commercial', title: 'Commercial Space Transformation', before: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6bd8c7912a1a9c2edce0986067f502a0-hYbWfw31W3ZI3S5L0dIkBx5G7nf1KI.jpg', description: 'Large-scale commercial cleaning project' },
  { id: 5, image: 'https://images.unsplash.com/photo-1563050487-a2d98dd5a5d3?w=800&h=600&fit=crop', category: 'home', title: 'Kitchen Shine & Sparkle', before: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4502f548ffef2a418e9aabb0071055b0-Ru95jpFLhqksYXjzKXglP6D4ILbqtE.jpg', description: 'Kitchen deep cleaning and sanitization' },
  { id: 6, image: 'https://images.unsplash.com/photo-1584622181563-430f63602d4b?w=800&h=600&fit=crop', category: 'deep', title: 'Deep Clean Results', before: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4502f548ffef2a418e9aabb0071055b0-Ru95jpFLhqksYXjzKXglP6D4ILbqtE.jpg', description: 'Comprehensive deep cleaning service' },
  { id: 7, image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&h=600&fit=crop', category: 'office', title: 'Professional Office Cleaning', before: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6bd8c7912a1a9c2edce0986067f502a0-hYbWfw31W3ZI3S5L0dIkBx5G7nf1KI.jpg', description: 'Office space revitalization' },
  { id: 8, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop', category: 'carpet', title: 'Spotless Floors', before: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6bd8c7912a1a9c2edce0986067f502a0-hYbWfw31W3ZI3S5L0dIkBx5G7nf1KI.jpg', description: 'Professional floor and carpet care' },
]

export function AppProvider({ children }) {
  const [user, setUser] = useState(null)
  const [bookings, setBookings] = useState([])
  const [services, setServices] = useState(INITIAL_SERVICES)
  const [gallery, setGallery] = useState(INITIAL_GALLERY)
  const [notifications, setNotifications] = useState([])
  const [allUsers, setAllUsers] = useState([])
  const [contacts, setContacts] = useState([])

  // Load from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('cleanpro_user')
    const savedBookings = localStorage.getItem('cleanpro_bookings')
    const savedServices = localStorage.getItem('cleanpro_services')
    const savedGallery = localStorage.getItem('cleanpro_gallery')
    const savedAllUsers = localStorage.getItem('cleanpro_all_users')
    const savedContacts = localStorage.getItem('cleanpro_contacts')

    if (savedUser) setUser(JSON.parse(savedUser))
    if (savedBookings) setBookings(JSON.parse(savedBookings))
    if (savedServices) setServices(JSON.parse(savedServices))
    if (savedGallery) setGallery(JSON.parse(savedGallery))
    if (savedAllUsers) setAllUsers(JSON.parse(savedAllUsers))
    if (savedContacts) setContacts(JSON.parse(savedContacts))

    // Initialize admin user if not exists
    if (!savedAllUsers) {
      const initialUsers = [{
        id: 1,
        name: 'Admin',
        email: 'admin@cleanpro.com',
        role: 'admin',
        avatar: 'A',
        phone: '+1 (555) 123-4567',
        createdAt: new Date().toISOString(),
      }]
      setAllUsers(initialUsers)
      localStorage.setItem('cleanpro_all_users', JSON.stringify(initialUsers))
    }
  }, [])

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (user) localStorage.setItem('cleanpro_user', JSON.stringify(user))
  }, [user])

  useEffect(() => {
    localStorage.setItem('cleanpro_bookings', JSON.stringify(bookings))
  }, [bookings])

  useEffect(() => {
    localStorage.setItem('cleanpro_services', JSON.stringify(services))
  }, [services])

  useEffect(() => {
    localStorage.setItem('cleanpro_gallery', JSON.stringify(gallery))
  }, [gallery])

  useEffect(() => {
    localStorage.setItem('cleanpro_all_users', JSON.stringify(allUsers))
  }, [allUsers])

  useEffect(() => {
    localStorage.setItem('cleanpro_contacts', JSON.stringify(contacts))
  }, [contacts])

  // Authentication
  const login = (email, password) => {
    if (email === 'admin@cleanpro.com' && password === 'password123') {
      const adminUser = {
        id: 1,
        name: 'Admin',
        email,
        role: 'admin',
        avatar: 'A',
        phone: '+1 (555) 123-4567',
        joinDate: new Date().toISOString(),
      }
      setUser(adminUser)
      addNotification('Welcome back, Admin!', 'success')
      return true
    }
    
    // Check existing users
    const existingUser = allUsers.find(u => u.email === email)
    if (existingUser) {
      setUser({ ...existingUser, role: 'user' })
      addNotification(`Welcome back, ${existingUser.name}!`, 'success')
      return true
    }

    // Create new user on login with any email
    const emailStr = String(email || '')
    if (emailStr.indexOf('@') > -1) {
      const namePart = emailStr.split('@')[0] || 'User'
      const newUser = {
        id: Math.random(),
        name: namePart,
        email: emailStr,
        role: 'user',
        avatar: emailStr.charAt(0).toUpperCase() || 'U',
        phone: '',
        address: '',
        createdAt: new Date().toISOString(),
      }
      setAllUsers([...allUsers, newUser])
      setUser(newUser)
      addNotification(`Welcome, ${newUser.name}!`, 'success')
      return true
    }
    return false
  }

  const register = (name, email, phone, password) => {
    const newUser = {
      id: Math.random(),
      name,
      email,
      phone,
      role: 'user',
      avatar: name[0].toUpperCase(),
      address: '',
      createdAt: new Date().toISOString(),
    }
    setAllUsers([...allUsers, newUser])
    setUser(newUser)
    addNotification(`Account created! Welcome, ${name}!`, 'success')
    return true
  }

  const updateUserProfile = (updates) => {
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    setAllUsers(allUsers.map(u => u.id === user.id ? updatedUser : u))
    addNotification('Profile updated successfully!', 'success')
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('cleanpro_user')
    addNotification('Logged out successfully', 'info')
  }

  // Bookings
  const createBooking = (bookingData) => {
    const service = services.find(s => s.id === bookingData.serviceId)
    const newBooking = {
      id: Date.now(),
      ...bookingData,
      userId: user?.id,
      customerName: user?.name || bookingData.customerName,
      customerEmail: user?.email || bookingData.customerEmail,
      customerPhone: user?.phone || bookingData.customerPhone,
      status: 'pending',
      price: service?.price || 0,
      createdAt: new Date().toISOString(),
    }
    setBookings([newBooking, ...bookings])
    addNotification('Booking created successfully!', 'success')
    return newBooking
  }

  const updateBookingStatus = (bookingId, status) => {
    setBookings(bookings.map(b => b.id === bookingId ? { ...b, status } : b))
    addNotification(`Booking ${status} successfully!`, 'success')
  }

  const updateBooking = (bookingId, updates) => {
    setBookings(bookings.map(b => b.id === bookingId ? { ...b, ...updates } : b))
    addNotification('Booking updated!', 'success')
  }

  const deleteBooking = (bookingId) => {
    setBookings(bookings.filter(b => b.id !== bookingId))
    addNotification('Booking deleted', 'info')
  }

  // Services
  const addService = (serviceData) => {
    const newService = {
      id: Date.now(),
      ...serviceData,
      createdAt: new Date().toISOString(),
    }
    setServices([...services, newService])
    addNotification('Service added successfully!', 'success')
    return newService
  }

  const updateService = (serviceId, serviceData) => {
    setServices(services.map(s => s.id === serviceId ? { ...s, ...serviceData } : s))
    addNotification('Service updated!', 'success')
  }

  const deleteService = (serviceId) => {
    setServices(services.filter(s => s.id !== serviceId))
    addNotification('Service deleted', 'info')
  }

  // Gallery
  const addGalleryItem = (itemData) => {
    const newItem = {
      id: Date.now(),
      ...itemData,
      createdAt: new Date().toISOString(),
    }
    setGallery([...gallery, newItem])
    addNotification('Image added to gallery!', 'success')
    return newItem
  }

  const deleteGalleryItem = (itemId) => {
    setGallery(gallery.filter(i => i.id !== itemId))
    addNotification('Image removed from gallery', 'info')
  }

  // Contact Messages
  const addContact = (contactData) => {
    const newContact = {
      id: Date.now(),
      ...contactData,
      createdAt: new Date().toISOString(),
      status: 'new',
    }
    setContacts([newContact, ...contacts])
    addNotification('Message sent successfully!', 'success')
    return newContact
  }

  // Notifications
  const addNotification = (message, type = 'info') => {
    const notification = { id: Date.now(), message, type, read: false }
    setNotifications([notification, ...notifications])
    setTimeout(() => {
      setNotifications(n => n.filter(notif => notif.id !== notification.id))
    }, 5000)
  }

  const markNotificationRead = (notificationId) => {
    setNotifications(notifications.map(n => n.id === notificationId ? { ...n, read: true } : n))
  }

  // Analytics
  const getAnalytics = () => {
    const totalBookings = bookings.length
    const totalRevenue = bookings.reduce((sum, b) => sum + (b.price || 0), 0)
    const pendingBookings = bookings.filter(b => b.status === 'pending').length
    const approvedBookings = bookings.filter(b => b.status === 'approved').length
    const completedBookings = bookings.filter(b => b.status === 'completed').length
    const totalCustomers = new Set(bookings.map(b => b.userId)).size

    // Monthly breakdown
    const monthlyData = {}
    bookings.forEach(b => {
      const month = new Date(b.createdAt).toLocaleString('default', { month: 'short', year: '2-digit' })
      monthlyData[month] = (monthlyData[month] || 0) + 1
    })

    // Service popularity
    const servicePopularity = {}
    bookings.forEach(b => {
      const serviceName = services.find(s => s.id === b.serviceId)?.name || 'Unknown'
      servicePopularity[serviceName] = (servicePopularity[serviceName] || 0) + 1
    })

    return {
      totalBookings,
      totalRevenue,
      pendingBookings,
      approvedBookings,
      completedBookings,
      totalCustomers,
      monthlyData,
      servicePopularity,
      totalServices: services.length,
      totalGalleryItems: gallery.length,
      totalUsers: allUsers.length,
      totalContacts: contacts.length,
    }
  }

  // User bookings
  const getUserBookings = (userId) => {
    return bookings.filter(b => b.userId === userId)
  }

  // Search utilities
  const searchServices = (query) => {
    const lowerQuery = query.toLowerCase()
    return services.filter(s =>
      s.name.toLowerCase().includes(lowerQuery) ||
      s.description.toLowerCase().includes(lowerQuery) ||
      s.category.toLowerCase().includes(lowerQuery)
    )
  }

  const filterGalleryByCategory = (category) => {
    if (category === 'all') return gallery
    return gallery.filter(g => g.category === category)
  }

  const value = {
    // User management
    user,
    allUsers,
    login,
    register,
    logout,
    updateUserProfile,
    
    // Bookings
    bookings,
    createBooking,
    updateBookingStatus,
    updateBooking,
    deleteBooking,
    getUserBookings,
    
    // Services
    services,
    addService,
    updateService,
    deleteService,
    searchServices,
    
    // Gallery
    gallery,
    addGalleryItem,
    deleteGalleryItem,
    filterGalleryByCategory,
    
    // Contact & Messages
    contacts,
    addContact,
    
    // Notifications
    notifications,
    addNotification,
    markNotificationRead,
    
    // Analytics
    getAnalytics,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used within AppProvider')
  return context
}

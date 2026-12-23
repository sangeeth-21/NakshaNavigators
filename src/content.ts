import {
  BadgeCheck, Cpu, Earth, FileCheck2, MessagesSquare, Network, PackageCheck, Plane, Ship,
  ShieldCheck, SlidersHorizontal, Truck, UserCog, Users, Wallet, Warehouse, Waypoints, Weight,
} from 'lucide-react'

export const CONTACT = {
  email: 'hello@nakshanavigators.com',
  phone: '+1 (555) 123-4567',
  whatsapp: '15551234567',
  office: 'One World Trade Plaza, Suite 4200, Global Logistics District',
}

export const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Why Us', href: '#why' },
  { label: 'How It Works', href: '#how' },
  { label: 'Contact', href: '#contact' },
]

export const PILLARS = [
  { icon: Earth, title: 'Global Reach', desc: 'Presence across major trade lanes and continents.' },
  { icon: Network, title: 'Reliable Network', desc: 'Trusted carriers, agents and partners worldwide.' },
  { icon: Users, title: 'Customer-Focused', desc: 'Personalized service built around your business.' },
  { icon: Cpu, title: 'Technology-Driven', desc: 'Modern tracking and data-led operations.' },
]

export const SERVICES = [
  { icon: Plane, title: 'Air Freight', desc: 'Fast and reliable air cargo solutions for time-sensitive shipments.', img: '/images/air.jpg' },
  { icon: Ship, title: 'Sea Freight', desc: 'Cost-efficient ocean freight for large-volume international shipments.', img: '/images/sea.jpg' },
  { icon: Truck, title: 'Road Transport', desc: 'Flexible inland transportation for regional and cross-border movement.', img: '/images/road.jpg' },
  { icon: FileCheck2, title: 'Customs Clearance', desc: 'Professional customs assistance to ensure smooth trade compliance.' },
  { icon: Warehouse, title: 'Warehousing', desc: 'Secure storage solutions with full inventory management support.', img: '/images/warehouse.jpg' },
  { icon: PackageCheck, title: 'Last-Mile Delivery', desc: 'Reliable final delivery ensuring goods reach customers efficiently.' },
  { icon: Weight, title: 'Project Cargo', desc: 'Specialized handling and transport for oversized, complex shipments.' },
  { icon: ShieldCheck, title: 'Freight Insurance', desc: 'Cargo protection providing security and peace of mind in transit.' },
]

export const INDUSTRIES = [
  { title: 'Manufacturers', desc: 'Helping manufacturers optimize supply chains and move raw materials and finished products across global markets with precision.', img: '/images/warehouse.jpg' },
  { title: 'Retailers', desc: 'Supporting retail businesses with reliable inventory movement and distribution that keeps shelves stocked and customers happy.', img: '/images/road.jpg' },
  { title: 'Wholesalers', desc: 'Providing scalable logistics for bulk shipments and international sourcing, engineered for volume and dependability.', img: '/images/sea.jpg' },
]

export const REASONS = [
  { icon: Earth, title: 'Global Logistics Network' },
  { icon: Waypoints, title: 'End-to-End Freight Management' },
  { icon: MessagesSquare, title: 'Transparent Communication' },
  { icon: BadgeCheck, title: 'Reliable Delivery Performance' },
  { icon: Wallet, title: 'Competitive Pricing' },
  { icon: SlidersHorizontal, title: 'Customized Supply Chain Solutions' },
  { icon: UserCog, title: 'Experienced Logistics Professionals' },
]

export const STATS = [
  { value: 50, suffix: '+', label: 'Global Routes' },
  { value: 24, suffix: '/7', label: 'Shipment Support' },
  { value: 99, suffix: '%', label: 'Delivery Excellence' },
]

export const ASSURANCES = ['ISO-aligned processes', 'Insured cargo', '24/7 tracking', 'Dedicated account managers']

export const STEPS = [
  { title: 'Request a Quote', desc: 'Tell us your origin, destination and cargo. Get a tailored solution fast.' },
  { title: 'Shipment Planning', desc: 'Our experts design the optimal route, mode and cost structure.' },
  { title: 'Pickup & Documentation', desc: 'We handle collection, paperwork and customs compliance end-to-end.' },
  { title: 'Transportation & Tracking', desc: 'Real-time visibility as your cargo moves across borders.' },
  { title: 'Safe Delivery', desc: 'On-time, secure delivery to the final destination — every time.' },
]

export const SHIPMENT_TYPES = ['Air Freight', 'Sea Freight', 'Road Transport', 'Project Cargo', 'Warehousing', 'Customs Clearance']

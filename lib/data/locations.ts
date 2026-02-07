export interface Location {
    id: string
    slug: string
    name: string
    address: string
    phone: string
    hours: string
    mapEmbedUrl: string // Placeholder for now
    imageUrl: string // Placeholder
    features: string[]
}

export const LOCATIONS: Location[] = [
    {
        id: "1",
        slug: "jagatpura",
        name: "Let's Brew Coffee - Jagatpura",
        address: "Shop 12, Gary Complex, Jagatpura, Jaipur, Rajasthan 302017",
        phone: "+91 98765 43210",
        hours: "10:00 AM - 11:00 PM",
        mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.8872290483546!2d75.81977131504443!3d26.85273798315579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db66fe2879c7f%3A0xdfc84dfa11n23j!2sJagatpura!5e0!3m2!1sen!2sin!4v1625555555555",
        imageUrl: "/placeholder-location.jpg",
        features: ["WiFi", "Outdoor Seating", "Parking"]
    },
    {
        id: "2",
        slug: "pratap-nagar",
        name: "Let's Brew Coffee - Pratap Nagar",
        address: "Sector 3, Pratap Nagar, Jaipur, Rajasthan 302033",
        phone: "+91 98765 43211",
        hours: "10:00 AM - 11:00 PM",
        mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3560.123456789!2d75.80123456789!3d26.80123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1",
        imageUrl: "/placeholder-location.jpg",
        features: ["WiFi", "Live Music", "Parking"]
    },
    {
        id: "3",
        slug: "vaishali-nagar",
        name: "Let's Brew Coffee - Vaishali Nagar",
        address: "C-Scheme, Vaishali Nagar, Jaipur, Rajasthan 302021",
        phone: "+91 98765 43212",
        hours: "09:00 AM - 11:00 PM",
        mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.987654321!2d75.75123456789!3d26.90123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1",
        imageUrl: "/placeholder-location.jpg",
        features: ["WiFi", "Books", "Co-working Space"]
    }
]

import {
  Waves,
  Dumbbell,
  ShieldCheck,
  Car,
  Zap,
  ArrowUpDown,
  Sparkles,
  Gem,
  MonitorPlay,
  Users,
  ConciergeBell,
  Trees,
  Droplets,
  Wifi,
  ChefHat,
  Snowflake,
  DoorOpen,
  Sofa,
  Camera,
  Lock,
  Play,
  HeartPulse,
  UtensilsCrossed,
  Coffee,
  CircleDot,
} from "lucide-react";

/* Amenity → icon mapping.
   Keys must match the amenity strings used in /data/properties.ts.
   Unknown amenities fall back to a default icon. */

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "Swimming Pool": Waves,
  "Gym & Wellness": Dumbbell,
  "24/7 Security": ShieldCheck,
  "Private Parking": Car,
  "Visitor Parking": Car,
  "Backup Power": Zap,
  "Private Lift": ArrowUpDown,
  "Smart Home": Sparkles,
  "Wine Cellar": Gem,
  "Home Theatre": MonitorPlay,
  "Staff Quarters": Users,
  "Concierge Service": ConciergeBell,
  "Landscaped Garden": Trees,
  "Borehole Water": Droplets,
  "High-Speed Internet": Wifi,
  "Elegant Kitchen": ChefHat,
  "Air Conditioning": Snowflake,
  "Serviced Balcony": DoorOpen,
  "Residents' Lounge": Sofa,
  "Kids' Play Area": Play,
  "CCTV Coverage": Camera,
  "Keyless Entry": Lock,
  "Spa & Sauna": HeartPulse,
  "Formal Dining": UtensilsCrossed,
  "Morning Coffee Bar": Coffee,
};

export function getAmenityIcon(name: string) {
  return iconMap[name] ?? CircleDot;
}

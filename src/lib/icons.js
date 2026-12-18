import {
  Activity, ArrowRight, ArrowUpRight, ArrowDownRight, Bot, Briefcase, CalendarCheck, Car, CarFront,
  ChevronDown, ChevronRight, Code, Cog, Cpu, Dumbbell, Globe, GraduationCap, HandHelping, Menu,
  MessageSquare, Mic, Package, Pill, Shirt, ShoppingBag, Smartphone, Sparkles, Stethoscope, Truck,
  UserCheck, Users, Utensils, Wallet, Workflow, Wrench, X,
} from 'lucide-react';
import { Motorbike, TaxiPhone, TukTuk } from '@/lib/customIcons';

/** Add an icon here once, then pick it by name in the CMS / content JSON. */
const icons = {
  Activity, ArrowRight, ArrowUpRight, ArrowDownRight, Bot, Briefcase, CalendarCheck, Car, CarFront,
  ChevronDown, ChevronRight, Code, Cog, Cpu, Dumbbell, Globe, GraduationCap, HandHelping, Menu,
  MessageSquare, Mic, Package, Pill, Shirt, ShoppingBag, Smartphone, Sparkles, Stethoscope, Truck,
  UserCheck, Users, Utensils, Wallet, Workflow, Wrench, X, Motorbike, TaxiPhone, TukTuk,
};

export const iconNames = Object.keys(icons);

export function Icon({ name, ...props }) {
  const Component = icons[name];
  return Component ? <Component aria-hidden="true" {...props} /> : null;
}

import {
  Building2, Users, Crown, Gem, Briefcase, Sprout, Rocket, TrendingUp, Compass, MapPin, Video, Scale,
  MessagesSquare, Megaphone, Waves, Gauge, Mountain, HeartPulse, Fingerprint, Target, Infinity as InfinityIcon,
  BadgeCheck, Sun, Network, ShieldCheck, Sparkles, ClipboardList, Repeat, BellRing, ChartLine, CalendarCheck, UserCheck,
  Ear, HeartHandshake, HandHeart, Globe,
} from 'lucide-react';

// Explicit map keeps the bundle small (only icons referenced by data files).
const MAP = {
  Building2, Users, Crown, Gem, Briefcase, Sprout, Rocket, TrendingUp, Compass, MapPin, Video, Scale,
  MessagesSquare, Megaphone, Waves, Gauge, Mountain, HeartPulse, Fingerprint, Target, Infinity: InfinityIcon,
  BadgeCheck, Sun, Network, ShieldCheck, Sparkles, ClipboardList, Repeat, BellRing, LineChart: ChartLine, CalendarCheck, UserCheck,
  Ear, HeartHandshake, HandHeart, Globe,
};

export default function Icon({ name, ...props }) {
  const C = MAP[name] || Sparkles;
  return <C aria-hidden="true" strokeWidth={1.75} {...props} />;
}

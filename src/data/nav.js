import {
  LayoutDashboard, UserRound, Compass, Award, Sparkles, MessageSquareQuote, BookOpenText, CircleHelp, Share2, Send,
} from 'lucide-react';

// Order used by the top navigation bar, mobile drawer and the home dashboard's side panel.
export const NAV = [
  { to: '/', label: 'Home', icon: LayoutDashboard, panelLabel: 'Overview' },
  { to: '/about', label: 'About', icon: UserRound, panelLabel: 'About the Coach' },
  { to: '/services', label: 'Services', icon: Compass },
  { to: '/what-sets-us-apart', label: 'What Sets Us Apart', icon: Award },
  { to: '/ai-smart-coaching', label: 'AI Smart Coaching', icon: Sparkles, isNew: true },
  { to: '/testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { to: '/blog', label: 'Blog', icon: BookOpenText, panelLabel: 'Blog: Coaching Nuggets' },
  { to: '/faq', label: 'FAQs', icon: CircleHelp, panelLabel: 'FAQs: Your Questions Answered' },
  { to: '/socials', label: 'Socials', icon: Share2 },
  { to: '/inquiry', label: 'Inquiry', icon: Send },
];

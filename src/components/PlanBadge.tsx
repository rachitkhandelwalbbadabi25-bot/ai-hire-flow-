import { Crown, Zap, Shield, Sparkles } from 'lucide-react';
import { useAuth, UserPlan } from '../context/AuthContext';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

export default function PlanBadge() {
  const { plan } = useAuth();

  const getBadgeConfig = (plan: UserPlan) => {
    switch (plan) {
      case 'admin':
        return {
          label: 'Admin',
          icon: <Crown className="w-3.5 h-3.5" />,
          className: 'bg-[var(--hf-error)]/10 text-[var(--hf-error)] border-[var(--hf-error)]/30'
        };
      case 'premium':
        return {
          label: 'Premium',
          icon: <Sparkles className="w-3.5 h-3.5" />,
          className: 'bg-[var(--hf-cta)]/10 text-[var(--hf-cta)] border-[var(--hf-cta)]/30'
        };
      case 'pro':
      case 'standard':
        return {
          label: 'Pro',
          icon: <Zap className="w-3.5 h-3.5" />,
          className: 'bg-[var(--hf-cta)]/10 text-[var(--hf-cta)] border-[var(--hf-cta)]/30'
        };
      default:
        return {
          label: 'Free',
          icon: <Shield className="w-3.5 h-3.5 text-[var(--hf-text-secondary)]" />,
          className: 'bg-[var(--hf-surface-secondary)] text-[var(--hf-text)] border-[var(--hf-border)]'
        };
    }
  };

  const config = getBadgeConfig(plan);

  return (
    <Link
      to="/credits"
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-sans text-xs font-semibold hover:bg-[var(--hf-surface-secondary)] transition-all cursor-pointer",
        config.className
      )}
    >
      {config.icon}
      <span>{config.label}</span>
    </Link>
  );
}

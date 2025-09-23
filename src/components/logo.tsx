import { Leaf } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { cn } from '@/lib/utils';

interface LogoProps {
    isCollapsed?: boolean;
}

export function Logo({ isCollapsed = false }: LogoProps) {
  const { t } = useTranslation();
  return (
    <div className="flex items-center gap-2 text-primary-foreground">
      <Leaf className="h-7 w-7" />
      <span className={cn("font-sans text-xl font-bold", isCollapsed && "hidden")}>
        {t('appName')}
      </span>
    </div>
  );
}

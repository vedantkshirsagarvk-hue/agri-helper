import { Leaf } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

export function Logo() {
  const { t } = useTranslation();
  return (
    <div className="flex items-center gap-2">
      <Leaf className="h-7 w-7 text-primary" />
      <span className="font-headline text-xl font-bold text-primary group-data-[collapsible=icon]:hidden">
        {t('appName')}
      </span>
    </div>
  );
}

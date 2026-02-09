import type { ElementType } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const resultCardVariants = cva('h-full', {
  variants: {
    variant: {
      default: '',
      destructive: 'bg-destructive/10 border-destructive text-destructive-foreground',
      success: 'bg-green-500/10 border-green-500 text-green-900 dark:text-green-300',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

type ResultCardProps = {
  icon: ElementType;
  title: string;
  children: React.ReactNode;
} & VariantProps<typeof resultCardVariants>;

export function ResultCard({ icon: Icon, title, children, variant }: ResultCardProps) {
  const titleColor = variant === 'destructive' ? 'text-destructive' : variant === 'success' ? 'text-green-700 dark:text-green-300' : 'text-primary';
  
  return (
    <Card className={cn(resultCardVariants({ variant }))}>
      <CardHeader>
        <CardTitle className={cn('flex items-center gap-3 text-lg', titleColor)}>
          <Icon className="h-6 w-6" />
          <span>{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="text-sm">
        {children}
      </CardContent>
    </Card>
  );
}

import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '@shared/lib';

type TabsVariant = 'default' | 'underline';

function Tabs({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn('flex flex-col gap-2', className)}
      {...props}
    />
  );
}

function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        'flex w-full border-b bg-transparent p-0 text-sm text-muted-foreground',
        className,
      )}
      {...props}
    />
  );
}

function TabsTrigger({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger> & { variant?: TabsVariant }) {
  const base =
    'relative flex flex-1 items-center justify-center font-medium transition-colors focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none';

  const variants: Record<TabsVariant, string> = {
    default:
      'h-[calc(100%-1px)] gap-1.5 rounded-md border border-transparent px-2 py-1 ' +
      'data-[state=active]:bg-background data-[state=active]:shadow-sm focus-visible:ring-[3px] ' +
      'focus-visible:ring-ring/50 text-muted-foreground data-[state=active]:text-foreground',
    underline:
      'px-0 py-2 text-center text-muted-foreground hover:text-foreground data-[state=active]:text-foreground ' +
      'bg-transparent border-0 [border:none!important] shadow-none [box-shadow:none!important] ' +
      'before:absolute before:bottom-0 before:left-0 before:right-0 before:h-[1px] ' +
      'before:bg-muted-foreground/30 before:transition-colors before:origin-left ' +
      'data-[state=active]:before:bg-primary',
  };

  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(base, variants[variant], className)}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn('flex-1 outline-none', className)}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent };

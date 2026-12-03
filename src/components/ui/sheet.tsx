import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { usePhonePortalContainer } from '@/app/layouts/PhonePortalContext';
import { cn } from '@/lib/utils';

export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;

interface SheetContentProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  side?: 'right' | 'bottom' | 'left';
}

export const SheetContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  SheetContentProps
>(({ side = 'right', className, children, ...props }, ref) => {
  const portalContainer = usePhonePortalContainer();
  const posClass = portalContainer ? 'absolute' : 'fixed';

  const sideClasses =
    side === 'bottom'
      ? 'inset-x-0 bottom-0 max-h-[85%] w-full rounded-t-3xl border-t'
      : side === 'left'
        ? 'inset-y-0 left-0 h-full w-80 max-w-[85%] border-r'
        : 'inset-y-0 right-0 h-full w-full max-w-[320px] border-l';

  return (
    <DialogPrimitive.Portal container={portalContainer ?? undefined}>
      <DialogPrimitive.Overlay
        className={cn(posClass, 'inset-0 z-50 bg-slate-950/50 backdrop-blur-[2px]')}
      />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          posClass,
          'z-50 flex flex-col gap-4 overflow-y-auto overscroll-contain bg-card p-5 pt-6 shadow-elevated transition-transform duration-200',
          sideClasses,
          className,
        )}
        {...props}
      >
        {children}
        <DialogPrimitive.Close
          aria-label="Close panel"
          className="tap-target absolute right-3 top-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-muted/70 text-foreground hover:bg-muted"
        >
          <X className="h-4 w-4" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
});
SheetContent.displayName = 'SheetContent';

export const SheetHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('flex flex-col space-y-1 pr-12 text-left', className)} {...props} />
);

export const SheetTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title ref={ref} className={cn('text-lg font-semibold', className)} {...props} />
));
SheetTitle.displayName = 'SheetTitle';

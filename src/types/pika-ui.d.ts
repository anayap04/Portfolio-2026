declare module '@anayap10/pika-ui' {
  import * as React from 'react';

  type PikaVariant = 'primary' | 'secondary' | 'accent' | 'destructive';
  type PikaSize = 'sm' | 'md' | 'lg';

  export const Badge: React.FC<React.HTMLAttributes<HTMLSpanElement>>;
  export const Button: React.FC<
    React.ButtonHTMLAttributes<HTMLButtonElement> & {
      variant?: PikaVariant;
      size?: PikaSize;
    }
  >;
  export const ButtonGroup: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  export const CardSection: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  export const Tag: React.FC<
    Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> & {
      /** Tag renders this prop; children are ignored by the component. */
      label: React.ReactNode;
      variant?: PikaVariant | "muted";
      icon?: React.ReactNode;
      removable?: boolean;
      onRemove?: () => void;
    }
  >;
  export const Text: React.FC<React.HTMLAttributes<HTMLElement>>;
}

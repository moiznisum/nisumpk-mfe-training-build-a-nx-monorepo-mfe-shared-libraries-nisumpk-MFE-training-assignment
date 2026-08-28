export interface PriceProps {
  value: number;
}

export function Price({ value }: PriceProps) {
  return (
    <span className="shared-price" aria-label={`Price $${value.toFixed(2)}`}>
      {new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
      }).format(value)}
    </span>
  );
}

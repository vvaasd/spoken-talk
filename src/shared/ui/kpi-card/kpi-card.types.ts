export type KpiCardProps = {
  title: string;
  icon?: React.ElementType;
  value: React.ReactNode;
  valueLabel?: React.ReactNode;
  subtitle?: React.ReactNode;
  footer?: React.ReactNode;
  visualElement?: React.ReactNode;
  sideMarker?: React.ReactNode;
  valueClassName?: string;
  className?: string;
};

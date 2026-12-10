type Props = { title: string; detail: string; className?: string };

export function AvailabilityNotice({ title, detail, className = "" }: Props) {
  return <div className={`availability-notice ${className}`} role="status"><span className="availability-mark" aria-hidden="true">○</span><div><strong>{title}</strong><p>{detail}</p></div></div>;
}

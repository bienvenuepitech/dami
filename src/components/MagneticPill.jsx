import { useMagnetic } from '../hooks/useMagnetic'

/** A pill that leans toward the cursor. Renders a link, button or span. */
export default function MagneticPill({
  as: Tag = 'button',
  className = '',
  strength = 0.3,
  scale = 1.05,
  children,
  ...rest
}) {
  const ref = useMagnetic({ strength, scale })
  return (
    <Tag ref={ref} className={`pill ${className}`} {...rest}>
      <span className="pill__label">{children}</span>
    </Tag>
  )
}

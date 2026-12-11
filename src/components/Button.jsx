export default function Button({
  variant = 'primary',
  type = 'button',
  children,
  ...buttonProps
}) {
  return (
    <button className={`button button--${variant}`} type={type} {...buttonProps}>
      {children}
    </button>
  )
}

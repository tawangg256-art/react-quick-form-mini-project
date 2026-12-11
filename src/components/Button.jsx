import { BRAND_GRADIENT, FOCUS_RING } from '../styles/classNames.js'

const VARIANT_CLASSES = {
  primary: `border-transparent hover:brightness-110 ${BRAND_GRADIENT}`,
  secondary: 'border-neutral-200 bg-white hover:bg-neutral-100',
}

export default function Button({
  variant = 'primary',
  type = 'button',
  children,
  ...buttonProps
}) {
  return (
    <button className={`inline-flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-md border px-4 py-2 text-sm font-semibold ${FOCUS_RING} ${VARIANT_CLASSES[variant]}`} type={type} {...buttonProps}>
      {children}
    </button>
  )
}

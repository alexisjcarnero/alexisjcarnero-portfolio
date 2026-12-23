const styles = {
  single: 'border-t border-rule',
  double: 'border-t-4 border-double border-rule',
  heavy: 'border-t-4 border-rule',
}

/** Filete de diario. */
export function Rule({ variant = 'single' }: { variant?: keyof typeof styles }) {
  return <hr className={`my-4 ${styles[variant]}`} />
}

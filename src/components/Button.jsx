const Button = ({ 
  variant = 'primary', 
  className = '', 
  children, 
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center px-8 py-4 text-base font-bold border-4 border-black transition-all duration-150 focus:outline-none disabled:opacity-50 disabled:pointer-events-none active:translate-x-1 active:translate-y-1 active:shadow-none'
  
  const variants = {
    primary: 'bg-brutal-orange text-black hover:bg-brutal-orange-light shadow-brutal-sm',
    secondary: 'bg-brutal-cream text-black hover:bg-brutal-gray shadow-brutal-sm',
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button


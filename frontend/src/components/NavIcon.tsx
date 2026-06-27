interface NavIconProps {
  src: string
  className?: string
}

const NavIcon = ({ src, className = 'w-5 h-5' }: NavIconProps) => (
  <span
    className={`inline-block shrink-0 bg-blue-600 ${className}`}
    style={{
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center',
      maskPosition: 'center',
    }}
    aria-hidden
  />
)

export default NavIcon

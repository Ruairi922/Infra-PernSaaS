export function Card({ className='', ...props }) {
    return <div className={`card p-4 ${className}`} {...props} />;
  }
  export function CardHeader({ children, className='' }) {
    return <div className={`flex items-center justify-between mb-2 ${className}`}>{children}</div>;
  }
  export function CardTitle({ children, className='' }) {
    return <h2 className={`text-lg font-semibold ${className}`}>{children}</h2>;
  }
  export function CardContent({ children, className='' }) {
    return <div className={className}>{children}</div>;
  }
  
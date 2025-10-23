export default function Button({ as: Comp='button', variant='default', className='', ...props }){
    const base = 'btn';
    const variants = { default: base, primary: base + ' btn-primary', subtle: base + ' bg-slate-100 dark:bg-slate-700' };
    const cls = (variants[variant] || base) + ' ' + className;
    return <Comp className={cls} {...props} />;
  }
  
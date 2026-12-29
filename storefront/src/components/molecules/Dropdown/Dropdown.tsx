export const Dropdown = ({
  children,
  show,
}: {
  children: React.ReactNode;
  show: boolean;
}) => {
  if (!show) return null;

  return (
    <div className='absolute top-full end-0 bg-primary text-primary z-20 border border-primary rounded-sm w-max max-w-[calc(100vw-1rem)]'>
      {children}
    </div>
  );
};

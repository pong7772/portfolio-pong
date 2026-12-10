import { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  [propName: string]: ReactNode | string | undefined;
}

const Container = ({ children, className = '', ...others }: ContainerProps) => {
  return (
    <div
      className={`px-4 pb-24 pt-[74px] sm:px-6 sm:pt-[80px] md:mt-0 md:px-8 md:pb-12 md:pt-8 ${className}`}
      {...others}
    >
      {children}
    </div>
  );
};

export default Container;

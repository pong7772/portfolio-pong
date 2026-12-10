import { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  [propName: string]: ReactNode | string | undefined;
}

const Container = ({ children, className = '', ...others }: ContainerProps) => {
  return (
    <div
      className={`mb-10 mt-16 p-4 sm:mt-20 sm:p-6 md:mt-0 md:p-8 ${className} `}
      {...others}
    >
      {children}
    </div>
  );
};

export default Container;

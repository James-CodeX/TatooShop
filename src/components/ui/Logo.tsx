import { Scissors } from 'lucide-react';

interface LogoProps {
  className?: string;
}

const Logo = ({ className = '' }: LogoProps) => {
  return (
    <div className={`flex items-center ${className}`}>
      <Scissors className="text-accent mr-2" size={24} />
      <span className="font-display text-2xl text-white tracking-wider">INK ARTISTRY</span>
    </div>
  );
};

export default Logo;
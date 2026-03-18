import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'none';
}

export function FadeIn({ children, delay = 0, className = '', direction = 'up' }: FadeInProps) {
  const { isIntersecting, targetRef } = useIntersectionObserver();

  const getTransform = () => {
    if (direction === 'none') return '';
    return 'translateY(20px)';
  };

  const style: React.CSSProperties = {
    opacity: isIntersecting ? 1 : 0,
    transform: isIntersecting ? 'translateY(0)' : getTransform(),
    transition: `opacity 0.8s ease-out ${delay}ms, transform 0.8s ease-out ${delay}ms`,
  };

  return (
    <div ref={targetRef} style={style} className={className}>
      {children}
    </div>
  );
}

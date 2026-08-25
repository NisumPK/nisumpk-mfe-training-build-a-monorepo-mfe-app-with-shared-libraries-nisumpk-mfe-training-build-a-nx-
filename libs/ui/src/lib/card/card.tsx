import { ReactNode } from 'react';

export interface CardProps {
  children: ReactNode;
}

export function Card({ children }: CardProps) {
  return (
    <div
      data-testid="card"
      className="flex h-full min-h-[180px] flex-col gap-4 rounded-xl border border-slate-300 bg-white p-5 shadow-md"
    >
      {children}
    </div>
  );
}

export default Card;

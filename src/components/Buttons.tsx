import { ArrowDownRight, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function ButtonLink({ to, children, secondary = false, down = false }: { to: string; children: React.ReactNode; secondary?: boolean; down?: boolean }) {
  const Icon = down ? ArrowDownRight : ArrowRight
  return <Link className={`button-link${secondary ? ' button-outline' : ''}`} to={to}>{children}<Icon size={16} strokeWidth={1.7} /></Link>
}

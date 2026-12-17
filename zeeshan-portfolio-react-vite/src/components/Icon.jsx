import { Award, Trophy, Monitor, HardHat, Users, PenTool, Landmark, Stethoscope, Calculator } from 'lucide-react'
const map = { award: Award, trophy: Trophy, monitor: Monitor, hardhat: HardHat, users: Users, pen: PenTool, landmark: Landmark, stethoscope: Stethoscope, calc: Calculator }
export default function Icon({ name, size = 22 }) {
  const C = map[name] || Award
  return <C size={size} aria-hidden="true" />
}

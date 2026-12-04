import DriverAppShell from '../pages/driver/DriverAppShell'

export default function DriverMobileLayout({ children, driver }) {
  return <DriverAppShell driver={driver}>{children}</DriverAppShell>
}

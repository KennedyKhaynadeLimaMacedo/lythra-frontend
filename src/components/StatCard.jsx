import { Card } from './Card'

import styles from '../styles/components/StatCard.module.css'

function StatCard({ icon: Icon, label, value }) {
  return (
    <Card className={styles.card}>
      <span
        className={styles.iconWrapper}
        aria-hidden="true"
      >
        <Icon size={22} />
      </span>

      <span className={styles.valor}>
        {value}
      </span>

      <span className={styles.label}>
        {label}
      </span>
    </Card>
  )
}

export { StatCard }
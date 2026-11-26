import styles from '../styles/components/Card.module.css';

function Card({ children, className = '', onClick, ...props }) {
    return (
        <div 
            className={`${styles.Card} ${className}`}
            onClick={onClick} 
            {...props}
        >
            {children}
        </div>
    )
} 

export { Card }
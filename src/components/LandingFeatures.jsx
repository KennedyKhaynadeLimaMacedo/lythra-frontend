import {Card} from './Card';
import styles from '../styles/components/LandingFeatures.module.css'
const FUNCIONALIDADES = [
    {
    titulo: "Gerencie suas tarefas",
    descricao: "Crie, edite e conclua suas tarefas com poucos cliques"
    },
    {
    titulo: "Prioridades e prazo",
    descricao: "Organize suas tarefas por critérios e datas"
    },
    {
    titulo: "Busque por filtros",
    descricao: "Encontre rapidamente o que precisa com filtros simples"
    },
    {
    titulo: "Analytics de produtividade",
    descricao: "Acompanhe quantas tarefas você conclui e sua taxa de conclusão"
    }
]
function LandingFeatures() {
    return (
        <section id="funcionalidades" className={styles.LandingSection}>
        <h2 className={styles.title}>
            Tudo que você precisa para manter o ritmo organizado
        </h2>
        <div className={styles.LandingGrade}>
            {FUNCIONALIDADES.map(({titulo, descricao}) => {
                return(
                    <Card key={titulo} className={styles.item}>
                    <h2 className={styles.itemTitle}>{titulo}</h2>
                    <p className={styles.itemDescription}>{descricao}</p>
                </Card>
                )
            })}
        </div>
    </section>
)}export {LandingFeatures}
 
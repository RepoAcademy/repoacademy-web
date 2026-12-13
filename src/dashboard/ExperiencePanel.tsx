import { useEffect, useState } from "react";
import { observeExperience } from "../gamification/xp-summary";
import styles from "./dashboard.module.css";

type Experience = NonNullable<
  ReturnType<NonNullable<ReturnType<typeof observeExperience>["getValue"]>>
>;

const date = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short" });
const number = new Intl.NumberFormat("pt-BR");

function ExperienceHistory({ experience }: { experience: Experience }) {
  return (
    <>
      <dl className={styles.stats}>
        <div>
          <dt>Total acumulado</dt>
          <dd>{number.format(experience.total)} XP</dd>
        </div>
        <div>
          <dt>Conclusões de aulas</dt>
          <dd>
            {number.format(experience.subtotals["lesson-first-completed"])} XP
          </dd>
        </div>
        <div>
          <dt>Revisões programadas</dt>
          <dd>
            {number.format(experience.subtotals["scheduled-review-completed"])}{" "}
            XP
          </dd>
        </div>
      </dl>
      {experience.recent.length ? (
        <>
          <p className={styles.meta}>
            O total inclui o XP de conteúdos removidos.
          </p>
          <table className={styles.experience}>
            <caption>Evolução de XP nos últimos dias com recompensas</caption>
            <thead>
              <tr>
                <th scope="col">Dia</th>
                <th scope="col">Ganho</th>
                <th scope="col">Acumulado</th>
              </tr>
            </thead>
            <tbody>
              {experience.recent.map(({ day, earned, accumulated }) => (
                <tr key={day}>
                  <th scope="row">{date.format(day)}</th>
                  <td>+{number.format(earned)} XP</td>
                  <td>
                    <span>{number.format(accumulated)} XP</span>
                    <meter
                      aria-hidden="true"
                      min={0}
                      max={experience.total}
                      value={accumulated}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : (
        <p>
          Conclua uma aula ou faça uma revisão programada elegível para ganhar
          XP.
        </p>
      )}
    </>
  );
}

export default function ExperiencePanel() {
  const [experience, setExperience] = useState<Experience>();
  const [readFailed, setReadFailed] = useState(false);
  useEffect(() => {
    const subscription = observeExperience().subscribe({
      next: setExperience,
      error: () => setReadFailed(true),
    });
    return () => subscription.unsubscribe();
  }, []);

  return (
    <section
      className={`${styles.panel} ${styles.xpPanel}`}
      aria-labelledby="dashboard-experience"
    >
      <h2 id="dashboard-experience">Experiência</h2>
      {readFailed ? (
        <p role="alert">Não foi possível consultar o XP salvo.</p>
      ) : experience ? (
        <ExperienceHistory experience={experience} />
      ) : (
        <p role="status">Carregando XP…</p>
      )}
    </section>
  );
}

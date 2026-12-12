import { Link } from "react-router";
import styles from "../library/study.module.css";

export default function PrivacyPage() {
  return (
    <section className={styles.study}>
      <p>
        <Link to="/sobre">Voltar a Sobre o RepoAcademy</Link>
      </p>
      <h1>Privacidade</h1>
      <section className={styles.section}>
        <h2>Seu histórico neste navegador</h2>
        <p>
          Você pode estudar sem criar conta no RepoAcademy. Biblioteca,
          progresso, respostas, revisões e XP ficam no armazenamento deste
          navegador. O tema também fica no dispositivo. O aplicativo não
          sincroniza o histórico nem usa telemetria própria de aprendizagem.
        </p>
        <p>
          O armazenamento é separado por endereço do aplicativo e perfil do
          navegador. Trocar de dispositivo ou limpar os dados do site pode
          deixar o histórico indisponível. Para levar o histórico a outro
          perfil,{" "}
          <Link to="/configuracoes/backup">exporte e restaure um backup</Link>.
          O arquivo contém seu histórico em texto legível e fica sob seu
          controle.
        </p>
        <p>
          Em <Link to="/configuracoes/dados">Dados de estudo</Link>, você pode
          excluir seu histórico. A limpeza de cache em{" "}
          <Link to="/configuracoes/armazenamento">Armazenamento e cache</Link>{" "}
          remove cópias recuperáveis de conteúdo.
        </p>
      </section>
      <section className={styles.section}>
        <h2>Serviços externos</h2>
        <ul>
          <li>
            A Vercel hospeda a aplicação e recebe os dados técnicos de conexão
            necessários para servir a página.{" "}
            <a href="https://vercel.com/legal/privacy-notice" rel="noreferrer">
              Aviso da Vercel
            </a>
            .
          </li>
          <li>
            O GitHub recebe consultas para obter o catálogo e materiais públicos
            por revisão. Essas consultas não enviam seu histórico de estudo.{" "}
            <a
              href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
              rel="noreferrer"
            >
              Aviso do GitHub
            </a>
            .
          </li>
          <li>
            O YouTube é carregado quando você aciona o player ou abre o link
            externo de vídeo. O provedor pode processar dados técnicos da
            conexão.{" "}
            <a
              href="https://policies.google.com/privacy?hl=pt-BR"
              rel="noreferrer"
            >
              Aviso do Google
            </a>
            .
          </li>
        </ul>
      </section>
      <section className={styles.section}>
        <h2>Ajuda</h2>
        <p>
          Use o{" "}
          <a
            href="https://github.com/RepoAcademy/repoacademy-web/issues"
            rel="noreferrer"
          >
            canal público do projeto
          </a>{" "}
          para dúvidas gerais. Evite anexar backups, credenciais ou informações
          pessoais. Para falhas de segurança, use o{" "}
          <a
            href="https://github.com/RepoAcademy/repoacademy-web/security/advisories/new"
            rel="noreferrer"
          >
            formulário privado de vulnerabilidades
          </a>
          .
        </p>
      </section>
    </section>
  );
}

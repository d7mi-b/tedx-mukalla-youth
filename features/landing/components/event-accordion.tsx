import type { LandingContent } from "../landing-content";
import styles from "../styles/about-section.module.css";

export function EventAccordion({ content }: { content: LandingContent }) {
  const faqs = [
    { question: content.faqTitle, answer: content.faqDescription },
    { question: content.whyTitle, answer: content.whyDescription }
  ];
  return (
    <div className={styles.accordion}>
      {faqs.map(({ question, answer }, index) => (
        <details key={question} open={index === 0} className={styles.faq}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

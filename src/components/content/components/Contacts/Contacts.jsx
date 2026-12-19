import { H1 } from "../../../H1";
import styled from "styled-components";
import data from "../../../../../db.json";
import { P } from "../../../P";

const ContactsContainer = ({ className }) => {
  return (
    <section id="contacts" className={className}>
      <H1
        as="h2"
        className="contactsH"
        wrap="balance"
        color="var(--accent)"
        size="var(--fs-h2)"
        align="left"
        margin="0"
      >
        {data.contacts.title}
      </H1>
      <P
        className="contactsP"
        wrap="balance"
        color="#F2EBE4"
        size="var(--fs-lead)"
        align="left"
        margin="0"
        weight="300"
      >
        {data.contacts.text}
      </P>

      <div className="contact-links">
        <div className="media-block">
          <H1
            as="h3"
            className="mediaH"
            wrap="balance"
            color="#FFFFFF"
            size="var(--fs-h3)"
            align="left"
            margin="0"
          >
            {data.contacts.email.name}
          </H1>
          <a
            className="media-button"
            href={`mailto:${data.contacts.email.email_content.href}`}
          >
            <img
              className="icon-media"
              src={data.contacts.email.email_content.img}
            />
            <span className="email-text">
              {data.contacts.email.email_content.label}
            </span>
          </a>
        </div>

        <div className="media-block">
          <H1
            className="mediaH"
            wrap="balance"
            color="#FFFFFF"
            size="var(--fs-h3)"
            align="left"
            margin="0"
          >
            {data.contacts.social.name}
          </H1>
          <div className="social-media-list">
            {data.contacts.social.media_list.map((item) => (
              <a
                className="media-button"
                key={item.id}
                href={item.href}
                aria-label={item.label}
                target="_blank"
                rel="noreferrer"
              >
                <img className={`icon-media ${item.id}`} src={item.img} />
                <span className="media-text">{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const Contacts = styled(ContactsContainer)`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4rem;
  align-items: flex-start;
  scroll-margin-top: 60px;
  padding: clamp(32px, 4vw, 64px) clamp(16px, 2vw, 32px);
  background-color: #3c526b;

  .contact-links {
    width: 80%;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    gap: 2rem;
  }

  .media-block {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .social-media-list {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .media-button {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .email-text {
    font-family: "Jost", sans-serif;
    font-weight: 300;
    font-size: var(--fs-lead);
    color: #c6bca0;
  }

  .media-text {
    font-family: "Jost", sans-serif;
    font-weight: 300;
    font-size: var(--fs-lead);
    color: #c6bca0;
  }

  .icon-media {
    width: clamp(38px, 3vw, 44px);
    height: clamp(38px, 3vw, 44px);
  }

  @media (max-width: 600px) {
    padding: 1rem clamp(16px, 2vw, 32px) 3rem clamp(16px, 2vw, 32px);
    gap: 2.5rem;

    .contactsH {
      text-align: center;
    }

    .contact-links {
      width: 100%;
      flex-direction: row;
      align-items: center;
    }

    .mediaH {
      display: none;
    }

    .media-text {
      display: none;
    }

    .social-media-list {
      flex-direction: row;
    }
  }

  @media (max-width: 330px) {
    .email-text {
      display: none;
    }
  }
`;

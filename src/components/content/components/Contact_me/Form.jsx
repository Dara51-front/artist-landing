import styled from "styled-components";
import * as yup from "yup";
import { H1 } from "../../../H1";
import { P } from "../../../P";
import data from "../../../../../db.json";
import { useForm } from "react-hook-form";
import { Button } from "../../../Button";
import { yupResolver } from "@hookform/resolvers/yup";

const formSchema = yup.object().shape({
  name: yup.string().trim().required("Введите Ваше имя"),
  email: yup
    .string()
    .trim()
    .email("Введите корректный email")
    .required("Введите email")
    .matches(
      /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      "Email должен быть в формате qwerty@qwerty.com",
    ),
  consent: yup.boolean().oneOf([true], "Нужно согласие на обработку данных"),
  website: yup.string(),
});

const FormContainer = ({ className }) => {
  const {
    formState: { errors, isSubmitSuccessful, isSubmitting },
    register,
    handleSubmit,
    setError,
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
      consent: false,
      website: "",
    },
    resolver: yupResolver(formSchema),
  });

  const onSubmit = async (values) => {
    if (values.website) return;

    try {
      const response = await fetch("https://formspree.io/f/mljjvqvr", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          phone: values.phone,
          message: values.message,
        }),
      });

      if (!response.ok) throw new Error("Ошибка отправки");
    } catch {
      setError("root", {
        message:
          "Не удалось отправить. Попробуйте позже или напишите на почту.",
      });
    }
  };

  return (
    <div id="contact-form" className={className}>
      <picture className="img">
        <source media="(max-width: 1145px)" srcSet="/contact-img-mobil.jpg" />
        <img src="/contact-img2.jpg" alt="" />
      </picture>{" "}
      <div>
        {isSubmitSuccessful && !errors.root ? (
          <div className="send-ok">
            {" "}
            <P
              color="var(--text)"
              size="var(--fs-lead)"
              align="left"
              margin="1rem 0 0 0"
            >
              Спасибо! Сообщение отправлено.
            </P>{" "}
          </div>
        ) : (
          <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <H1
              as="h2"
              wrap="balance"
              color="var(--accent)"
              size="var(--fs-h3)"
              align="left"
              margin="0 0 0.6em 0"
            >
              {data.form.title}
            </H1>
            {data.form.fields.map((field) => (
              <div className="field" key={field.id}>
                {field.type === "textarea" ? (
                  <textarea
                    rows={3}
                    placeholder={field.label}
                    aria-label={field.label}
                    {...register(field.id)}
                  />
                ) : (
                  <input
                    type={field.type}
                    placeholder={field.label}
                    aria-label={field.label}
                    {...register(field.id)}
                  />
                )}
                <span className="error" role="alert">
                  {errors[field.id]?.message}
                </span>
              </div>
            ))}

            <div className="hp" aria-hidden="true">
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                {...register("website")}
              />
            </div>
            <label className="consent">
              <input
                className="consent-input"
                type="checkbox"
                {...register("consent")}
              />
              <a
                href="/docs/privacy-policy.pdf"
                target="_blank"
                rel="noreferrer"
              >
                {data.form.consent}
              </a>
            </label>

            <span className="error" role="alert">
              {errors.consent?.message || errors.root?.message}
            </span>

            <div className="button">
              <Button
                type="submit"
                background="var(--accent)"
                color="#fff"
                size="var(--fs-lead)"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Отправляем..." : `${data.form.button} →`}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export const Form = styled(FormContainer)`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  align-items: stretch;
  background-color: #485f7a;

  @media (max-width: 1145px) {
    border-top: 1px solid rgba(255, 255, 255, 0.4);
    display: flex;
    flex-direction: column-reverse;
    background-color: var(--bg);
  }

  .img {
    display: block;
  }

  .img img {
    display: block;
    width: 100%;
    height: auto;
  }

  .form {
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: clamp(32px, 4vw, 64px) clamp(16px, 2vw, 32px);
  }

  .field {
    display: flex;
    flex-direction: column;
  }

  input[type="text"],
  input[type="email"],
  input[type="tel"],
  textarea {
    all: unset;
    box-sizing: border-box;
    width: 100%;
    font-family: "Jost", sans-serif;
    font-size: max(16px, var(--fs-lead));
    font-weight: 300;
    color: var(--text);
    padding: 0.5rem 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.4);
    transition: border-color 0.2s ease;
  }

  textarea {
    display: block;
    height: calc(1.6em + 1rem);
    min-height: 0;
    overflow: hidden;
    resize: none;
    line-height: 1.6;
  }

  input::placeholder,
  textarea::placeholder {
    color: rgba(232, 234, 240, 0.7);
  }

  input[type="text"]:focus,
  input[type="email"]:focus,
  input[type="tel"]:focus,
  textarea:focus {
    border-bottom-color: var(--accent);
  }

  .consent {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: var(--fs-small);
    color: var(--text);

    cursor: pointer;
    padding-top: 0.7rem;
  }

  .consent input {
    accent-color: var(--accent);
    width: clamp(18px, 3vw, 24px);
    height: clamp(18px, 3vw, 24px);
  }

  .error {
    display: block;
    min-height: 1.4em;
    font-size: var(--fs-small);
    line-height: 1.4;
    color: #d53d3d;
  }

  .hp {
    position: absolute;
    left: -9999px;
    width: 1px;
    height: 1px;
    opacity: 0;
  }

  .button {
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
  }

  .send-ok {
    height: calc((1.6em + 1rem) * 9.2);
    display: flex;
    align-items: center;
  }
`;

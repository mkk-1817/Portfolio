import { Container } from "./styles";
import emailIcon from "../../assets/email-icon.svg";
import phoneIcon from "../../assets/phone-icon.svg";
import { Form } from "../Form/Form";

export function Contact() {
  const email = process.env.REACT_APP_EMAIL_ADDRESS || "karthikkrishna230104@gmail.com";
  const phone = process.env.REACT_APP_PHONE_NUMBER || "+919092723034";

  return (
    <Container id="contact">
      <header>
        <h2>Contact Me</h2>
        <p>Ready to discuss a project, job opportunity, or collaboration?</p>
        <p>Reach out directly or send a message using the form below.</p>
      </header>
      <div className="contacts">
        <div>
          <a href={`mailto:${email}`} title="Send an Email">
            <img src={emailIcon} alt="Email" />
          </a>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
        <div>
          <a href={`tel:${phone}`} title="Call Phone">
            <img src={phoneIcon} alt="Phone No" />
          </a>
          <a href={`tel:${phone}`}>{phone}</a>
        </div>
      </div>
      <Form />
    </Container>
  );
}
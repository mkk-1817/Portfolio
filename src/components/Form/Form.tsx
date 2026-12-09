import { Container, ContainerSucces } from './styles'
import { useForm, ValidationError } from '@formspree/react'
import { toast, ToastContainer } from 'react-toastify'
import { useEffect, useState } from 'react'
import validator from 'validator'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function Form() {
  const reducedMotion = useReducedMotion();
  const formspreeKey = process.env.REACT_APP_FORMSPREE_ID || 'xknkpqry';
  const [state, handleSubmit] = useForm(formspreeKey);
  const [validEmail, setValidEmail] = useState(false);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  function verifyEmail(email: string) {
    if (validator.isEmail(email)) {
      setValidEmail(true);
    } else {
      setValidEmail(false);
    }
  }

  useEffect(() => {
    if (state.succeeded) {
      toast.success('Message successfully sent! I will get back to you soon.', {
        position: toast.POSITION.BOTTOM_LEFT,
        pauseOnFocusLoss: false,
        closeOnClick: true,
        hideProgressBar: false,
        toastId: 'succeeded',
      });
    }
  }, [state.succeeded]);

  if (state.succeeded) {
    return (
      <ContainerSucces>
        <h3>Thanks for getting in touch!</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.6rem' }}>
          Your message has been received. I will respond to you shortly.
        </p>
        <button
          onClick={() => {
            window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
          }}
        >
          Back to Top
        </button>
        <ToastContainer />
      </ContainerSucces>
    );
  }

  return (
    <Container>
      <h2>Send Me a Message</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Your name</label>
        <input
          placeholder="Your Name"
          id="name"
          type="text"
          name="name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <ValidationError prefix="Name" field="name" errors={state.errors} />

        <label htmlFor="email">Email address</label>
        <input
          placeholder="Your Email"
          id="email"
          type="email"
          name="email"
          autoComplete="email"
          onChange={(e) => verifyEmail(e.target.value)}
          required
        />
        <ValidationError prefix="Email" field="email" errors={state.errors} />

        <label htmlFor="message">Message</label>
        <textarea
          required
          placeholder="How can I help you? Leave a message about your project or opportunity..."
          id="message"
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <ValidationError
          prefix="Message"
          field="message"
          errors={state.errors}
        />

        <button
          type="submit"
          disabled={state.submitting || !validEmail || !message.trim() || !name.trim()}
        >
          {state.submitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>
      <ToastContainer />
    </Container>
  );
}

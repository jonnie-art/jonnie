import { useState, type FormEvent } from "react";

interface Errors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): Errors {
    const next: Errors = {};
    if (!name.trim()) next.name = "请填写您的姓名。";
    if (!EMAIL_RE.test(email)) next.email = "请输入有效的邮箱地址。";
    if (message.trim().length < 10)
      next.message = "留言至少需要 10 个字符。";
    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <div className="contact-success" role="status">
        <h3>谢谢您，{name.trim()}。</h3>
        <p>
          您的留言正在发送至工作室，我们会尽快回复至{" "}
          <strong>{email}</strong>。
        </p>
        <button
          className="btn btn-ghost"
          type="button"
          onClick={() => {
            setName("");
            setEmail("");
            setMessage("");
            setErrors({});
            setSubmitted(false);
          }}
        >
          再发送一条留言
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="name">姓名</label>
        <input
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="field">
        <label htmlFor="email">邮箱</label>
        <input
          id="email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div className="field">
        <label htmlFor="message">留言</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <span className="error">{errors.message}</span>}
      </div>

      <button className="btn btn-primary" type="submit">
        发送留言
      </button>
    </form>
  );
}

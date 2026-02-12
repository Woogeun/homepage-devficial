"use client";

import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email: email || undefined, contact: contact || undefined, message }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data.error ?? "문의 접수에 실패했습니다.");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setContact("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMessage("네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
    }
  }

  return (
    <div className="px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-xl">
        <h1 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
          문의하기
        </h1>
        <p className="mt-2 text-[var(--text-muted)]">
          아래 양식을 작성해 주시면 빠르게 연락드리겠습니다.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 flex flex-col gap-6 rounded-[var(--radius-xl)] border border-[var(--card-border)] bg-[var(--card)] p-8 shadow-[var(--shadow-soft)]"
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-[var(--foreground)]">
              이름 <span className="text-[var(--accent)]">*</span>
            </label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 w-full rounded-[var(--radius)] border border-[var(--card-border)] bg-[var(--background)] px-4 py-3 text-[var(--foreground)] transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
              placeholder="홍길동"
              disabled={status === "loading"}
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[var(--foreground)]">
              이메일
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-[var(--radius)] border border-[var(--card-border)] bg-[var(--background)] px-4 py-3 text-[var(--foreground)] transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
              placeholder="example@email.com"
              disabled={status === "loading"}
            />
          </div>

          <div>
            <label htmlFor="contact" className="block text-sm font-medium text-[var(--foreground)]">
              연락처
            </label>
            <input
              id="contact"
              type="tel"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="mt-2 w-full rounded-[var(--radius)] border border-[var(--card-border)] bg-[var(--background)] px-4 py-3 text-[var(--foreground)] transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
              placeholder="010-0000-0000"
              disabled={status === "loading"}
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-[var(--foreground)]">
              문의 내용 <span className="text-[var(--accent)]">*</span>
            </label>
            <textarea
              id="message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-2 w-full resize-y rounded-[var(--radius)] border border-[var(--card-border)] bg-[var(--background)] px-4 py-3 text-[var(--foreground)] transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
              placeholder="문의하실 내용을 자유롭게 적어 주세요."
              disabled={status === "loading"}
            />
          </div>

          {(email.trim() === "" && contact.trim() === "") && (
            <p className="text-sm text-[var(--text-muted)]">
              이메일 또는 연락처 중 하나는 입력해 주시면 답변 시 연락드리기 편합니다.
            </p>
          )}

          {status === "error" && (
            <div className="rounded-[var(--radius)] bg-red-50 px-4 py-3 text-sm text-red-700">
              {errorMessage}
            </div>
          )}
          {status === "success" && (
            <div className="rounded-[var(--radius)] bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--accent)]">
              문의가 접수되었습니다. 빠른 시일 내에 연락드리겠습니다.
            </div>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full rounded-[var(--radius-pill)] bg-[var(--accent)] py-3.5 text-base font-medium text-white shadow-[var(--shadow-soft)] transition-all duration-200 hover:bg-[var(--accent-hover)] disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99]"
          >
            {status === "loading" ? "접수 중..." : "문의 보내기"}
          </button>
        </form>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

type Inquiry = {
  id: string;
  name: string;
  email: string | null;
  contact: string | null;
  message: string;
  createdAt: string;
};

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [loginStatus, setLoginStatus] = useState<"idle" | "loading" | "error">("idle");
  const [loginError, setLoginError] = useState("");
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);

  const fetchInquiriesWithAuth = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/inquiry");
      if (res.status === 401) {
        setAuthenticated(false);
        setInquiries([]);
        setLoading(false);
        return;
      }
      if (!res.ok) throw new Error("목록 조회 실패");
      const data = await res.json();
      setAuthenticated(true);
      setInquiries(data);
    } catch {
      setAuthenticated(false);
      setInquiries([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInquiriesWithAuth();
  }, [fetchInquiriesWithAuth]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginStatus("loading");
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error ?? "로그인에 실패했습니다.");
        setLoginStatus("error");
        return;
      }
      setLoginStatus("idle");
      setPassword("");
      setAuthenticated(true);
      await fetchInquiriesWithAuth();
    } catch {
      setLoginError("네트워크 오류가 발생했습니다.");
      setLoginStatus("error");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setInquiries([]);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("이 문의를 삭제하시겠습니까?")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/inquiry/${id}`, { method: "DELETE" });
      if (res.ok) {
        setInquiries((prev) => prev.filter((i) => i.id !== id));
      } else {
        const data = await res.json();
        alert(data.error ?? "삭제에 실패했습니다.");
      }
    } catch {
      alert("삭제 중 오류가 발생했습니다.");
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading && authenticated === null) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="text-[var(--text-muted)]">로딩 중...</div>
      </div>
    );
  }

  if (authenticated === false) {
    return (
      <div className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-sm">
          <div className="rounded-[var(--radius-xl)] border border-[var(--card-border)] bg-[var(--card)] p-8 shadow-[var(--shadow-soft)]">
            <h1 className="text-2xl font-bold text-[var(--foreground)]">
              관리자 로그인
            </h1>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              비밀번호를 입력하세요.
            </p>
            <form onSubmit={handleLoginSubmit} className="mt-6 flex flex-col gap-4">
              <div>
                <label htmlFor="admin-password" className="sr-only">
                  비밀번호
                </label>
                <input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="비밀번호"
                  required
                  disabled={loginStatus === "loading"}
                  className="w-full rounded-[var(--radius)] border border-[var(--card-border)] bg-[var(--background)] px-4 py-3 text-[var(--foreground)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
                />
              </div>
              {loginError && (
                <p className="text-sm text-red-600">{loginError}</p>
              )}
              <button
                type="submit"
                disabled={loginStatus === "loading"}
                className="w-full rounded-[var(--radius-pill)] bg-[var(--accent)] py-3 text-sm font-medium text-white transition-all hover:bg-[var(--accent-hover)] disabled:opacity-60"
              >
                {loginStatus === "loading" ? "확인 중..." : "로그인"}
              </button>
            </form>
          </div>
          <p className="mt-4 text-center">
            <Link
              href="/"
              className="text-sm text-[var(--accent)] hover:underline"
            >
              홈으로
            </Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
              문의 관리
            </h1>
            <p className="mt-1 text-[var(--text-muted)]">
              접수된 문의를 확인하고 관리할 수 있습니다.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-[var(--radius-pill)] border border-[var(--card-border)] bg-[var(--card)] px-4 py-2.5 text-sm font-medium text-[var(--foreground)] shadow-[var(--shadow-soft)] transition-colors hover:bg-[var(--background)]"
            >
              홈
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-[var(--radius-pill)] bg-[var(--text-muted)]/10 px-4 py-2.5 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--text-muted)]/20"
            >
              로그아웃
            </button>
          </div>
        </div>

        {inquiries.length === 0 ? (
          <div className="rounded-[var(--radius-xl)] border border-[var(--card-border)] bg-[var(--card)] p-12 text-center shadow-[var(--shadow-soft)]">
            <p className="text-[var(--text-muted)]">접수된 문의가 없습니다.</p>
          </div>
        ) : (
          <ul className="flex flex-col gap-4">
            {inquiries.map((inquiry) => (
              <li
                key={inquiry.id}
                className="rounded-[var(--radius-xl)] border border-[var(--card-border)] bg-[var(--card)] p-6 shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-card)]"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-[var(--foreground)]">
                        {inquiry.name}
                      </span>
                      <span className="text-sm text-[var(--text-muted)]">
                        {formatDate(inquiry.createdAt)}
                      </span>
                    </div>
                    {(inquiry.email || inquiry.contact) && (
                      <p className="mt-1 text-sm text-[var(--text-muted)]">
                        {[inquiry.email, inquiry.contact].filter(Boolean).join(" · ")}
                      </p>
                    )}
                    <p className="mt-3 whitespace-pre-wrap text-[var(--foreground)]">
                      {inquiry.message}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(inquiry.id)}
                    disabled={deletingId === inquiry.id}
                    className="shrink-0 rounded-[var(--radius)] bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-100 disabled:opacity-50"
                  >
                    {deletingId === inquiry.id ? "삭제 중..." : "삭제"}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, AlertCircle, CheckCircle2 } from "lucide-react";

interface FormData {
    email: string;
    password: string;
}

interface FormErrors {
    email?: string;
    password?: string;
}

interface TouchedFields {
    email?: boolean;
    password?: boolean;
}

export default function LoginForm() {
    const router = useRouter();

    const [formData, setFormData] = useState<FormData>({
        email: "",
        password: "",
    });

    const [touched, setTouched] = useState<TouchedFields>({});
    const [serverError, setServerError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const validateField = (name: keyof FormData, value: string): string | undefined => {
        switch (name) {
            case "email": {
                if (!value.trim()) return "Adres e-mail jest wymagany";
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) return "Wpisz poprawny adres e-mail";
                return undefined;
            }

            case "password":
                if (!value) return "Hasło jest wymagane";
                return undefined;

            default:
                return undefined;
        }
    };

    const errors: FormErrors = useMemo(() => {
        return {
            email: validateField("email", formData.email),
            password: validateField("password", formData.password),
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [formData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const { name } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setServerError(null);

        setTouched({
            email: true,
            password: true,
        });

        const hasErrors = Object.values(errors).some((err) => err !== undefined);
        if (hasErrors) return;

        setIsLoading(true);
        try {
            const res = await fetch("http://127.0.0.1:8000/api/auth/login/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password,
                }),
            });

            const data = await res.json().catch(() => ({}));

            if (!res.ok) {
                const msg =
                    data?.detail ??
                    data?.email?.[0] ??
                    data?.password?.[0] ??
                    data?.non_field_errors?.[0] ??
                    "Nie udało się zalogować. Spróbuj ponownie.";
                throw new Error(String(msg));
            }

            setIsSuccess(true);
            // Przekierowanie po sukcesie - np. na stronę główną
            setTimeout(() => {
                router.push("/");
                router.refresh();
            }, 1000);
        } catch (err: any) {
            setServerError(err?.message ?? "Nie udało się zalogować. Spróbuj ponownie.");
        } finally {
            setIsLoading(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">Zalogowano pomyślnie</h2>
                <p className="text-gray-600">
                    Trwa przekierowanie...
                </p>
            </div>
        );
    }

    return (
        <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-semibold text-gray-900 mb-2">Zaloguj się</h1>
                <p className="text-gray-600">Witaj ponownie! Zaloguj się do swojego konta</p>
            </div>

            {serverError && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    {serverError}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Adres e-mail
                    </label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={`w-full pl-10 pr-3 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                                touched.email && errors.email
                                    ? "border-red-300 focus:ring-red-500/20 focus:border-red-500"
                                    : "border-gray-300 focus:ring-blue-500/20 focus:border-blue-500"
                            }`}
                            placeholder="jan.kowalski@example.com"
                            autoComplete="email"
                            disabled={isLoading}
                        />
                    </div>
                    {touched.email && errors.email && (
                        <div className="flex items-center gap-1 mt-1.5 text-sm text-red-600">
                            <AlertCircle className="w-4 h-4" />
                            <span>{errors.email}</span>
                        </div>
                    )}
                </div>

                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Hasło
                    </label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={`w-full pl-10 pr-3 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                                touched.password && errors.password
                                    ? "border-red-300 focus:ring-red-500/20 focus:border-red-500"
                                    : "border-gray-300 focus:ring-blue-500/20 focus:border-blue-500"
                            }`}
                            placeholder="••••••••"
                            autoComplete="current-password"
                            disabled={isLoading}
                        />
                    </div>
                    {touched.password && errors.password && (
                        <div className="flex items-center gap-1 mt-1.5 text-sm text-red-600">
                            <AlertCircle className="w-4 h-4" />
                            <span>{errors.password}</span>
                        </div>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-blue-600 text-white py-2.5 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 h-[44px]"
                >
                    {isLoading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        "Zaloguj się"
                    )}
                </button>

                <div className="text-center mt-6">
                    <p className="text-sm text-gray-600">
                        Nie masz jeszcze konta?{" "}
                        <button
                            type="button"
                            onClick={() => router.push("/register")}
                            className="text-blue-600 font-medium hover:underline"
                        >
                            Zarejestruj się
                        </button>
                    </p>
                </div>
            </form>
        </div>
    );
}

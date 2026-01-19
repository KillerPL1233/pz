"use client";

import React, { useMemo, useState } from "react";
import { Mail, Lock, User, CheckCircle2, AlertCircle } from "lucide-react";

interface FormData {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
}

interface FormErrors {
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
}

interface TouchedFields {
    firstName?: boolean;
    lastName?: boolean;
    email?: boolean;
    password?: boolean;
    confirmPassword?: boolean;
}

export default function RegistrationForm() {
    const [formData, setFormData] = useState<FormData>({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [touched, setTouched] = useState<TouchedFields>({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const validateField = (name: keyof FormData, value: string): string | undefined => {
        switch (name) {
            case "firstName":
                if (!value.trim()) return "Imię jest wymagane";
                if (value.trim().length < 2) return "Imię musi mieć co najmniej 2 znaki";
                return undefined;

            case "lastName":
                if (!value.trim()) return "Nazwisko jest wymagane";
                if (value.trim().length < 2) return "Nazwisko musi mieć co najmniej 2 znaki";
                return undefined;

            case "email": {
                if (!value.trim()) return "Adres e-mail jest wymagany";
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) return "Wpisz poprawny adres e-mail";
                return undefined;
            }

            case "password":
                if (!value) return "Hasło jest wymagane";
                if (value.length < 8) return "Hasło musi mieć co najmniej 8 znaków";
                if (!/(?=.*[a-z])/.test(value)) return "Hasło musi zawierać małą literę";
                if (!/(?=.*[A-Z])/.test(value)) return "Hasło musi zawierać wielką literę";
                if (!/(?=.*\d)/.test(value)) return "Hasło musi zawierać cyfrę";
                return undefined;

            case "confirmPassword":
                if (!value) return "Potwierdź hasło";
                if (value !== formData.password) return "Hasła nie są takie same";
                return undefined;

            default:
                return undefined;
        }
    };

    const errors: FormErrors = useMemo(() => {
        return {
            firstName: validateField("firstName", formData.firstName),
            lastName: validateField("lastName", formData.lastName),
            email: validateField("email", formData.email),
            password: validateField("password", formData.password),
            confirmPassword: validateField("confirmPassword", formData.confirmPassword),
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

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        setTouched({
            firstName: true,
            lastName: true,
            email: true,
            password: true,
            confirmPassword: true,
        });

        const hasErrors = Object.values(errors).some((err) => err !== undefined);

        if (!hasErrors) {
            setIsSubmitted(true);
            // tutaj później podepniesz API register()
            // console.log("Form submitted:", formData);
        }
    };

    const getPasswordStrength = () => {
        const password = formData.password;
        if (!password) return null;

        let strength = 0;
        if (password.length >= 8) strength++;
        if (/(?=.*[a-z])/.test(password)) strength++;
        if (/(?=.*[A-Z])/.test(password)) strength++;
        if (/(?=.*\d)/.test(password)) strength++;
        if (/(?=.*[@$!%*?&])/.test(password)) strength++;

        if (strength <= 2) return { label: "Słabe", color: "bg-red-500", width: "33%" };
        if (strength <= 3) return { label: "Średnie", color: "bg-yellow-500", width: "66%" };
        return { label: "Mocne", color: "bg-green-500", width: "100%" };
    };

    const passwordStrength = getPasswordStrength();

    if (isSubmitted) {
        return (
            <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">Konto utworzone!</h2>
                <p className="text-gray-600 mb-6">
                    Witaj, {formData.firstName}! Twoje konto zostało pomyślnie utworzone.
                </p>
                <button
                    onClick={() => setIsSubmitted(false)}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    type="button"
                >
                    ← Wróć do formularza
                </button>
            </div>
        );
    }

    return (
        <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-semibold text-gray-900 mb-2">Utwórz konto</h1>
                <p className="text-gray-600">Załóż darmowe konto i zacznij korzystać</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1.5">
                            Imię
                        </label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                id="firstName"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={`w-full pl-10 pr-3 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                                    touched.firstName && errors.firstName
                                        ? "border-red-300 focus:ring-red-500/20 focus:border-red-500"
                                        : "border-gray-300 focus:ring-blue-500/20 focus:border-blue-500"
                                }`}
                                placeholder="Jan"
                                autoComplete="given-name"
                            />
                        </div>
                        {touched.firstName && errors.firstName && (
                            <div className="flex items-center gap-1 mt-1.5 text-sm text-red-600">
                                <AlertCircle className="w-4 h-4" />
                                <span>{errors.firstName}</span>
                            </div>
                        )}
                    </div>

                    <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1.5">
                            Nazwisko
                        </label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                id="lastName"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={`w-full pl-10 pr-3 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                                    touched.lastName && errors.lastName
                                        ? "border-red-300 focus:ring-red-500/20 focus:border-red-500"
                                        : "border-gray-300 focus:ring-blue-500/20 focus:border-blue-500"
                                }`}
                                placeholder="Kowalski"
                                autoComplete="family-name"
                            />
                        </div>
                        {touched.lastName && errors.lastName && (
                            <div className="flex items-center gap-1 mt-1.5 text-sm text-red-600">
                                <AlertCircle className="w-4 h-4" />
                                <span>{errors.lastName}</span>
                            </div>
                        )}
                    </div>
                </div>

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
                            autoComplete="new-password"
                        />
                    </div>

                    {formData.password && passwordStrength && (
                        <div className="mt-2">
                            <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-gray-600">Siła hasła:</span>
                                <span
                                    className={`text-xs font-medium ${
                                        passwordStrength.label === "Słabe"
                                            ? "text-red-600"
                                            : passwordStrength.label === "Średnie"
                                                ? "text-yellow-600"
                                                : "text-green-600"
                                    }`}
                                >
                  {passwordStrength.label}
                </span>
                            </div>
                            <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                    className={`h-full ${passwordStrength.color} transition-all duration-300`}
                                    style={{ width: passwordStrength.width }}
                                />
                            </div>
                        </div>
                    )}

                    {touched.password && errors.password && (
                        <div className="flex items-center gap-1 mt-1.5 text-sm text-red-600">
                            <AlertCircle className="w-4 h-4" />
                            <span>{errors.password}</span>
                        </div>
                    )}

                    {!errors.password && formData.password && (
                        <p className="mt-1.5 text-xs text-gray-500">
                            Minimum 8 znaków, w tym wielka litera, mała litera i cyfra
                        </p>
                    )}
                </div>

                <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Potwierdź hasło
                    </label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={`w-full pl-10 pr-3 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                                touched.confirmPassword && errors.confirmPassword
                                    ? "border-red-300 focus:ring-red-500/20 focus:border-red-500"
                                    : "border-gray-300 focus:ring-blue-500/20 focus:border-blue-500"
                            }`}
                            placeholder="••••••••"
                            autoComplete="new-password"
                        />
                    </div>
                    {touched.confirmPassword && errors.confirmPassword && (
                        <div className="flex items-center gap-1 mt-1.5 text-sm text-red-600">
                            <AlertCircle className="w-4 h-4" />
                            <span>{errors.confirmPassword}</span>
                        </div>
                    )}
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2.5 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors font-medium"
                >
                    Zarejestruj się
                </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-600">
                Masz już konto?{" "}
                <a href="/login" className="font-medium text-blue-600 hover:text-blue-700">
                    Zaloguj się
                </a>
            </p>
        </div>
    );
}
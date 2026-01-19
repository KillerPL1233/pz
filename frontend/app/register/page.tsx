import RegistrationForm from "./RegistrationForm";

export default function RegisterPage() {
    return (
        <div className="fixed inset-0 z-[9999] w-screen h-screen bg-gray-50 overflow-auto">
            <div className="min-h-screen w-full flex items-center justify-center px-4 py-10">
                <RegistrationForm />
            </div>
        </div>
    );
}
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "../types/User";
import { loginApi, registerApi } from "../api/authService";

const AUTH_STORAGE_KEY = "paint_shop_current_user";

interface AuthContextType {
    currentUser: User | null;
    isLoggedIn: boolean;
    login: (email: string, pass: string) => Promise<{ success: boolean; message?: string }>;
    register: (userData: Omit<User, "id">) => Promise<{ success: boolean; message?: string }>;
    logout: () => void;
    updateProfile: (updated: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [currentUser, setCurrentUser] = useState<User | null>(() => {
        try {
            const saved = localStorage.getItem(AUTH_STORAGE_KEY);
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });

    useEffect(() => {
        try {
            if (currentUser) {
                localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(currentUser));
            } else {
                localStorage.removeItem(AUTH_STORAGE_KEY);
            }
        } catch (err) {
            console.error("Lỗi lưu user vào localStorage:", err);
        }
    }, [currentUser]);

    const login = async (email: string, pass: string) => {
        try {
            const user = await loginApi(email, pass);
            if (user) {
                setCurrentUser(user);
                return { success: true };
            }
            return { success: false, message: "Email hoặc mật khẩu không chính xác!" };
        } catch {
            return { success: false, message: "Đã xảy ra lỗi khi đăng nhập. Vui lòng thử lại!" };
        }
    };

    const register = async (userData: Omit<User, "id">) => {
        try {
            const newUser = await registerApi(userData);
            if (newUser) {
                setCurrentUser(newUser);
                return { success: true };
            }
            return { success: false, message: "Đăng ký không thành công!" };
        } catch {
            return { success: false, message: "Lỗi kết nối. Vui lòng thử lại!" };
        }
    };

    const logout = () => {
        setCurrentUser(null);
        window.dispatchEvent(new CustomEvent("navigate", { detail: "/" }));
    };

    const updateProfile = (updated: Partial<User>) => {
        if (!currentUser) return;
        const merged = { ...currentUser, ...updated };
        setCurrentUser(merged);
    };

    return (
        <AuthContext.Provider
            value={{
                currentUser,
                isLoggedIn: !!currentUser,
                login,
                register,
                logout,
                updateProfile,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth phải được sử dụng bên trong AuthProvider");
    }
    return context;
};

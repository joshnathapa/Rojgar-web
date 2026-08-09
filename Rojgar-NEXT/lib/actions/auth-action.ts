"use server"; // server side api call
import { register, login, forgotPassword, resetPassword } from "@/lib/api/auth";
import { LoginFormData, RegisterFormData } from "@/app/(auth)/_components/schema";
import { setTokenCookie, storeUserData, clearAuthCookies } from "@/lib/cookies";
import { redirect } from "next/navigation";

export const handleRegisterUser = async (data: RegisterFormData) => {
    try{
        const result = await register(data);
        if(result.success){
            return { success: true, message: result.message, data: result.data }; 
        }else{
            return { success: false, message: result.message || 'Registration failed' };    
        }
    }catch (error: Error | any){
        return { success: false, message: error?.message || 'Registration failed' };    
    }
}
export const handleLoginUser = async (data: LoginFormData) => {
    try{
        // how to handle data from component and how to send to component
        const result = await login(data);
        // set cookie
        const user = result.data.user;
        const token = result.data.token;
        await setTokenCookie(token);
        await storeUserData(user);

        if(result.success){
            return { success: true, message: result.message, data: result.data }; 
        }else{
            return { success: false, message: result.message || 'Login failed' };    
        }
    }catch (error: Error | any){
        return { success: false, message: error?.message || 'Login failed' };    
    }
}
export const handleLogout = async () => {
    await clearAuthCookies();
    redirect("/login");
};

export const handleForgotPassword = async (email: string) => {
    try {
        const result = await forgotPassword(email);
        return { success: true, message: result.message };
    } catch (error: Error | any) {
        return { success: false, message: error?.message || 'Failed to send reset email' };
    }
}

export const handleResetPassword = async (token: string, newPassword: string) => {
    try {
        const result = await resetPassword(token, newPassword);
        return { success: true, message: result.message };
    } catch (error: Error | any) {
        return { success: false, message: error?.message || 'Failed to reset password' };
    }
}

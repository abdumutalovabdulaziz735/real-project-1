import { useForm } from "react-hook-form";
import Btn from "../components/ui/btns/Btn";
import Auth from "../layout/Auth/Auth";
import type { ILogin } from "../types";
import { Link, useNavigate } from "react-router-dom";
import GenericInput from "../components/ui/GenericInput";
import { useLoginMutation } from "../service/auth";
import { useState } from "react";

const Login = () => {
    const [isError, setError] = useState<any>(null);
    const loginMutation = useLoginMutation();
    const navigate = useNavigate();
    const {
        handleSubmit,
        register,
        reset,
        formState: { errors },
    } = useForm<ILogin>();

    const loginUser = async (data: ILogin) => {
        try {
            await loginMutation.mutateAsync(data); 
                setTimeout(() => {
                    navigate("/");
                }, 100); 
        } catch (error) {
            setError(error);
        }
        reset();
    };

    return (
        <Auth>
            <div>
                <form className="auth_form" onSubmit={handleSubmit(loginUser)}>
                    <h2 className="auth_form_title">Login</h2>
                    {isError && <p style={{ color: "red" }}>Invalid username or password</p>}
                    <GenericInput
                        span="Your Username"
                        type="text"
                        holder="Username"
                        register={register("username", {
                            required: "Username is required",
                            minLength: { value: 8, message: "minimum 8 symbols" },
                        })}
                        error={errors.username}
                    />
                    <GenericInput
                        span="Your Password"
                        type="password"
                        holder="Password"
                        register={register("password", {
                            required: "Password is required",
                            minLength: { value: 8, message: "minimum 8 symbols" },
                        })}
                        error={errors.password}
                    />
                    <Btn text={"Login"} width={248} height={60} mt={50} ma={"auto"} />
                </form>
                <div className="auth_info">
                    <p className="auth_info_text">No Account?</p>
                    <Link className="auth_info_link" to="/register">Register</Link>
                </div>
            </div>
        </Auth>
    );
};

export default Login;
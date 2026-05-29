import { useForm } from "react-hook-form";
import Auth from "../layout/Auth/Auth";
import type { IRegister } from "../types";
import Btn from "../components/ui/btns/Btn";
import { Link, useNavigate } from "react-router-dom";
import GenericInput from "../components/ui/GenericInput";
import { useRegisterMutation } from "../service/auth";
import { useState } from "react";

const Register = () => {
    const [isError, setError] = useState<any>(null);
    const navigate = useNavigate();
    const registerMutate = useRegisterMutation();
    const {
        handleSubmit,
        register,
        watch,
        reset,
        formState: { errors },
    } = useForm<IRegister>({ mode: "onChange" });

    const tracker = watch("password");

    const RegisterUser = async (data: IRegister) => {
        try {
            await registerMutate.mutateAsync(data);
            navigate("/login");
        } catch (error) {
            setError(error);
        }
        reset();
    };

    return (
        <Auth>
            <div>
                <form className="auth_form" onSubmit={handleSubmit(RegisterUser)}>
                    <h2 className="auth_form_title">Register</h2>
                    {isError && <p style={{ color: "red" }}>Registration failed. Please try again.</p>}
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
                        span="Your email"
                        type="email"
                        holder="Email"
                        register={register("email", { required: "Email is required" })}
                        error={errors.email}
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
                    <GenericInput
                        span="Confirm Password"
                        type="password"
                        holder="Confirm Password"
                        register={register("password2", {
                            required: "Please confirm your password",
                            validate: (value) => value === tracker || "Passwords do not match",
                        })}
                        error={errors.password2}
                    />
                    <Btn text={"Register"} width={248} height={60} mt={50} ma={"auto"} />
                </form>
                <div className="auth_info">
                    <p className="auth_info_text">Already have an account?</p>
                    <Link className="auth_info_link" to="/login">Login</Link>
                </div>
            </div>
        </Auth>
    );
};

export default Register;
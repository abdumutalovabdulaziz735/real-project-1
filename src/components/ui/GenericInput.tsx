import type { FC } from "react"

interface IProps{
    span: string
    type: string 
    register: any
    holder: string 
    error?: any 
}

const GenericInput:FC<IProps> = ({ span, type, holder, register, error }) => {
  return (
    <>
      <label className="auth_form_label">
        <span>{span}</span>
        <input
          {...register}
          type={type}
          placeholder={holder}
        />
      </label>
      <p className="auth_form_error">{error?.message}</p>
    </>
  );
};

export default GenericInput;

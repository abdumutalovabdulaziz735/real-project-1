import type { FC } from "react";

interface IProps {
  text: string;
  width: number;
  height: number;
  mt?: string | number;
  ma?: string | number;
  icon?: string;
  click?: ()=>void
}

const Btn: FC<IProps> = ({ text, width, height, mt, ma, icon,click }) => {
  return (
    <button
    onClick={click}
      className="btn"
      style={{
        width: width,
        height: height,
        marginTop: mt,
        marginLeft: ma,
        marginRight: ma,
      }}
    >
      <img src={icon} alt="" />
      {text}
    </button>
  );
};

export default Btn;

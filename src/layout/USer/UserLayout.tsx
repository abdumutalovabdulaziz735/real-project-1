import type { FC, ReactNode } from "react";
import Sidebar from "../../components/sidebar/Sidebar";

interface Props{
    children: ReactNode
}

const UserLayout:FC<Props> = ({children}) => {
  return (
    <div className="user">
      <Sidebar />
      <div className="user_right">
        {children}
      </div>
    </div>
  );
};

export default UserLayout;

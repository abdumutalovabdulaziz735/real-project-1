// import sitebarImg from "../../assets/images/sitebarImg.png";
// import MenuIcon from "../../assets/images/Menu.svg?react";
// import MenubasketIcon from "../../assets/images/basket-icon.svg?react";
// import ProfileIcon from "../../assets/images/Profile.svg?react";
// import logoutIcon from "../../assets/images/Logout.svg";
// import { NavLink, useNavigate } from "react-router-dom";
// import Btn from "../ui/btns/Btn";
// import { useGetUser } from "../../service/auth";
// const Sidebar = () => {
//   const navigation = useNavigate();
//   const { data } = useGetUser();

//   const list = [
//     { url: "/", name: "Menu", icon: MenuIcon },
//     { url: "/basket", name: "Basket", icon: MenubasketIcon },
//     { url: "/profile", name: "Profile", icon: ProfileIcon },
//   ];
//   const logOutUser = () => {
//     document.cookie = `access=; path="/" max-age=0 `;
//     document.cookie = `access=; path="/" max-age=0f  `;
//     navigation("/login");
//   };
//   return (
//     <aside className="sidebar">
//       {
//         data &&
//       <div className="sidebar_top">
//         <img className="sidebar_top_img" src={sitebarImg} alt="Sidebar" />
//         <h2 className="sidebar_top_title">{data.data.username}</h2>
//         <a href={`mailto:${data.data.email}`} className="sidebar_top_link">{data.data.email}</a>
//       </div>
//       }
//       <div className="sidebar_list">
//         {list.map((link, i) => {
//           const Icon = link.icon;
//           return (
//             <NavLink to={link.url} key={i} className="sidebar_list_link">
//               <Icon />
//               {link.name}
//             </NavLink>
//           );
//         })}
//       </div>
//       <Btn
//         click={logOutUser}
//         width={117}
//         height={43}
//         text="LogOut"
//         mt={"auto"}
//         icon={logoutIcon}
//       />
//     </aside>
//   );
// };

// export default Sidebar;


import sitebarImg from "../../assets/images/sitebarImg.png";
import MenuIcon from "../../assets/images/Menu.svg?react";
import MenubasketIcon from "../../assets/images/basket-icon.svg?react";
import ProfileIcon from "../../assets/images/Profile.svg?react";
import logoutIcon from "../../assets/images/Logout.svg";
import { NavLink, useNavigate } from "react-router-dom";
import Btn from "../ui/btns/Btn";
import { useGetUser } from "../../service/auth";

const Sidebar = () => {
    const navigation = useNavigate();
    const { data } = useGetUser();
    const user = data?.data; 

    const list = [
        { url: "/", name: "Menu", icon: MenuIcon },
        { url: "/basket", name: "Basket", icon: MenubasketIcon },
        { url: "/profile", name: "Profile", icon: ProfileIcon },
    ];

    const logOutUser = () => {
        document.cookie = `access=; path=/; max-age=0`;
        document.cookie = `refresh=; path=/; max-age=0`;
        navigation("/login");
    };

    return (
        <aside className="sidebar">
            <div className="sidebar_top">
                <img className="sidebar_top_img" src={sitebarImg} alt="Sidebar" />
                <h2 className="sidebar_top_title">{user?.username ?? "Loading..."}</h2>
                <a href={`mailto:${user?.email}`} className="sidebar_top_link">
                    {user?.email ?? ""}
                </a>
            </div>
            <div className="sidebar_list">
                {list.map((link, i) => {
                    const Icon = link.icon;
                    return (
                        <NavLink to={link.url} key={i} className="sidebar_list_link">
                            <Icon />
                            {link.name}
                        </NavLink>
                    );
                })}
            </div>
            <Btn
                click={logOutUser}
                width={117}
                height={43}
                text="LogOut"
                mt={"auto"}
                icon={logoutIcon}
            />
        </aside>
    );
};

export default Sidebar;
import { FaPlus } from "react-icons/fa6";
import { RxDashboard, RxCross2 } from "react-icons/rx";
import { GoGraph } from "react-icons/go";
import { CgProfile } from "react-icons/cg";
import { BiTask } from "react-icons/bi";
import { IoMdSearch } from "react-icons/io";
import { useState } from "react";
import { Button, Button2 } from "./Button";
import SideBarButton from "./SideBarButton";

import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {
  const Menu = [
    { 
      id: 1,
      name: "Dashboard",
      icon: <GoGraph />,
      path: "/dashboard",
    },
    {
      id: 2,
      name: "Task",
      icon: <BiTask />,
      path: "/task",
    },
    {
      id: 3,
      name: "Add Task",
      icon: <FaPlus />,
      path: "/createTask",
    },
    {
      id: 4,
      name: "Search",
      icon: <IoMdSearch />,
      path: "/search",
    },
    {
      id: 5,
      name: "Profile",
      icon: <CgProfile />,
      path: "/profile",
    },
  ];

  const navigate = useNavigate();
  const location = useLocation();

  const [isOpenMenu, setIsOpenMenu] = useState(false);

  const handleOpenMenu = () => {
    setIsOpenMenu((prev) => !prev);
  };

  const handleNavigation = (path) => {
    navigate(path);
    setIsOpenMenu(false);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <div className="fixed bottom-14 left-1/2 -translate-x-1/2 z-20 gap-4 md:gap-8 h-12 rounded-full border border-white/30 bg-[var(--sidebar-bg)] sm:py-8 sm:px-10 shadow-2xl backdrop-blur-xl flex items-center justify-around">
        {/* Mobile Toggle */}
        {/* <button
          type="button"
          className="md:hidden rounded-full text-[var(--sidebar-text)] px-4 py-4 font-semibold hover:bg-[var(--primary-hover)] shadow-md transition-all duration-200 cursor-pointer flex items-center justify-center"
          onClick={handleOpenMenu}
        >
          <RxDashboard />
        </button> */}
        <Button2 icon={<RxDashboard />} onClick={handleOpenMenu} />

        {/* Desktop Menu */}
        {Menu.map((m) => (
          <Button
            key={m.id}
            icon={m.icon}
            isActive={location.pathname === m.path}
            onClick={() => handleNavigation(m.path)}
          />
        ))}
      </div>

      {/* Mobile Sidebar */}
      {isOpenMenu && (
        <div className="flex flex-col justify-center items-center">
          <div
            className="fixed inset-0 z-30 bg-black/30 md:hidden"
            onClick={() => setIsOpenMenu(false)}
          />

          <div className="fixed bottom-0 left-0 z-40 w-full pb-14 pt-3 bg-(--sidebar-bg) md:hidden">
            <h1 className="text-(--sidebar-text) text-center text-3xl p-2">
              Task Manager
            </h1>

            {Menu.map((m) => (
              <SideBarButton
                key={m.id}
                name={m.name}
                icon={m.icon}
                isActive={location.pathname === m.path}
                onClick={() => handleNavigation(m.path)}
              />
            ))}
            {/* <button
              type="button"
              className="md:hidden rounded-full text-(--sidebar-text) px-4 py-4 font-semibold hover:bg-(--primary-hover) shadow-md transition-all duration-200 cursor-pointer block mx-auto"
              onClick={handleOpenMenu}
            >
              <RxCross2 />
            </button> */}
            <Button2 icon={<RxCross2 />} onClick={handleOpenMenu} />
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;

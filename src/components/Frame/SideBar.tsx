import { useNavigate } from "react-router-dom";

// Constants
import {
  TEXT_COLOR_WHITE,
  THEME_COLOR_DARK,
  THEME_COLOR_GREEN_3,
  THEME_COLOR_GREEN_2,
  THEME_COLOR_GREEN_1,
} from "@pigdata/constants/ThemeConstant";

// Ant Design
import { ConfigProvider, Menu } from "antd";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";

// Components
import { Logo } from "../Logo";
import { Button } from "../Button";

// Images
import logo from "../../assets/images/logo.png";
import small_logo from "../../assets/images/small-logo.png";

// Types
import { MenuItems } from ".";

// React-redux
import { useSelector } from "react-redux";

// Store
import { rootState } from "../../store/store";
import SubMenu from "antd/es/menu/SubMenu";
import { createSelector } from "@reduxjs/toolkit";

type Props = {
  collapsed: boolean;
  config: MenuItems[];
  onChange: (value: boolean) => void;
};

const themeState = (state: rootState) => state.theme.theme;

const selectTheme = createSelector([themeState], (theme) => ({
  theme,
}));

const SideBar = (props: Props) => {
  const { theme } = useSelector(selectTheme);
  const { collapsed, config, onChange } = props;
  const navigate = useNavigate();

  const renderMenuItems = (items: MenuItems[], isSubMenu: boolean = false) => {
    return items.map((item) => {
      if (item.items) {
        return (
          <SubMenu key={item.key} icon={item.icon} title={item.label}>
            {renderMenuItems(item.items, true)}
          </SubMenu>
        );
      }

      return (
        <Menu.Item
          key={item.key}
          icon={!isSubMenu ? item.icon : null}
          onClick={() => {
            // Navigate when not collapsed
            if (!collapsed) {
              navigate(item.to ? item.to : "");
            }
          }}
        >
          {item.label}
        </Menu.Item>
      );
    });
  };

  return (
    <div
      className={`h-sv fixed ${!collapsed ? "w-[283px]" : "w-[60px]"} transition-all duration-150`}
    >
      <div
        className={`${collapsed ? "h-[10vh]" : "h-[25vh]"} ${
          theme === "light"
            ? "bg-dark-color hover:bg-dark-hover"
            : "bg-dark-color hover:bg-dark-hover"
        } justify-center flex items-center`}
        onClick={() => navigate("/getting-started")}
      >
        <Logo
          url={collapsed ? small_logo : logo}
          height={collapsed ? 50 : 100}
          showLabel={!collapsed}
        />
      </div>

      <ConfigProvider
        theme={{
          components: {
            Menu: {
              itemBg: theme === "light" ? THEME_COLOR_DARK : THEME_COLOR_DARK,
              itemColor: "#C8C8C8",
              itemHoverBg: "#494949",
              itemSelectedBg: "#494949",
              collapsedWidth: 60,
              popupBg: "#333039",
              itemSelectedColor: TEXT_COLOR_WHITE,
            },
          },
        }}
      >
        {/* Adding a scrollable container */}
        <div className={`overflow-y-auto ${collapsed ? "h-[80vh]" : "h-[65vh]"} !bg-dark-color`}>
          <Menu
            mode={collapsed ? "vertical" : "inline"}
            className={`${collapsed ? "h-[80vh]" : "h-[65vh]"}`}
            defaultSelectedKeys={["1"]}
            style={{ flex: "auto" }}
          >
            {renderMenuItems(config)}
          </Menu>
        </div>
      </ConfigProvider>

      <div
        className={`${
          theme === "light" ? "bg-dark-color " : "bg-dark-color "
        } h-[10vh] px-4`}
      >
        <div className="border-t border-t-[#878787] w-full text-end py-4">
          <Button
            color={`bg-[#4D4D4F]`}
            type="text"
            icon={collapsed ? <RightOutlined /> : <LeftOutlined />}
            onClick={() => onChange(!collapsed)}
            className="w-9 h-9 rounded-full bg-[#4D4D4F]"
            style={{
              color: "white",
            }}
            hoverColor="#4D4D4F"
          />
        </div>
      </div>
    </div>
  );
};

export default SideBar;

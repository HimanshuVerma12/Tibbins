import LogOutIcon from "@/assets/Icons/LogOut";

export const getLogoutOptions = (setLogOutModal: (val: boolean) => void) => [
  {
    label: "Log out",
    icon: LogOutIcon,
    onPress: () => {
      setLogOutModal(false);
    },
    style: { backgroundColor: "#1E3A8A" },
    textStyle: { color: "#FAFAFA" },
    iconColor: "#FAFAFA",
  },
  {
    label: "Cancel",
    onPress: () => {
      console.log("Cancel");
      setLogOutModal(false);
    },
  },
];


  
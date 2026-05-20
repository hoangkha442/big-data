import { Box, ButtonBase, Dialog, DialogContent, Slide } from "@mui/material";
import { TransitionProps } from "@mui/material/transitions";
import React, { ReactNode } from "react";
import CloseIcon from "@mui/icons-material/Close";

interface Props {
  open?: boolean;
  children?: ReactNode;
  setOpen?: (newState: boolean) => void;
}
const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement;
  },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const ShowFullScreen: React.FC<Props> = ({ open, children, setOpen }) => {
  const handleOnClose = () => {
    setOpen?.(false);
  };
  return (
    <Dialog
      open={open}
      onClose={handleOnClose}
      TransitionComponent={Transition}
      sx={{
        width: "99vw",
        height: "99vh",
        margin: "auto",
        "& .MuiDialog-paper": {
          width: "100%",
          height: "100%",
          maxWidth: "unset",
        },
      }}
    >
      <DialogContent sx={{ padding: "unset" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            borderBottom: "1px solid",
            borderColor: "divider",
            paddingY: 1.5,
          }}
        >
          <ButtonBase onClick={handleOnClose} sx={{ padding: 1.8 }}>
            <CloseIcon />
          </ButtonBase>
        </Box>
        <Box sx={{ padding: 3, height:"100%" }}>{children}</Box>
      </DialogContent>
    </Dialog>
  );
};

export default ShowFullScreen;

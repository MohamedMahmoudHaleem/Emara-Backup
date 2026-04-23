import SettingsButton from "@/Components/SettingsButton";
import { Avatar, Box, Typography } from "@mui/material";
import { UseFieldArrayRemove } from "react-hook-form";
import SubTaskTitleInput from "./SubTaskTitleInput";
import { useState } from "react";
import StatusSelect from "./StatusSelect";

type Props = { title?: string; remove: UseFieldArrayRemove; index: number };

export default function Subtask({ title, remove, index }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const menuItems = [
    {
      label: "تعديل",
      icon: "/assets/images/icons/edit.svg",
      onClick: () => setIsEditing(true),
    },
    {
      label: "حذف",
      icon: "/assets/images/icons/delete.svg",
      color: "#B54708",
      onClick: () => remove(index),
    },
  ];

  return (
    <Box sx={{ mb: 2 }}>
      {title && !isEditing ? (
        <Box
          sx={{
            p: 2,
            borderRadius: 16,
            backgroundColor: "#F9FAFB",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography fontWeight={700}>{title}</Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Avatar
              src={"/assets/images/Image.svg"}
              style={{
                width: 32,
                height: 32,
                marginLeft: 5,
                border: "2px solid #E5E7EB",
              }}
            />

            <StatusSelect index={index} />

            {menuItems?.length > 0 && (
              <SettingsButton
                menuItems={menuItems}
                btnSx={{ rotate: "90deg" }}
              />
            )}
          </Box>
        </Box>
      ) : (
        <SubTaskTitleInput
          index={index}
          remove={remove}
          defaultValue={title}
          setIsEditing={setIsEditing}
        />
      )}
    </Box>
  );
}

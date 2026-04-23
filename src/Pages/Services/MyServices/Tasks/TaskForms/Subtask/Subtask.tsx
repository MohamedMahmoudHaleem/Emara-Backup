import SettingsButton from "@/Components/SettingsButton";
import { Avatar, Box, MenuItem, Select, Typography } from "@mui/material";
import { UseFieldArrayRemove } from "react-hook-form";
import SubTaskTitleInput from "./SubTaskTitleInput";
import { useState } from "react";

type Props = { title?: string; remove: UseFieldArrayRemove; index: number };

export default function Subtask({ title, remove, index }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [status, setStatus] = useState("not_done");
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

            <Select
              value={status}
              onChange={(e) => setStatus(e?.target?.value)}
              sx={{
                borderRadius: "9999px",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
                backgroundColor: {
                  not_done: "#E5E7EB",
                  pending: "#EFF8FF",
                  under_review: "#FFFAEB",
                  done: "#ECFDF3",
                }[status],
              }}
              renderValue={(v) => (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Box
                    sx={{
                      width: 10,
                      height: 10,
                      backgroundColor: {
                        not_done: "#4D5761",
                        pending: "#175CD3",
                        under_review: "#DBA102",
                        done: "#067647",
                      }[v],
                      borderRadius: "50%",
                    }}
                  ></Box>
                  {
                    {
                      not_done: "لم تنفذ بعد",
                      pending: "قيد التنفيذ",
                      under_review: "تحت المراجعة",
                      done: "مكتملة",
                    }[v]
                  }
                </Box>
              )}
            >
              <MenuItem value="not_done">لم تنفذ بعد</MenuItem>
              <MenuItem value={"pending"}>قيد التنفيذ</MenuItem>
              <MenuItem value={"under_review"}>تحت المراجعة</MenuItem>
              <MenuItem value={"done"}>مكتملة</MenuItem>
            </Select>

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

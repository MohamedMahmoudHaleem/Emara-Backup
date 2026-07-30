import {
  Box,
  Button,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useMemo, useState } from "react";

import { SvgColor } from "@/Components/SvgColor";

import { type QuestionTypeValue } from "../../types/questionnaires.type";
import { QUESTION_TYPE_GROUPS } from "../questionnaire-form.constants";

type QuestionElementsPanelProps = {
  onSelectType: (type: QuestionTypeValue) => void;
};

export function QuestionElementsPanel({
  onSelectType,
}: QuestionElementsPanelProps) {
  const [search, setSearch] = useState("");

  const groups = useMemo(() => {
    const term = search.trim();

    if (!term) {
      return QUESTION_TYPE_GROUPS;
    }

    return QUESTION_TYPE_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter((item) => item.label.includes(term)),
    })).filter((group) => group.items.length > 0);
  }, [search]);

  return (
    <Stack
      gap="20px"
      sx={{
        backgroundColor: "#fff",
        borderRadius: "16px",
        p: "16px",
      }}
    >
      <Stack gap="12px">
        <Typography
          sx={{
            fontSize: 20,
            fontWeight: 700,
            lineHeight: "30px",
            color: "rgba(22, 22, 22, 1)",
          }}
        >
          عناصر النموذج
        </Typography>

        <TextField
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="بحث عن عناصر النموذج..."
          size="small"
          fullWidth
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SvgColor
                    width={20}
                    src="/assets/images/icons/search.svg"
                    color="rgba(56, 66, 80, 1)"
                  />
                </InputAdornment>
              ),
            },
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              height: 40,
              borderRadius: "4px",
              fontSize: 16,
              color: "rgba(56, 66, 80, 1)",
            },
          }}
        />
      </Stack>

      {groups.length === 0 ? (
        <Typography sx={{ fontSize: 14, color: "text.secondary" }}>
          لا توجد عناصر مطابقة
        </Typography>
      ) : (
        groups.map((group) => (
          <Stack key={group.title} gap="8px">
            <Typography
              sx={{
                fontSize: 16,
                lineHeight: "24px",
                color: "rgba(56, 66, 80, 1)",
              }}
            >
              {group.title}
            </Typography>

            <Stack gap="12px">
              {group.items.map((item) => (
                <Button
                  key={item.value}
                  type="button"
                  onClick={() => onSelectType(item.value)}
                  sx={{
                    height: 40,
                    minHeight: 40,
                    px: "16px",
                    gap: "4px",
                    justifyContent: "flex-start",
                    borderRadius: "4px",
                    backgroundColor: "rgba(243, 244, 246, 1)",
                    color: "rgba(22, 22, 22, 1)",
                    fontSize: 16,
                    fontWeight: 500,
                    lineHeight: "24px",
                    "&:hover": {
                      backgroundColor: "rgba(229, 231, 235, 1)",
                    },
                  }}
                >
                  <SvgColor
                    width={24}
                    src={item.icon}
                    color="rgba(22, 22, 22, 1)"
                  />
                  <Box component="span" sx={{ textAlign: "start" }}>
                    {item.label}
                  </Box>
                </Button>
              ))}
            </Stack>
          </Stack>
        ))
      )}
    </Stack>
  );
}

import {
  Box,
  Button,
  InputAdornment,
  List,
  OutlinedInput,
  Typography,
} from "@mui/material";

import { useRef } from "react";
import { Virtuoso } from "react-virtuoso";
import ChatItem from "./ChatItem";

export default function ChatList() {
  const virtuoso = useRef<any>(null);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        flexGrow: 1,
        borderLeft: "1px solid",
        borderColor: "border.secondary",
        height: 1,
        pt: 2,
      }}
    >
      <Box px={2}>
        <OutlinedInput
          placeholder="بحث في المحادثات"
          startAdornment={
            <InputAdornment position="start">
              <img src="/assets/images/icons/search.svg" alt="" />
            </InputAdornment>
          }
          fullWidth
        />
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 2,
          mt: 2,
        }}
      >
        <Box style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Typography fontWeight={600}>الرسائل</Typography>
          <Box
            sx={{
              borderRadius: "4px",
              backgroundColor: "bg.secondary",
              height: 24,
              width: 24,
              display: "grid",
              placeItems: "center",
              border: "1px solid #E5E7EB",
            }}
          >
            <Typography variant="caption" fontWeight={500}>
              5
            </Typography>
          </Box>
        </Box>

        <Button
          variant="contained"
          endIcon={<img src="/assets/images/icons/plus.svg" alt="" />}
          style={{ height: "32px" }}
        >
          إرسال رسالة جديدة
        </Button>
      </Box>

      <Box sx={{ overflowY: "auto", flexGrow: 1 }}>
        {/* {isPending && (
          <Box sx={{ height: 1, display: "grid", placeItems: "center" }}>
            <CircularProgress />
          </Box>
        )} */}
        {/* <Box sx={{ height: 1, display: "grid", placeItems: "center" }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <img
              src="/assets/images/svgs/messages.svg"
              width={48}
              height={48}
              alt=""
            />
            <Typography sx={{ mt: 1 }}>No Chats</Typography>
          </Box>
        </Box> */}
        <List disablePadding sx={{ height: 1, pt: 1, pb: 4 }}>
          <Virtuoso
            ref={virtuoso}
            data={[
              {
                id: 1,
                title: "ياسر سعد الدوسري",
                created_at: "",
                latest_output_message: {
                  content: "تم تحديث سياسة طلب الإجازات، يرُرجى الإ...",
                },
                icon: "/assets/images/Image.svg",
              },
              {
                id: 2,
                title: "ياسر سعد الدوسري",
                created_at: "",
                latest_output_message: {
                  content: "تم تحديث سياسة طلب الإجازات، يرُرجى الإ...",
                },
                icon: "/assets/images/Image.svg",
              },
              {
                id: 3,
                title: "ياسر سعد الدوسري",
                created_at: "",
                latest_output_message: {
                  content: "تم تحديث سياسة طلب الإجازات، يرُرجى الإ...",
                },
                icon: "/assets/images/Image.svg",
              },
              {
                id: 4,
                title: "ياسر سعد الدوسري",
                created_at: "",
                latest_output_message: {
                  content: "تم تحديث سياسة طلب الإجازات، يرُرجى الإ...",
                },
                icon: "/assets/images/Image.svg",
              },
              {
                id: 5,
                title: "ياسر سعد الدوسري",
                created_at: "",
                latest_output_message: {
                  content: "تم تحديث سياسة طلب الإجازات، يرُرجى الإ...",
                },
                icon: "/assets/images/Image.svg",
              },
              {
                id: 6,
                title: "ياسر سعد الدوسري",
                created_at: "",
                latest_output_message: {
                  content: "تم تحديث سياسة طلب الإجازات، يرُرجى الإ...",
                },
                icon: "/assets/images/Image.svg",
              },
              {
                id: 7,
                title: "ياسر سعد الدوسري",
                created_at: "",
                latest_output_message: {
                  content: "تم تحديث سياسة طلب الإجازات، يرُرجى الإ...",
                },
                icon: "/assets/images/Image.svg",
              },
              {
                id: 8,
                title: "ياسر سعد الدوسري",
                created_at: "",
                latest_output_message: {
                  content: "تم تحديث سياسة طلب الإجازات، يرُرجى الإ...",
                },
                icon: "/assets/images/Image.svg",
              },
              {
                id: 9,
                title: "ياسر سعد الدوسري",
                created_at: "",
                latest_output_message: {
                  content: "تم تحديث سياسة طلب الإجازات، يرُرجى الإ...",
                },
                icon: "/assets/images/Image.svg",
              },
            ]}
            // endReached={hasNextPage ? () => fetchNextPage() : undefined}
            initialTopMostItemIndex={0}
            itemContent={(i, chat) => {
              const selected = 1 === chat?.id;

              return (
                <ChatItem
                  key={chat.id}
                  selected={selected}
                  chat={chat}
                  isLastItem={i === 9 - 1}
                />
              );
            }}
            style={{ height: "100%" }}
          />
        </List>
        {/* {isFetchingNextPage && (
          <Box sx={{ display: "grid", placeItems: "center" }}>
            <CircularProgress />
          </Box>
        )} */}
      </Box>
    </Box>
  );
}

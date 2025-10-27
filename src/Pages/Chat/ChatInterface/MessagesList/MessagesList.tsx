import { Virtuoso } from "react-virtuoso";
import { useChat } from "../../context/ChatContext";
import Message from "./Message/Message";

const MessagesList: React.FC<{
  messages: {
    role: string;
    id: number;
    content: string;
    status: string;
    files: [];
  }[];
}> = () => {
  const { streamData } = useChat();
  const messages = [
    {
      id: 1,
      content: "السلام عليكم، هل يمكنك مراجعة هذا الملف؟",
      role: "user",
      status: "success",
    },
    {
      id: 2,
      content:
        "السلام عليكم، بكل تأكيد سوف اطلع على املف المُرسل، شكرًا جزيلًا",
      role: "assistant",
      status: "success",
    },
  ];

  return (
    <>
      {/* {loading && (
        <Box sx={{ display: "grid", placeItems: "center" }}>
          <CircularProgress size={18} />
        </Box>
      )} */}
      <Virtuoso
        data={messages}
        // atTopStateChange={(atTop) => {
        //   if (atTop && hasNextPage) {
        //     fetchNextPage();
        //   }
        // }}
        // startReached={hasNextPage ? () => fetchNextPage() : undefined}
        initialTopMostItemIndex={(messages?.length ?? 1) - 1}
        followOutput={"auto"}
        itemContent={(index, msg) => {
          const isUser = msg?.role === "user";
          const avatar = "/assets/images/Image.svg";
          console.log("====================================");
          console.log({ index, msg });
          console.log("====================================");

          return (
            <Message
              key={msg?.id}
              message={msg?.content}
              avatarSrc={avatar}
              isUser={isUser}
              status={msg?.status}
              // files={msg?.files}
              animate={
                !!(
                  index >= (messages?.length + streamData?.length || 0) - 1 &&
                  msg?.content
                )
              }
            />
          );
        }}
        style={{ height: "100%" }}
      />
    </>
  );
};

export default MessagesList;

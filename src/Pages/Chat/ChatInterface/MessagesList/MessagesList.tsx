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
}> = ({ messages }) => {
  const { streamData } = useChat();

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
        initialTopMostItemIndex={
          (messages?.length ?? 1) + (streamData?.length ?? 1) - 1
        }
        followOutput={"auto"}
        itemContent={(index, msg) => {
          const isUser = msg?.role === "user";
          const avatar = "/assets/images/avatar/avatar-25.webp";

          return (
            <Message
              key={msg?.id}
              message={msg?.content}
              avatarSrc={avatar}
              isUser={isUser}
              status={msg?.status}
              files={msg?.files}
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

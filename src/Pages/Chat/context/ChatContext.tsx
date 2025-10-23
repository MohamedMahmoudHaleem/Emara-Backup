import {
  createContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";
import type { IChat, IMessage } from "../types/chat.type";

interface ChatContextType {
  animateTitle: number | null;
  setAnimateTitle: Dispatch<SetStateAction<number | null>>;
  drawerOpen: boolean;
  setDrawerOpen: Dispatch<SetStateAction<boolean>>;
  currentChat?: IChat;
  setCurrentChat: Dispatch<SetStateAction<IChat | undefined>>;
  setStreamData: Dispatch<SetStateAction<IMessage[]>>;
  streamData: IMessage[];
  sendMessage: (
    query: string,
    model: string,
    setIsPending: Dispatch<SetStateAction<boolean>>
  ) => void;
  staticChat?: IChat;
  stop: () => void;
  role?: any;
  token?: string;
}

const ChatContext = createContext<ChatContextType>({
  animateTitle: null,
  setAnimateTitle: () => {},
  drawerOpen: false,
  setDrawerOpen: () => {},
  setCurrentChat: () => {},
  streamData: [],
  sendMessage: () => {},
  setStreamData: () => {},
  stop: () => {},
});

interface ChatProviderProps {
  children: ReactNode;
  staticChat?: IChat;
  token?: string;
}

export const ChatProvider = ({
  children,
  staticChat,
  token,
}: ChatProviderProps) => {
  const controllerRef = useRef<AbortController | null>(null);
  const [animateTitle, setAnimateTitle] = useState<number | null>(null);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [currentChat, setCurrentChat] = useState<IChat>();

  const [streamData, setStreamData] = useState<IMessage[]>([]);

  const sendMessage = useCallback(
    async (
      message: string
      // model: string,
      // setIsPending: Dispatch<SetStateAction<boolean>>
    ) => {
      const assistantMessage = {
        content: "...",
        status: "success",
        id: Date.now(),
        role: "assistant",
        files: [],
      };

      const userMessage = {
        content: message,
        status: "success",
        id: Date.now(),
        role: "user",
        files: [],
      };

      setStreamData((prevData) => [...prevData, userMessage, assistantMessage]);

      // await postStreamingRequest({
      //   endPoint: "messages",
      //   body: { message, chat_id: currentChat?.id, model, is_stream: 1 },
      //   onEnd: () => {
      //     setIsPending(false);
      //   },
      //   onError: async () => {
      //     setStreamData((prevData) => {
      //       const newData = [...prevData];
      //       newData[prevData.length - 1].status = "failed";
      //       return newData;
      //     });
      //   },
      //   contentGetter: (fullContent) => {
      //     try {
      //       const msg = JSON.parse(fullContent);
      //       setStreamData((prevData) => {
      //         const newData = [...prevData];
      //         newData[prevData.length - 1] = msg;
      //         return newData;
      //       });
      //     } catch (error) {
      //       setStreamData((prevData) => {
      //         const newData = [...prevData];
      //         newData[prevData.length - 1] = {
      //           ...newData[prevData.length - 1],
      //           content: fullContent,
      //         };
      //         return newData;
      //       });
      //     }
      //   },
      //   controllerRef,
      // });
    },
    [currentChat?.id]
  );

  const stop = useCallback(() => {
    controllerRef.current?.abort();
  }, [controllerRef]);

  return (
    <ChatContext.Provider
      value={{
        animateTitle,
        setAnimateTitle,
        drawerOpen,
        setDrawerOpen,
        currentChat,
        setCurrentChat,
        streamData,
        sendMessage,
        setStreamData,
        staticChat,
        stop,
        role: staticChat?.role?.role || currentChat?.role?.role,
        token,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export default ChatContext;

export const useChat = () => {
  return useContext(ChatContext);
};

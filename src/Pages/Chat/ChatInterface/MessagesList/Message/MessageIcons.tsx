import CopyButton from "./CopyButton";

type Props = { isUser: boolean; content: string };

export default function MessageIcons({ isUser, content }: Props) {
  return (
    <div>
      <CopyButton isUser={isUser} content={content ?? ""} />
    </div>
  );
}

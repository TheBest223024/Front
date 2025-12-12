import type { MessageType } from "../types";

interface MessageProps {
  type: MessageType;
  text: string;
}

const Message = ({ type, text }: MessageProps) => {
  if (!type || !text) return null;

  const base = "p-3 rounded-lg text-sm font-semibold mb-4";
  const styles =
    type === "success"
      ? "bg-green-100 text-green-700"
      : type === "error"
      ? "bg-red-100 text-red-700"
      : "bg-blue-100 text-blue-700";

  return <div className={`${base} ${styles}`}>{text}</div>;
};

export default Message;
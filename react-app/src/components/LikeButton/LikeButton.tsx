import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { useState } from "react";

interface LikeButtonProps {
  onClick: () => void;
}

const LikeButton = ({ onClick }: LikeButtonProps) => {
  const [status, setStatus] = useState(false);

  const toggle = () => {
    setStatus(!status);
    onClick();
  };

  if (status) return <AiFillHeart color="#ff6b81" size={20} onClick={toggle} />;
  return <AiOutlineHeart size={20} onClick={toggle} />;
};

export default LikeButton;

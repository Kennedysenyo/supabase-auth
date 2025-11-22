import { LuLoaderCircle } from "react-icons/lu";
import styles from "./styles/Loader.module.css";
type Props = {
  size?: number;
  varient?: boolean;
};

export const Loader = ({ size, varient }: Props) => {
  return (
    <LuLoaderCircle
      size={size}
      className={`${styles.loader} ${varient ? styles.varient : ""}`}
    />
  );
};

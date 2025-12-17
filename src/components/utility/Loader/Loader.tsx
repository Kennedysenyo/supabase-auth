import { LuLoaderCircle } from "react-icons/lu";
import styles from "./Loader.module.css";
type Props = {
  size?: number;
  varient?: boolean;
};

export const Loader = ({ size, varient }: Props) => {
  return (
    <LuLoaderCircle
      style={{ fontSize: `${size}px` }}
      className={`${styles.loader} ${varient ? styles.varient : ""}`}
    />
  );
};

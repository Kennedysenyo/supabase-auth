import { LuLoaderCircle } from "react-icons/lu";
import styles from "./styles/Loader.module.css";
type Props = {
  size?: number;
};

export const Loader = ({ size }: Props) => {
  return <LuLoaderCircle size={size} className={styles.loader} />;
};

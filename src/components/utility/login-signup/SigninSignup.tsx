import Link from "next/link";
import styles from "./SigninSignup.module.css";
import { FcGoogle } from "react-icons/fc";

interface Props {
  title: string;
  subtitle: string;
  isLogin: boolean;
}

export const SigninSignup = ({ title, subtitle, isLogin }: Props) => {
  return (
    <div className={styles.page}>
      {!isLogin && (
        <div className={styles.imgDiv}>
          <img src="/img/signup.webp" alt="Signup image" />
        </div>
      )}
      <div className={styles.formDiv}>
        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>

          <form>
            <label>
              Email
              <br />
              <input
                type="email"
                name="email"
                pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$
"
                title="Please enter a valid email address"
                autoComplete="false"
                placeholder="Enter your email"
              />
            </label>
            <label>
              Password
              <br />
              <input type="password" name="password" placeholder="********" />
            </label>
            {!isLogin && (
              <label>
                Confirm Password
                <br />
                <input
                  type="password"
                  name="cnfrm-password"
                  placeholder="********"
                />
              </label>
            )}
            {isLogin && (
              <div>
                <label>
                  <input type="checkbox" />
                  Remember me
                </label>
                <Link href="/forgot-password">Forgot password</Link>
              </div>
            )}
            <button>{isLogin ? "Sign in" : "Sign up"}</button>
            <button>
              <FcGoogle size={47} className={styles.googleIcon} />
              {isLogin ? "Sign in with Google" : "Sign up with Google"}
            </button>

            <small>
              {isLogin
                ? "Don't have an account yet?"
                : "Already have and account?"}{" "}
              {isLogin ? (
                <Link href="/signup">Sign up for free!</Link>
              ) : (
                <Link href="/login">Sign in to your account!</Link>
              )}
            </small>
          </form>
        </div>
      </div>
      {isLogin && (
        <div className={styles.imgDiv}>
          <img src="/img/signin.webp" alt="Signup image" />
        </div>
      )}
    </div>
  );
};

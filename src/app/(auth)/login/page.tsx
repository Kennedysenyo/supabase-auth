import Link from "next/link";
import styles from "./page.module.css";
import { FcGoogle } from "react-icons/fc";

export default function Page() {
  return (
    <div className={styles.page}>
      <div className={styles.formDiv}>
        <div>
          <h1>Welcome Back</h1>
          <p>Welcome back! Please enter your details</p>

          <form>
            <label>
              Email
              <br />
              <input
                type="email"
                name="email"
                pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$
"
                title=""
                autoComplete="false"
                placeholder="Enter your email"
              />
            </label>
            <label>
              Password
              <br />
              <input
                type="password"
                name="password"
                pattern=""
                title=""
                placeholder="********"
              />
            </label>
            <div>
              <label>
                <input type="checkbox" />
                Remember me
              </label>
              <Link href="/forgot-password">Forgot password</Link>
            </div>
            <button>Sign in</button>
            <button>
              <FcGoogle size={47} className={styles.googleIcon} />
              Sign in with Google
            </button>

            <small>
              Don't have an account yet?{" "}
              <Link href="/signup">Sign up for free!</Link>
            </small>
          </form>
        </div>
      </div>
      <div className={styles.imgDiv}>
        <img src="/img/login.jpg" alt="Signup image" />
      </div>
    </div>
  );
}

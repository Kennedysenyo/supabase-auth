import styles from "./page.module.css";

export default function VerifyOTPPage() {
  return (
    <div className={styles.page}>
      <div className={styles.formDiv}>
        <h1>Verify Your Email</h1>
        <p>Please enter the verification code sent to your email</p>

        <form>
          <input
            type="text"
            name="otp"
            inputMode="numeric"
            pattern="[0-9]*"
            placeholder="Enter 6-digit code"
            maxLength={6}
            autoComplete="one-time-code"
          />
          <div>
            <span>Didn't get code?</span>
            <button>Resend</button>
          </div>
          <button>Verify</button>
        </form>
      </div>
    </div>
  );
}

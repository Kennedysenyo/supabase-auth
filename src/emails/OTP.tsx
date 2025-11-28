import {
  Body,
  Container,
  Font,
  Head,
  Heading,
  Html,
  Section,
  Text,
} from "@react-email/components";

type Props = {
  code: string;
  type: "recovery" | "signup";
};

export default function OTP({ code, type }: Props) {
  return (
    <Html>
      <Head>
        <Font
          fontFamily="Poppins"
          fallbackFontFamily="sans-serif"
          webFont={{
            url: "family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900",
            format: "woff2",
          }}
          fontWeight={500}
          fontStyle="normal"
        />
      </Head>
      <Body
        style={{
          padding: 0,
          margin: 0,
          fontFamily: "Poppins sans-serif",
          backgroundColor: "#f8f8f8",
          color: "#181818",
        }}
      >
        <Section
          style={{
            backgroundColor: "#ea454c",
            padding: "2rem",
            margin: 0,
          }}
        >
          <Heading
            style={{
              textAlign: "center",
              letterSpacing: "2px",
              color: "#ffffff",
            }}
          >
            GYM Purpose
          </Heading>
        </Section>
        <Container
          style={{
            padding: "0 1rem",
          }}
        >
          <Text>Hi there 👋</Text>
          {type === "signup" ? (
            <>
              <Text>
                Welcome to <strong>GYM Purpose!</strong>
              </Text>
              <Text>
                To complete your account setup, please enter the verification
                code below:
              </Text>
            </>
          ) : (
            <>
              <Text>
                We received a request to reset your <strong>GYM Purpose</strong>{" "}
                account password.
              </Text>
              <Text>Use the code below to continue:</Text>
            </>
          )}

          <Section
            style={{
              backgroundColor: "#c4c4c4",
              padding: "1rem 2rem",
            }}
          >
            <Container
              style={{
                width: "50%",
                padding: "1.3rem 1rem",
                borderRadius: "10px",
                backgroundColor: "#f8f8f8",
                textAlign: "center",
              }}
            >
              <Text
                style={{
                  letterSpacing: "10px",
                  fontSize: "2.4rem",
                  color: "#ea454c",
                }}
              >
                <strong>{code}</strong>
              </Text>
            </Container>
          </Section>
          <Text style={{ textAlign: "center", color: "#636364" }}>
            <small>This code expires in 10mins</small>
          </Text>
          <Text>
            {type === "signup"
              ? "If you didn't request this, you can safely ignore the message."
              : "If you didn't request a password reset, please ignore this email — your account is still secure."}
          </Text>
          <Text>Stay {type === "signup" ? "strong" : "safe"},</Text>
          <Text
            style={{
              fontSize: "0.9rem",
            }}
          >
            GYM Purpose Team.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

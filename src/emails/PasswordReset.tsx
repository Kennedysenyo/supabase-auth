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
  name?: string;
  domain: string;
};
export default function PasswordResetEmail({ name, domain }: Props) {
  return (
    <Html>
      <Head>
        <Font
          fontFamily="Poppins"
          fallbackFontFamily="sans-serif"
          webFont={{
            url: `${domain}/fonts/Poppins-Regular.woff2`,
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
          <Text
            style={{
              fontWeight: "600",
              letterSpacing: "2px",
            }}
          >
            Hi {name ? name : "there 👋"},
          </Text>
          <Text>
            We wanted to let you know that your <strong>GYM Purpose</strong>{" "}
            account password has been successfully reset. You can now log in
            using your new password.
          </Text>
          <Text>
            If you did not request this change, please contact our{" "}
            <strong>support team</strong> immediately to secure your account.
          </Text>
          <Text>Stay strong</Text>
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

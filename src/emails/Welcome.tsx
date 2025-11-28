import {
  Body,
  Button,
  Container,
  Font,
  Head,
  Heading,
  Hr,
  Html,
  Section,
  Text,
} from "@react-email/components";

type Props = {
  url: string;
  name?: string;
};

export default function Email({ url, name }: Props) {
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
          <Text
            style={{
              letterSpacing: "1px",
            }}
          >
            Welcome to <strong>GYM Purpose</strong> - your go-to shop for
            premium gym kits from your favorite brands{" "}
          </Text>
          <Hr />

          <Section
            style={{
              padding: "0 1rem",
              textAlign: "center",
            }}
          >
            <Button
              style={{
                padding: "0.5rem 1.2rem ",
                backgroundColor: "#ea454c",
                textAlign: "center",
                fontWeight: "600",
                letterSpacing: "1px",
                color: "#ffffff",
                textDecoration: "none",
              }}
              href={url}
            >
              Shop Now
            </Button>
          </Section>

          <Text
            style={{
              color: "#636364",
            }}
          >
            Whether you're hitting the gym for the first time or a seasoned
            athlete, we've got the gear you need to crush your goals. Browse
            exclusive kits, apparel, and accessories hand-picked for fitness
            enthusiasts like you.
          </Text>
          <Text
            style={{
              color: "#636364",
            }}
          >
            Have fun,
          </Text>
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

import { ContactInfo, Splash, Projects, Skills } from "@/components";

export const StartPage: React.FC = () => {
  return (
    <>
      <Splash />
      <ContactInfo />
      <Projects />
      <Skills />
    </>
  );
};

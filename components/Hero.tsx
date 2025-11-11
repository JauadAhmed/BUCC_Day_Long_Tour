import heroImage from 'figma:asset/2907769b468f1c1b01ff96c14298c46ef0e989c4.png';

interface HeroProps {
  isDarkMode: boolean;
}

export function Hero({ isDarkMode }: HeroProps) {
  const scrollToRegistration = () => {
    const element = document.getElementById("registration");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative pt-16"
    >
      <img 
        src={heroImage} 
        alt="BUCC Day Long Tour 2025" 
        className="w-full h-auto cursor-pointer"
        onClick={scrollToRegistration}
      />
    </section>
  );
}